(function () {
  const config = window.NTXV_SITE_CONFIG || {};
  const theme = config.theme || {};
  const visibility = config.visibility || {};
  const customHiddenSelectors = Array.isArray(config.customHiddenSelectors)
    ? config.customHiddenSelectors.filter(Boolean)
    : [];
  const customCss = typeof config.customCss === "string" ? config.customCss.trim() : "";

  const selectorMap = {
    loading_screen: "#loadingScreen",
    announcement_popup: "#v3AnnounceModal",
    music_player: "#vipMusicPlayer",
    custom_cursor: "#vipCursorOuter",
    scroll_progress: "#scrollProgress",
    back_to_top: "#backToTop",
    settings_panel: "#settingsPanel",
    mobile_menu: "#mobileMenu",
    pay_popup: "#payNowPopup",
    contact_popup: "#contactModal",
    hero_section: "#home",
    hero_marquee: "#vipMarquee",
    hero_social: ".hero-social-row",
    about_section: "#about",
    skills_section: "#skills",
    projects_section: "#projects",
    boost_section: "#boost",
    freefire_section: "#freefire",
    faq_section: "#faq",
    contact_section: "#contact"
  };

  const hiddenSelectors = Object.entries(selectorMap)
    .filter(([key]) => visibility[key] === false)
    .map(([, selector]) => selector)
    .concat(customHiddenSelectors);

  const css = `
:root{
  --ntxv-body-bg:${theme.bodyBackground || "#06050f"};
  --ntxv-primary-start:${theme.primaryStart || "#6366f1"};
  --ntxv-primary-end:${theme.primaryEnd || "#a855f7"};
  --ntxv-accent-soft:${theme.accentSoft || "#ec4899"};
  --ntxv-text-strong:${theme.textStrong || "#ffffff"};
  --ntxv-text-muted:${theme.textMuted || "rgba(255,255,255,0.65)"};
  --ntxv-border-color:${theme.borderColor || "rgba(255,255,255,0.12)"};
  --ntxv-surface-start:${theme.surfaceStart || "rgba(99,102,241,0.12)"};
  --ntxv-surface-end:${theme.surfaceEnd || "rgba(168,85,247,0.08)"};
  --ntxv-hero-glow-1:${theme.heroGlow1 || "rgba(99,102,241,0.18)"};
  --ntxv-hero-glow-2:${theme.heroGlow2 || "rgba(168,85,247,0.14)"};
  --ntxv-hero-glow-3:${theme.heroGlow3 || "rgba(236,72,153,0.10)"};
}
html, body {
  background: var(--ntxv-body-bg) !important;
}
.gradient-text,
.section-title,
#hero-title .gradient-text {
  background-image: linear-gradient(135deg, var(--ntxv-primary-start), var(--ntxv-primary-end)) !important;
  -webkit-user-select: none;
  user-select: none;
}
.btn-primary,
.v3-announce-btn-primary {
  background: linear-gradient(135deg, var(--ntxv-primary-start), var(--ntxv-primary-end)) !important;
  border-color: transparent !important;
}
.btn-outline:hover,
.contact-card-new:hover,
.faq-item:hover,
.project-card:hover {
  border-color: color-mix(in srgb, var(--ntxv-primary-start) 28%, transparent) !important;
}
.hero-badge,
.marquee-pill,
.faq-item,
.project-card,
.contact-card-new,
.card-glow,
.boost-order-panel,
#settingsPanel,
#mobileMenu > div:first-child {
  border-color: var(--ntxv-border-color) !important;
}
.hero-badge,
.marquee-pill,
.faq-item,
.project-card,
.contact-card-new,
.card-glow,
.boost-order-panel {
  background: linear-gradient(180deg, var(--ntxv-surface-start), var(--ntxv-surface-end)) !important;
}
.hero-bg-vip .vip-orb:nth-of-type(1) {
  background: radial-gradient(circle, var(--ntxv-hero-glow-1) 0%, transparent 70%) !important;
}
.hero-bg-vip .vip-orb:nth-of-type(2) {
  background: radial-gradient(circle, var(--ntxv-hero-glow-2) 0%, transparent 70%) !important;
}
.hero-bg-vip .vip-orb:nth-of-type(3) {
  background: radial-gradient(circle, var(--ntxv-hero-glow-3) 0%, transparent 70%) !important;
}
#scrollProgress,
.skill-progress {
  background: linear-gradient(90deg, var(--ntxv-primary-start), var(--ntxv-primary-end), var(--ntxv-accent-soft)) !important;
}
.text-glow,
#hero-greeting,
#hero-subtitle,
#hero-description,
#about-title,
#skills-title,
#contact-title,
#projects h2,
#faq h2,
.project-card h3,
.contact-card-name,
.faq-question span {
  color: var(--ntxv-text-strong);
  -webkit-user-select: none;
  user-select: none;
}
.text-gray-400,
.text-gray-300,
#home p,
#about p,
#skills p,
#projects p,
#boost p,
#freefire p,
#faq p,
#contact p,
.contact-card-note,
.contact-card-val {
  color: var(--ntxv-text-muted);
}
${hiddenSelectors.length ? hiddenSelectors.join(",\n") + "{display:none !important;}" : ""}
${customCss}
`;

  let styleEl = document.getElementById("ntxvSiteConfigStyle");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "ntxvSiteConfigStyle";
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = css;

  const themeColor = theme.themeColor || theme.primaryStart || "#6366f1";
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", themeColor);
  }
})();
