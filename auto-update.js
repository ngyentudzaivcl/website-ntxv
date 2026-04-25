(function () {
  var VERSION_KEY = "ntxv-site-version";
  var RELOAD_KEY = "ntxv-site-reload-version";
  var LAST_CHECK_KEY = "ntxv-site-last-check";
  var ASSET_QUERY = "v";
  var PAGE_QUERY = "appv";
  var DEFAULT_INTERVAL = 60000;
  var VISIBILITY_THROTTLE = 15000;
  var CHECK_TIMEOUT = 12000;
  var currentVersion = "";
  var observerStarted = false;

  function toUrl(rawUrl) {
    try {
      return new URL(rawUrl, window.location.href);
    } catch (_error) {
      return null;
    }
  }

  function isIgnoredUrl(rawUrl) {
    return !rawUrl || /^(#|data:|blob:|mailto:|tel:|javascript:)/i.test(rawUrl);
  }

  function isLocalUrl(rawUrl) {
    if (isIgnoredUrl(rawUrl)) return false;
    var url = toUrl(rawUrl);
    return !!url && url.origin === window.location.origin;
  }

  function buildRelativeUrl(url) {
    return url.pathname + url.search + url.hash;
  }

  function withQueryValue(rawUrl, queryName, queryValue) {
    if (!isLocalUrl(rawUrl)) return rawUrl;

    var url = toUrl(rawUrl);
    if (!url) return rawUrl;

    url.searchParams.set(queryName, queryValue);
    return buildRelativeUrl(url);
  }

  function stripVersionQuery(rawUrl) {
    if (!isLocalUrl(rawUrl)) return rawUrl;

    var url = toUrl(rawUrl);
    if (!url) return rawUrl;

    url.searchParams.delete(ASSET_QUERY);
    return buildRelativeUrl(url);
  }

  function isHtmlNavigation(url) {
    var pathname = url.pathname || "";
    if (pathname.endsWith("/")) return true;
    if (pathname.endsWith(".html")) return true;

    var lastSegment = pathname.split("/").pop() || "";
    return lastSegment.indexOf(".") === -1;
  }

  function getStoredVersion() {
    return localStorage.getItem(VERSION_KEY) || sessionStorage.getItem(VERSION_KEY) || "";
  }

  function setStoredVersion(version) {
    sessionStorage.setItem(VERSION_KEY, version);
    try {
      localStorage.setItem(VERSION_KEY, version);
    } catch (_error) {}
  }

  function rewriteAttribute(node, attributeName, version) {
    var rawValue = node.getAttribute(attributeName);
    if (!rawValue) return;
    if (/auto-update\.js/i.test(rawValue)) return;

    var nextValue = withQueryValue(rawValue, ASSET_QUERY, version);
    if (nextValue !== rawValue) {
      node.setAttribute(attributeName, nextValue);
    }
  }

  function rewriteAssets(version, scope) {
    if (!version) return;

    var root = scope && scope.querySelectorAll ? scope : document;
    root.querySelectorAll('link[rel="stylesheet"][href]').forEach(function (node) {
      rewriteAttribute(node, "href", version);
    });

    root.querySelectorAll("script[src]").forEach(function (node) {
      rewriteAttribute(node, "src", version);
    });

    root.querySelectorAll("img[src], source[src], audio[src], video[src]").forEach(function (node) {
      rewriteAttribute(node, "src", version);
    });
  }

  function rewriteNavigationLinks(version, scope) {
    if (!version) return;

    var root = scope && scope.querySelectorAll ? scope : document;
    root.querySelectorAll("a[href]").forEach(function (node) {
      var rawHref = node.getAttribute("href");
      if (!isLocalUrl(rawHref)) return;

      var url = toUrl(rawHref);
      if (!url || !isHtmlNavigation(url)) return;

      var nextHref = withQueryValue(rawHref, PAGE_QUERY, version);
      if (nextHref !== rawHref) {
        node.setAttribute("href", nextHref);
      }
    });
  }

  function applyVersion(version) {
    if (!version) return;

    currentVersion = version;
    window.__NTXV_VERSION__ = version;
    window.NTXV_VERSION_SYSTEM = window.NTXV_VERSION_SYSTEM || {};
    window.NTXV_VERSION_SYSTEM.currentVersion = version;
    document.documentElement.setAttribute("data-ntxv-version", version);

    rewriteAssets(version);
    rewriteNavigationLinks(version);
  }

  function replayVersionedDom() {
    if (!currentVersion) return;
    rewriteAssets(currentVersion);
    rewriteNavigationLinks(currentVersion);
  }

  function clearBrowserCaches() {
    if ("caches" in window) {
      window.caches.keys().then(function (keys) {
        return Promise.all(keys.map(function (key) {
          return window.caches.delete(key);
        }));
      }).catch(function () {});
    }
  }

  function hardRefresh(version) {
    if (!version) return;
    if (sessionStorage.getItem(RELOAD_KEY) === version) return;

    sessionStorage.setItem(RELOAD_KEY, version);
    clearBrowserCaches();

    var url = new URL(window.location.href);
    url.searchParams.set(PAGE_QUERY, version);
    url.searchParams.set("_vt", Date.now().toString());
    window.location.replace(url.toString());
  }

  function shouldCheckNow() {
    var now = Date.now();
    var lastCheck = Number(sessionStorage.getItem(LAST_CHECK_KEY) || "0");
    if (now - lastCheck < VISIBILITY_THROTTLE) return false;
    sessionStorage.setItem(LAST_CHECK_KEY, String(now));
    return true;
  }

  function fetchWithTimeout(url, options, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = window.setTimeout(function () {
        if (done) return;
        done = true;
        reject(new Error("Request timeout"));
      }, timeoutMs);

      fetch(url, options).then(function (response) {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        resolve(response);
      }).catch(function (error) {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        reject(error);
      });
    });
  }

  async function fetchVersionPayload(force) {
    var endpoint = window.__NTXV_VERSION_ENDPOINT__ || "version.json";
    var requestUrl = endpoint + "?_=" + Date.now() + "&t=" + Math.random().toString(36).slice(2);
    var response = await fetchWithTimeout(requestUrl, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache"
      }
    }, CHECK_TIMEOUT);

    if (!response.ok) return null;

    var payload = await response.json();
    var version = payload && payload.version ? String(payload.version).trim() : "";
    if (!version) return null;

    window.NTXV_VERSION_SYSTEM = window.NTXV_VERSION_SYSTEM || {};
    window.NTXV_VERSION_SYSTEM.versionUrl = endpoint;
    window.NTXV_VERSION_SYSTEM.checkIntervalMs = payload.checkIntervalMs || DEFAULT_INTERVAL;

    return {
      version: version,
      checkIntervalMs: payload.checkIntervalMs || DEFAULT_INTERVAL
    };
  }

  function syncStaticAssetUrls(version) {
    document.querySelectorAll("[src],[href]").forEach(function (node) {
      if (node.hasAttribute("src")) {
        var src = node.getAttribute("src");
        if (src && isLocalUrl(src) && !/auto-update\.js/i.test(src)) {
          node.setAttribute("src", withQueryValue(stripVersionQuery(src), ASSET_QUERY, version));
        }
      }
      if (node.hasAttribute("href")) {
        var href = node.getAttribute("href");
        if (!href || !isLocalUrl(href)) return;

        var url = toUrl(href);
        if (!url) return;

        if (node.tagName === "A") {
          if (isHtmlNavigation(url)) {
            node.setAttribute("href", withQueryValue(href, PAGE_QUERY, version));
          }
          return;
        }

        node.setAttribute("href", withQueryValue(stripVersionQuery(href), ASSET_QUERY, version));
      }
    });
  }

  async function syncVersion(force) {
    try {
      var payload = await fetchVersionPayload(!!force);
      if (!payload || !payload.version) return;

      var version = payload.version;
      var previousVersion = getStoredVersion();
      var currentUrl = new URL(window.location.href);
      var pageVersion = currentUrl.searchParams.get(PAGE_QUERY) || "";

      applyVersion(version);
      syncStaticAssetUrls(version);
      setStoredVersion(version);

      if (pageVersion === version) {
        sessionStorage.removeItem(RELOAD_KEY);
      }

      if (pageVersion !== version) {
        hardRefresh(version);
        return;
      }

      if (previousVersion && previousVersion !== version) {
        hardRefresh(version);
      }
    } catch (_error) {}
  }

  function watchDynamicDom() {
    if (observerStarted || !("MutationObserver" in window)) return;
    observerStarted = true;

    var observer = new MutationObserver(function (mutations) {
      if (!currentVersion) return;

      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;
          rewriteAssets(currentVersion, node);
          rewriteNavigationLinks(currentVersion, node);
        });
      });
    });

    observer.observe(document.documentElement || document.body, {
      childList: true,
      subtree: true
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key !== VERSION_KEY || !event.newValue) return;

    var nextVersion = String(event.newValue).trim();
    if (!nextVersion || nextVersion === currentVersion) return;

    applyVersion(nextVersion);
    hardRefresh(nextVersion);
  });

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link || !currentVersion) return;

    var rawHref = link.getAttribute("href");
    if (!isLocalUrl(rawHref)) return;

    var url = toUrl(rawHref);
    if (!url || !isHtmlNavigation(url)) return;

    link.setAttribute("href", withQueryValue(rawHref, PAGE_QUERY, currentVersion));
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    replayVersionedDom();
    watchDynamicDom();
  });

  window.addEventListener("load", function () {
    replayVersionedDom();
    watchDynamicDom();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== "visible") return;
    if (!shouldCheckNow()) return;
    syncVersion(true);
  });

  window.addEventListener("focus", function () {
    if (!shouldCheckNow()) return;
    syncVersion(true);
  });

  window.addEventListener("pageshow", function (event) {
    if (!event.persisted) return;
    if (!shouldCheckNow()) return;
    syncVersion(true);
  });

  applyVersion(getStoredVersion());

  syncVersion(true).then(function () {
    var interval = window.NTXV_VERSION_SYSTEM && window.NTXV_VERSION_SYSTEM.checkIntervalMs;
    var checkInterval = Number(interval) > 0 ? Number(interval) : DEFAULT_INTERVAL;

    window.setInterval(function () {
      syncVersion(true);
    }, checkInterval);
  });
}());
