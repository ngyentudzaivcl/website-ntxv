
/* -- MOBILE DETECTION -- */
const _isMobile = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const _prefersReducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const _hardwareThreads = navigator.hardwareConcurrency || 8;
const _lowPerfDevice = false;
// Keep motion lightweight across PC and mobile to reduce jank on large pages.
const _enableDecorativeFx = false;
function _pageFxActive(){
  return !document.hidden;
}

/* -- INTRO SPLASH + WELCOME MODAL -- */
(function(){
  const duplicatePlayers = document.querySelectorAll('#vipMusicPlayer');
  if (duplicatePlayers.length > 1) {
    for (let i = 0; i < duplicatePlayers.length - 1; i++) {
      duplicatePlayers[i].remove();
    }
  }
  // Keep loading screen visible for its own cinematic in/out animation.
  const ls = document.getElementById('loadingScreen');
  if(ls) {
    ls.style.display = '';
    ls.classList.remove('exit');
  }
  // NEVER lock scroll on body ï¿½ splash is fixed-position, doesn't need it
})();




/* -- SELECTABLE PRICE CELLS ï¿½ multi-select -- */
function selectPrice(el) {
  el.classList.toggle('selected');
}

function normalizeVnText(value) {
  if (typeof value !== 'string' || !value) return value;
  let text = value;

  text = text.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16))
  );

  try {
    const repaired = decodeURIComponent(escape(text));
    if (/[^\u0000-\u007f]/.test(repaired) && repaired !== text) {
      text = repaired;
    }
  } catch (e) {}

  return text;
}

const NTXV_UI_ICONS = {
  toastSuccess: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
  toastError: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',
  toastInfo: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 10v6"/><path d="M12 7h.01"/></svg>',
  close: '\u00d7',
  music: '<svg class="ui-icon ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v9.2"/><path d="M15.8 8.1a5.4 5.4 0 010 7.8"/><path d="M8.2 8.1a5.4 5.4 0 000 7.8"/><circle cx="12" cy="17.2" r="2.4"/><path d="M9.6 5.6h4.8"/></svg>',
  musicMuted: '<svg class="ui-icon ui-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v9.2"/><circle cx="12" cy="17.2" r="2.4"/><path d="M9.6 5.6h4.8"/><path d="M7 7l10 10"/><path d="M17 7L7 17"/></svg>',
  searchHome: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11.5L12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5"/></svg>',
  searchAbout: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0114 0"/></svg>',
  searchProject: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 20h10"/></svg>',
  searchFaq: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2.2-2.5 4"/><path d="M12 17h.01"/></svg>',
  searchContact: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/></svg>',
  searchLink: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.07 0l2.12-2.12a5 5 0 00-7.07-7.07L10 5"/><path d="M14 11a5 5 0 00-7.07 0L4.8 13.12a5 5 0 007.07 7.07L14 19"/></svg>',
  searchSkill: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M12 7v10"/><path d="M5 9l7 4 7-4"/></svg>',
  searchAdobe: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19L11 5l9 14"/><path d="M8.5 14h7"/></svg>',
  searchTool: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 01-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 005.4-5.4l-2.2 2.2-2.6-2.6z"/></svg>',
  searchDesign: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 100 18 3.5 3.5 0 003.5-3.5c0-.8.7-1.5 1.5-1.5H18a3 3 0 003-3 10 10 0 00-9-10z"/><path d="M7.5 10h.01"/><path d="M12 7h.01"/><path d="M16.5 10h.01"/></svg>',
  searchBoost: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></svg>',
  searchGame: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 12h12"/><path d="M8 9l-3 3 3 3"/><path d="M16 9l3 3-3 3"/></svg>',
  searchPay: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/><path d="M7 15h3"/></svg>',
  socialFacebook: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#1877f2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  socialTiktok: '<svg width="16" height="16" viewBox="0 0 48 48" fill="none"><path d="M38.4 14.4c-3.2 0-5.6-2.4-5.6-5.6V6h-6.4v26.4c0 2.4-2 4.4-4.4 4.4s-4.4-2-4.4-4.4 2-4.4 4.4-4.4c.48 0 .96.08 1.4.2V22c-.48-.06-.96-.1-1.4-.1-5.8 0-10.4 4.6-10.4 10.4S16.2 42.8 22 42.8s10.4-4.6 10.4-10.4V23.2c2.24 1.52 4.88 2.4 7.6 2.4V20c-.56 0-1.12-.04-1.6-.12V14.4z" fill="#fe2c55"/></svg>',
  socialYoutube: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#FF0000"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
  socialTelegram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#229ED9"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.375l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.184z"/></svg>',
  socialSpotify: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#1DB954"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',
  socialShopee: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#EE4D2D"><path d="M12 1a5 5 0 0 0-5 5H5a2 2 0 0 0-2 2l-1 12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2L21 8a2 2 0 0 0-2-2h-2a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3H9a3 3 0 0 1 3-3zm0 7a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',
  socialInstagram: '<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="ig2-inline" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f09433"/><stop offset="50%" stop-color="#dc2743"/><stop offset="100%" stop-color="#bc1888"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig2-inline)"/><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="white" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="white" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1" fill="white"/></svg>',
  projectHack: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7l10 10"/><path d="M17 7L7 17"/><path d="M5 5h3v3"/><path d="M16 16h3v3"/></svg>',
  projectWeb: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8"/></svg>',
  projectLua: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h8"/><path d="M8 12h8"/><path d="M8 18h5"/></svg>',
  featureAim: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="7"/><path d="M12 5v3"/><path d="M12 16v3"/><path d="M5 12h3"/><path d="M16 12h3"/></svg>',
  featureShield: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/></svg>',
  featureBolt: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>',
  featureEye: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',
  featureRefresh: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
  featureSupport: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 13a8 8 0 1116 0"/><path d="M4 13v4a2 2 0 002 2h2v-6H6a2 2 0 00-2 2z"/><path d="M20 13v4a2 2 0 01-2 2h-2v-6h2a2 2 0 012 2z"/></svg>',
  featureCode: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M8 8l-4 4 4 4"/><path d="M16 8l4 4-4 4"/><path d="M14 4l-4 16"/></svg>',
  featureGlobe: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 010 18"/><path d="M12 3a15 15 0 000 18"/></svg>',
  featureLayers: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/></svg>'
};

function buyWithSelected(btn) {
  const isEN = localStorage.getItem('lang') === 'en';
  const card = btn.closest('.project-card, .p-5').closest('[class*="project-card"]') || btn.parentElement.parentElement;
  const grid = btn.parentElement.querySelector('.cheat-price-grid') || card.querySelector('.cheat-price-grid');
  const productName = grid ? (grid.dataset.product || '') : '';

  let noteHtml;
  if (grid) {
    const allSelected = grid.querySelectorAll('.selected');
    if (allSelected.length > 0) {
      let total = 0;
      let items = [];
      allSelected.forEach(sel => {
        const rawPrice = sel.getAttribute('data-price') ? sel.getAttribute('data-price').replace(/\./g, '').replace(/[^0-9]/g, '') : '0';
        total += parseInt(rawPrice) || 0;
        items.push(sel.getAttribute('data-label'));
      });
      const formattedTotal = isEN
        ? '$' + (total / 25400).toFixed(2) + ' USD'
        : total.toLocaleString('vi-VN') + 'd';
      const itemList = items.join(' + ');
      noteHtml = isEN
        ? `• <strong>${productName}</strong> • ${itemList}<br><strong>Total: ${formattedTotal}</strong><br>After payment, screenshot and send to Zalo: <strong>0984315043</strong>`
        : `• <strong>${productName}</strong> • ${itemList}<br><strong>Thanh toán: ${formattedTotal}</strong><br>Sau khi chuyển khoản, chụp bill gửi về Zalo: <strong>0984315043</strong>`;
    } else {
      noteHtml = isEN
        ? `• Please select a package above then click Buy Now.<br>After payment, screenshot and send to Zalo: <strong>0984315043</strong>`
        : `• Vui lòng chọn gói bên trên rồi nhấn Mua ngay.<br>Sau khi chuyển khoản, chụp bill gửi về Zalo: <strong>0984315043</strong>`;
    }
  } else {
    noteHtml = isEN
      ? `• After payment, screenshot and send to Zalo: <strong>0984315043</strong>`
      : `• Sau khi chuyển khoản, chụp bill gửi về Zalo: <strong>0984315043</strong>`;
  }

  const noteEl = document.querySelector('#payNowPopup .pnNote');
  if (noteEl) noteEl.innerHTML = noteHtml;
  document.getElementById('payNowPopup').classList.add('show');
}

/* -- OVERLAY CURSOR MODE -- */
function updateOverlayCursorMode() {
  const body = document.body;
  if (!body) return;

  const payNowOpen = document.getElementById('payNowPopup')?.classList.contains('show');
  const contactOpen = document.getElementById('contactModal')?.classList.contains('show');
  const announceOpen = document.getElementById('v3AnnounceModal')?.classList.contains('v3-show');
  const lightboxOpen = document.getElementById('imgLightbox')?.classList.contains('active');
  const ytModal = document.getElementById('ytModal');
  const ytOpen = !!ytModal && ytModal.style.display && ytModal.style.display !== 'none';
  const panelOpen = ['subpagePanel', 'dichVuPanel', 'blogSubpage', 'projectDetailPage'].some(id => {
    const el = document.getElementById(id);
    return !!el && typeof el.style.transform === 'string' && el.style.transform.indexOf('translateX(0') !== -1;
  });

  body.classList.toggle('overlay-cursor-visible', !!(payNowOpen || contactOpen || announceOpen || lightboxOpen || ytOpen || panelOpen));
}

(function initOverlayCursorWatcher() {
  const refresh = () => updateOverlayCursorMode();
  document.addEventListener('DOMContentLoaded', refresh, { once: true });
  window.addEventListener('load', refresh, { once: true });
  const observer = new MutationObserver(refresh);
  const watch = () => {
    ['payNowPopup', 'contactModal', 'v3AnnounceModal', 'imgLightbox', 'ytModal', 'subpagePanel', 'dichVuPanel', 'blogSubpage', 'projectDetailPage']
      .map(id => document.getElementById(id))
      .filter(Boolean)
      .forEach(el => observer.observe(el, { attributes: true, attributeFilter: ['class', 'style'] }));
    refresh();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch, { once: true });
  else watch();
})();

/* -- IMAGE LIGHTBOX -- */
function openImgLightbox(src, title) {
  const lb = document.getElementById('imgLightbox');
  document.getElementById('imgLightboxImg').src = src;
  document.getElementById('imgLightboxTitle').textContent = title || '';
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
  updateOverlayCursorMode();
}
function closeImgLightbox() {
  document.getElementById('imgLightbox').classList.remove('active');
  document.body.style.overflow = '';
  updateOverlayCursorMode();
}
// ESC key handled by consolidated listener below

/* -- SETTINGS PANEL -- */
function toggleSettings(){
  const p = document.getElementById('settingsPanel');
  p.classList.toggle('sp-visible');
}
// Close when clicking outside
document.addEventListener('click', e => {
  const panel = document.getElementById('settingsPanel');
  const btn   = document.getElementById('settingsBtn');
  if(panel && !panel.contains(e.target) && !btn.contains(e.target)){
    panel.classList.remove('sp-visible');
  }
});
function applyParticlesSetting(on){
  document.body.classList.toggle('no-particles', !on);
  localStorage.setItem('ntxv_particles', on ? '1' : '0');
}
function applyFireflySetting(on){
  localStorage.setItem('ntxv_firefly', on ? '1' : '0');
  if(window._wukongForestToggle) window._wukongForestToggle(on);
}
function syncFireflyRow(){
  const row = document.getElementById('fireflyRow');
  if(!row) return;
  const isWukong = document.body.classList.contains('wukong-mode');
  row.style.display = isWukong ? '' : 'none';
  if(isWukong){
    const saved = localStorage.getItem('ntxv_firefly');
    const cb = document.getElementById('toggleFirefly');
    if(cb) cb.checked = saved !== '0';
  }
}
window.syncFireflyRow = syncFireflyRow;
// Restore settings from localStorage with safer defaults
(function(){
  const el = document.getElementById('toggleParticles');
  const particleOn = localStorage.getItem('ntxv_particles') !== '0';
  if(el) el.checked = particleOn;
  document.body.classList.toggle('no-particles', !particleOn);
  const cfx = document.getElementById('toggleClickFx');
  const clickFxOn = localStorage.getItem('ntxv_clickfx') === '1';
  if(cfx) cfx.checked = clickFxOn;
  syncFireflyRow();
})();





/* -- FALLING PARTICLES CANVAS -- */
if(!_isMobile && !_lowPerfDevice && _enableDecorativeFx) {
(function(){
  const canvas = document.getElementById('fallingCanvas');
  if(!canvas || _lowPerfDevice) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], MAX = 24, rafId = null, last = 0;
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();
  const palette = ['rgba(255,255,255,','rgba(165,180,252,','rgba(196,181,253,','rgba(167,243,208,'];
  function Particle(){ this.reset(true); }
  Particle.prototype.reset = function(init){
    this.x = Math.random()*W; this.y = init ? Math.random()*H : -20;
    this.r = Math.random()*2.5+0.8; this.vy = Math.random()*0.8+0.3; this.vx = (Math.random()-0.5)*0.4;
    this.opacity = Math.random()*0.6+0.2; this.tw = Math.random()*Math.PI*2; this.spd = Math.random()*0.03+0.01;
    this.color = palette[Math.floor(Math.random()*palette.length)]; this.type = Math.random()>0.6?1:0;
  };
  Particle.prototype.draw = function(){
    ctx.save(); this.tw += this.spd;
    const op = this.opacity*(0.6+0.4*Math.sin(this.tw));
    ctx.globalAlpha = op; ctx.fillStyle = this.color+op+')';
    ctx.shadowColor = this.color+'1)'; ctx.shadowBlur = this.r*4;
    ctx.translate(this.x, this.y);
    if(this.type===0){ ctx.beginPath(); ctx.arc(0,0,this.r,0,Math.PI*2); ctx.fill(); }
    else { const r=this.r*1.5,s=r*0.35; ctx.rotate(this.tw*0.5); ctx.beginPath(); ctx.moveTo(0,-r); ctx.quadraticCurveTo(s,-s,r,0); ctx.quadraticCurveTo(s,s,0,r); ctx.quadraticCurveTo(-s,s,-r,0); ctx.quadraticCurveTo(-s,-s,0,-r); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  };
  Particle.prototype.update = function(){
    this.x+=this.vx; this.y+=this.vy;
    if(this.y>H+20) this.reset(false);
    if(this.x<-20) this.x=W+20; if(this.x>W+20) this.x=-20;
  };
  for(let i=0;i<MAX;i++) particles.push(new Particle());
  function loop(now){
    rafId = requestAnimationFrame(loop);
    if(!_pageFxActive() || document.body.classList.contains('no-particles')) return;
    if(now - last < 40) return;
    last = now;
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{p.update();p.draw();});
  }
  rafId = requestAnimationFrame(loop);
})();
} // end !_isMobile guard for falling particles



/* -- CURSOR -- */
if(!_isMobile && !_enableDecorativeFx) {
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorDot = document.getElementById('cursorDot');
  if(cursorGlow) cursorGlow.style.display = 'none';
  if(cursorDot) cursorDot.style.display = 'none';
}
if(!_isMobile && _enableDecorativeFx) {
const cursorGlow = document.getElementById('cursorGlow');
const cursorDot = document.getElementById('cursorDot');
let mouseX=0, mouseY=0;
let glowTicking = false;
const reactiveTextTargets = Array.from(document.querySelectorAll(
  '.text-glow, .section-title, .nav-link, #mobileMenu a, #mobileMenu button,' +
  '#hero-greeting, #hero-subtitle, #hero-description,' +
  '#about h2, #about h3, #about h4, #about p, #about span,' +
  '#skills h2, #skills h3, #skills p, #skills span,' +
  '#projects h2, #projects h3, #projects p, #projects a, #projects span,' +
  '#faq h2, #faq h3, #faq p, #faq span,' +
  '#contact h2, #contact h3, #contact p, #contact span,' +
  '.text-white, .text-gray-300, .text-gray-400'
)).filter(el =>
  !el.closest('.btn-primary, .btn-outline, .skill-percent, .gradient-text, .nav-logo, .tool-badge, .social-icon')
);
reactiveTextTargets.forEach(el => el.classList.add('light-reactive'));
const glowTargets = Array.from(document.querySelectorAll('.glow-element, .card-glow, .text-glow'));

function updateCursorTheme(){
  const isLight = document.body.classList.contains('light-mode');
  const isWukong = document.body.classList.contains('wukong-mode');
  if(cursorDot){
    if(isWukong){
      cursorDot.style.background = 'rgba(74,184,96,0.9)';
      cursorDot.style.boxShadow = '0 0 14px rgba(74,184,96,0.55)';
    } else if(isLight){
      cursorDot.style.background = 'rgba(30,27,75,0.8)';
      cursorDot.style.boxShadow = '0 0 12px rgba(99,102,241,0.5)';
    } else {
      cursorDot.style.background = 'rgba(255,255,255,0.6)';
      cursorDot.style.boxShadow = '0 0 15px rgba(255,255,255,0.3)';
    }
  }
}
updateCursorTheme();
// sync when theme changes
const _cursorThemeObs = new MutationObserver(updateCursorTheme);
_cursorThemeObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorGlow.style.left = mouseX+'px'; cursorGlow.style.top = mouseY+'px';
  cursorDot.style.left = mouseX+'px'; cursorDot.style.top = mouseY+'px';
  if(!glowTicking){
    glowTicking = true;
    requestAnimationFrame(() => {
      updateGlowElements();
      glowTicking = false;
    });
  }
});

function updateGlowElements(){
  glowTargets.forEach(el => {
    const r = el.getBoundingClientRect();
    const cx = r.left+r.width/2, cy = r.top+r.height/2;
    const d = Math.sqrt((mouseX-cx)**2+(mouseY-cy)**2);
    el.classList.toggle('active', d < 160);
  });
  reactiveTextTargets.forEach(el => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const d = Math.sqrt((mouseX - cx) ** 2 + (mouseY - cy) ** 2);
    el.classList.toggle('active', d < 170);
  });
}
} // end !_isMobile guard for cursor

const progressBar = document.getElementById('scrollProgress');
const backToTopBtn = document.getElementById('backToTop');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const mainHeaderNav = document.getElementById('mainHeaderNav');

/* -- SMOOTH SCROLL ENGINE -- */
const ntxvSmoothScroll = (() => {
  const wrapper = document.querySelector('.app-wrapper');
  const enabled = !!wrapper && !_isMobile && !_prefersReducedMotion;
  let currentY = 0;
  let targetY = 0;
  let velocity = 0;
  let maxScroll = 0;
  let rafId = 0;
  let lastFrame = performance.now();
  let resizeRaf = 0;
  const friction = 0.954;
  const lerpStrength = 0.17;
  const wheelBoost = 0.5;
  const velocityBoost = 0.07;
  const maxVelocity = 102;
  const minVelocity = 0.08;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function getNativeScrollY() {
    return window.scrollY || window.pageYOffset || 0;
  }

  function getScrollY() {
    return enabled ? currentY : getNativeScrollY();
  }

  function getMaxScroll() {
    return maxScroll;
  }

  function normalizeDelta(event) {
    let delta = event.deltaY;
    if (event.deltaMode === 1) delta *= 16;
    else if (event.deltaMode === 2) delta *= window.innerHeight;
    return clamp(delta, -180, 180);
  }

  function syncHeight() {
    if (!enabled) return;
    const wrapperHeight = Math.ceil(wrapper.scrollHeight);
    document.body.style.height = `${wrapperHeight}px`;
    maxScroll = Math.max(0, wrapperHeight - window.innerHeight);
    targetY = clamp(targetY, 0, maxScroll);
    currentY = clamp(currentY, 0, maxScroll);
  }

  function scheduleRefresh() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      syncHeight();
      render(true);
    });
  }

  function render(force = false) {
    if (!enabled) return;
    const roundedY = Math.round(currentY * 1000) / 1000;
    wrapper.style.transform = `translate3d(0, ${-roundedY}px, 0)`;
    syncScrollUI(currentY, maxScroll, force);
  }

  function tick(now) {
    if (!enabled) return;
    const frameScale = Math.min(2.5, Math.max(0.5, (now - lastFrame) / 16.6667 || 1));
    lastFrame = now;

    velocity *= Math.pow(friction, frameScale);
    targetY = clamp(targetY + velocity * frameScale, 0, maxScroll);

    const dynamicLerp = 1 - Math.pow(1 - lerpStrength, frameScale);
    currentY += (targetY - currentY) * dynamicLerp;

    if (Math.abs(targetY - currentY) < 0.1 && Math.abs(velocity) < minVelocity) {
      currentY = targetY;
      velocity = 0;
    }

    render();
    rafId = requestAnimationFrame(tick);
  }

  function isInputLocked() {
    return document.body.style.overflow === 'hidden';
  }

  function scrollTo(target, options = {}) {
    const nextY = clamp(target, 0, maxScroll);
    targetY = nextY;
    if (options.immediate) {
      currentY = nextY;
      velocity = 0;
      render(true);
    }
  }

  function getElementTop(el) {
    return el.getBoundingClientRect().top + getScrollY();
  }

  if (enabled) {
    document.body.classList.add('smooth-scroll-enabled');
    window.scrollTo(0, 0);
    syncHeight();
    render(true);

    window.addEventListener('wheel', event => {
      if (isInputLocked()) return;
      if (event.ctrlKey) return;
      event.preventDefault();
      const delta = normalizeDelta(event);
      targetY = clamp(targetY + delta * wheelBoost, 0, maxScroll);
      velocity = clamp(velocity + delta * velocityBoost, -maxVelocity, maxVelocity);
    }, { passive: false });

    window.addEventListener('resize', scheduleRefresh, { passive: true });
    window.addEventListener('load', scheduleRefresh, { once: true });
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(scheduleRefresh);
      observer.observe(wrapper);
    }

    rafId = requestAnimationFrame(tick);
  }

  return {
    enabled,
    getScrollY,
    getMaxScroll,
    getElementTop,
    refresh: scheduleRefresh,
    scrollTo
  };
})();
window.NTXVSmoothScroll = ntxvSmoothScroll;

function getPageScrollY() {
  return ntxvSmoothScroll.getScrollY();
}

function getPageMaxScroll() {
  return ntxvSmoothScroll.getMaxScroll ? ntxvSmoothScroll.getMaxScroll() : Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function syncScrollUI(scrolled = getPageScrollY(), max = getPageMaxScroll()) {
  const pct = max > 0 ? (scrolled / max * 100) : 0;
  progressBar.style.width = pct + '%';
  if (pct > 88) progressBar.classList.add('near-end');
  else progressBar.classList.remove('near-end');
  backToTopBtn.classList.toggle('show', scrolled > 400);
  updateNavActive(scrolled);
  if (mainHeaderNav && window.innerWidth <= 768) {
    mainHeaderNav.classList.toggle('mobile-home-hidden', scrolled > 40);
  }
  if (typeof window.__ntxvUpdateFloatingMenu === 'function') {
    window.__ntxvUpdateFloatingMenu(scrolled);
  }
  if (window.VMP && typeof window.VMP.handleScroll === 'function') {
    window.VMP.handleScroll(scrolled);
  }
}

/* -- SCROLL PROGRESS BAR -- */
let scrollTicking = false;
if (!ntxvSmoothScroll.enabled) {
  window.addEventListener('scroll', () => {
    if(!scrollTicking){
      requestAnimationFrame(() => {
        syncScrollUI(window.scrollY, Math.max(0, document.documentElement.scrollHeight - window.innerHeight));
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
}

/* -- BACK TO TOP -- */
backToTopBtn.addEventListener('click', () => {
  if (ntxvSmoothScroll.enabled) {
    ntxvSmoothScroll.scrollTo(0);
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* -- NAV ACTIVE -- */
function updateNavActive(scrolled = getPageScrollY()){
  let current = '';
  sections.forEach(s => { if(scrolled >= s.offsetTop-200) current = s.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href')==='#'+current));
}

/* -- SMOOTH SCROLL -- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if(!t) return;
    if (ntxvSmoothScroll.enabled) {
      ntxvSmoothScroll.scrollTo(ntxvSmoothScroll.getElementTop(t) - 28);
    } else {
      t.scrollIntoView({behavior:'smooth',block:'start'});
    }
    closeMobileMenu();
  });
});

/* -- FREE MENU DROPDOWN -- */
function toggleFreeMenu(e) {
  e.stopPropagation();
  const dd = document.getElementById('freeMenuDropdown');
  const ch = document.getElementById('freeMenuChevron');
  const isOpen = dd.style.opacity === '1';
  if (isOpen) {
    dd.style.opacity = '0';
    dd.style.pointerEvents = 'none';
    dd.style.transform = 'translateX(-50%) translateY(-6px)';
    ch.style.transform = 'rotate(0deg)';
  } else {
    // ï¿½ï¿½ng d?ch v? dropdown tru?c
    closeDichVuNavMenu();
    dd.style.opacity = '1';
    dd.style.pointerEvents = 'all';
    dd.style.transform = 'translateX(-50%) translateY(0)';
    ch.style.transform = 'rotate(180deg)';
  }
}
function closeFreeMenu() {
  const dd = document.getElementById('freeMenuDropdown');
  const ch = document.getElementById('freeMenuChevron');
  if (!dd) return;
  dd.style.opacity = '0';
  dd.style.pointerEvents = 'none';
  dd.style.transform = 'translateX(-50%) translateY(-6px)';
  if (ch) ch.style.transform = 'rotate(0deg)';
}
document.addEventListener('click', function(e) {
  if (!e.target.closest('.free-menu-wrap')) closeFreeMenu();
});

/* -- MOBILE MENU -- */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');
function toggleMobileSlideMenu(open){
  if(!mobileMenu || !mobileOverlay) return;
  const shouldOpen = typeof open === 'boolean' ? open : !mobileMenu.classList.contains('menu-open');
  mobileMenu.classList.toggle('menu-open', shouldOpen);
  mobileOverlay.classList.toggle('menu-open', shouldOpen);
  document.body.classList.toggle('mobile-menu-active', shouldOpen);
}
if(mobileMenuBtn){
  mobileMenuBtn.addEventListener('click', () => toggleMobileSlideMenu(true));
}
function closeMobileMenu(){ toggleMobileSlideMenu(false); }
document.addEventListener('keydown', e => { if(e.key==='Escape'){ closeMobileMenu(); document.getElementById('payNowPopup').classList.remove('show'); document.getElementById('contactModal').classList.remove('show'); } });

/* -- INTERSECTION OBSERVER -- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.querySelectorAll('.skill-progress').forEach(bar => {
        bar.style.transform = `scaleX(${bar.style.getPropertyValue('--progress')})`;
      });
      entry.target.querySelectorAll('.counter').forEach(c => animateCounter(c));
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

function animateCounter(el){
  if(!el || el.dataset.counting === '1') return;
  const target = parseInt(el.getAttribute('data-target'));
  if(!Number.isFinite(target)) return;
  el.dataset.counting = '1';
  const start = performance.now();
  const DUR = 1400;
  function tick(now){
    const p = Math.min(1, (now - start) / DUR);
    const val = Math.floor(target * (1 - Math.pow(1 - p, 3)));
    el.textContent = (p >= 1) ? (target + '+') : String(val);
    if(p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}


/* -- TOAST NOTIFICATION -- */
function showToast(msg, type='info'){
  const icons = { success:NTXV_UI_ICONS.toastSuccess, error:NTXV_UI_ICONS.toastError, info:NTXV_UI_ICONS.toastInfo };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${msg}</span><span class="toast-dismiss">${NTXV_UI_ICONS.close}</span>`;
  document.getElementById('toastContainer').appendChild(toast);
  toast.querySelector('.toast-dismiss').onclick = () => dismissToast(toast);
  toast.addEventListener('click', () => dismissToast(toast));
  setTimeout(() => dismissToast(toast), 4200);
}
function dismissToast(t){ t.classList.add('hide'); setTimeout(() => t.remove(), 300); }

/* -- PAY NOW BUTTON -- */
(function(){
  const btn = document.getElementById('payNowBtn');
  const popup = document.getElementById('payNowPopup');
  let expanded = false;
  btn.addEventListener('click', () => {
    if(!expanded){ btn.classList.add('expanded'); expanded = true; }
    else { popup.classList.add('show'); }
  });
  document.addEventListener('click', e => {
    if(!btn.contains(e.target) && !popup.contains(e.target)){ btn.classList.remove('expanded'); expanded = false; }
  });
})();



/* -- OCEAN WAVE THEME TRANSITION -- */
function triggerOceanWave(onMidpoint) {
  const wave = document.getElementById('oceanWave');
  if(!wave){ if(onMidpoint) onMidpoint(); return; }

  // Spawn bubbles along the wave front
  for(let i = 0; i < 14; i++){
    const b = document.createElement('div');
    b.className = 'ow-bubble';
    const sz = 3 + Math.random() * 10;
    const bx = (Math.random() - 0.5) * 80;
    const by = -(40 + Math.random() * 80);
    b.style.cssText = `width:${sz}px;height:${sz}px;left:${5+Math.random()*90}%;top:${10+Math.random()*80}%;--bx:${bx}px;--by:${by}px;animation-delay:${Math.random()*0.4}s;animation-duration:${0.6+Math.random()*0.5}s`;
    wave.appendChild(b);
    setTimeout(()=>b.remove(), 1500);
  }

  wave.classList.remove('wave-enter','wave-exit');
  void wave.offsetWidth;
  wave.classList.add('wave-enter');

  // At ~60% of sweep duration, apply the theme change (wave has already covered majority of screen)
  setTimeout(() => {
    if(onMidpoint) onMidpoint();
  }, 430);

  // Begin recession after wave fully covers screen
  setTimeout(() => {
    wave.classList.remove('wave-enter');
    void wave.offsetWidth;
    wave.classList.add('wave-exit');
    setTimeout(() => wave.classList.remove('wave-exit'), 800);
  }, 720);
}

/* -- THEME PICKER DROPDOWN -- */
(function(){
  const btn = document.getElementById('themeToggle');
  const icon = btn.querySelector('.theme-icon');
  const picker = document.getElementById('themePicker');
  const THEMES = ['dark','light','wukong'];
  const ICONS  = {
    dark: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>',
    light: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5"/><path d="M12 19.5V22"/><path d="M4.93 4.93l1.77 1.77"/><path d="M17.3 17.3l1.77 1.77"/><path d="M2 12h2.5"/><path d="M19.5 12H22"/><path d="M4.93 19.07l1.77-1.77"/><path d="M17.3 6.7l1.77-1.77"/></svg>',
    wukong: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 14c1.5-4 8.5-4 10 0"/><path d="M8.5 10.5c0-2 1.3-3.5 3.5-3.5s3.5 1.5 3.5 3.5"/><path d="M9 14.5c0 2.2 1.2 4.5 3 4.5s3-2.3 3-4.5"/><path d="M9 10c-1.2-.8-2.5-.7-3.5.2"/><path d="M15 10c1.2-.8 2.5-.7 3.5.2"/><path d="M10.5 15.5h3"/></svg>'
  };
  window.NTXV_THEME_ICONS = ICONS;
  // Ch??? d??ng theme ???? l??u n???u user t???ng ch???n "L??u l???i", ng?????c l???i d??ng dark m???c ?????nh
  let cur = (localStorage.getItem('themeSaved') === '1')
    ? (localStorage.getItem('themeMode') || 'dark')
    : 'dark';
  let pickerOpen = false;

  function applyThemeInternal(t, doWave){
    const prev = cur; cur = t;
    const apply = () => {
      document.body.classList.remove('light-mode','wukong-mode');
      if(t==='light') document.body.classList.add('light-mode');
      if(t==='wukong') document.body.classList.add('wukong-mode');
      icon.innerHTML = ICONS[t];
      btn.classList.remove('spinning'); void btn.offsetWidth; btn.classList.add('spinning');
      const spBtn = document.getElementById('spThemeToggle');
      if(spBtn) spBtn.innerHTML = ICONS[t];
      const opBtn = document.getElementById('opThemeToggle');
      if(opBtn) opBtn.innerHTML = ICONS[t];
      const dvBtn = document.getElementById('dvThemeToggle');
      if(dvBtn) dvBtn.innerHTML = ICONS[t];
      THEMES.forEach(th => {
        const el = document.getElementById('tp-'+th);
        if(el) el.classList.toggle('tp-active', th===t);
      });
      if(window._wukongForestToggle){
        if(t==='wukong'){
          const saved = localStorage.getItem('ntxv_firefly');
          window._wukongForestToggle(saved !== '0');
        } else {
          window._wukongForestToggle(false);
        }
      }
      if(window.syncFireflyRow) window.syncFireflyRow();
    };
    if(doWave && prev !== t) triggerOceanWave(apply);
    else apply();
  }

  applyThemeInternal(cur, false);

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    pickerOpen = !pickerOpen;
    picker.classList.toggle('tp-open', pickerOpen);
  });

  document.addEventListener('click', (e) => {
    if(!picker.contains(e.target) && e.target !== btn){
      pickerOpen = false;
      picker.classList.remove('tp-open');
    }
  });

  window._applyTheme = (t) => applyThemeInternal(t, true);
  window._getCurTheme = () => cur;
  window.selectTheme = (t) => {
    pickerOpen = false;
    picker.classList.remove('tp-open');
    applyThemeInternal(t, true);
    // Show save popup AFTER the theme has been applied
    const themeNames = { dark: 'Giao di\u1ec7n t\u1ed1i', light: 'Giao di\u1ec7n s\u00e1ng', wukong: 'Black Myth Wukong' };
    setTimeout(() => {
      if(window.showSaveThemePopup) window.showSaveThemePopup(themeNames[t] || t);
    }, 900);
  };
})();

/* -- LANGUAGE TOGGLE (VI/EN) -- */
(function(){
  const btn = document.getElementById('langToggle');
  const label = btn.querySelector('.lang-label');
  let isEN = localStorage.getItem('lang') === 'en';

  // Translation map - 100% comprehensive
  const translations = {
    // Hero
    'hero-greeting': { vi: 'Xin ch\u00e0o, t\u00f4i l\u00e0', en: 'Hello, I am' },
    'hero-subtitle': { vi: 'Developer Cheats & UI/UX Designer & Animation', en: 'Cheats Developer & UI/UX Designer & Animation' },
    'hero-description': { vi: 'T\u00f4i l\u00e0 m\u1ed9t nh\u00e0 thi\u1ebft k\u1ebf \u0111am m\u00ea t\u1ea1o ra nh\u1eefng tr\u1ea3i nghi\u1ec7m s\u1ed1 tuy\u1ec7t v\u1eddi. V\u1edbi h\u01a1n 2 n\u0103m kinh nghi\u1ec7m, t\u00f4i chuy\u00ean v\u1ec1 ph\u00e1t tri\u1ec3n web v\u00e0 thi\u1ebft k\u1ebf giao di\u1ec7n ng\u01b0\u1eddi d\u00f9ng.', en: 'I am a passionate designer creating amazing digital experiences. With over 2 years of experience, I specialize in web development and UI/UX design.' },
    // About
    'about-title': { vi: 'V\u1ec1 t\u00f4i', en: 'About Me' },
    'about-p1': { vi: 'T\u00f4i l\u00e0 m\u1ed9t nh\u00e0 thi\u1ebft k\u1ebf Frontend Developer & UI Designer v\u1edbi ni\u1ec1m \u0111am m\u00ea m\u1ea1nh li\u1ec7t trong vi\u1ec7c t\u1ea1o ra nh\u1eefng s\u1ea3n ph\u1ea9m s\u1ed1 \u0111\u1eb9p m\u1eaft v\u00e0 hi\u1ec7u qu\u1ea3. V\u1edbi n\u1ec1n t\u1ea3ng hi\u1ec3u bi\u1ebft frontend v\u00e0 backend, t\u00f4i c\u00f3 kh\u1ea3 n\u0103ng x\u00e2y d\u1ef1ng c\u00e1c \u1ee9ng d\u1ee5ng web ho\u00e0n ch\u1ec9nh t\u1eeb \u0111\u1ea7u \u0111\u1ebfn cu\u1ed1i.', en: 'I am a Frontend Developer & UI Designer with a strong passion for creating beautiful and effective digital products. With knowledge of both frontend and backend, I can build complete web applications from scratch.' },
    'about-p2': { vi: 'Khi kh\u00f4ng l\u00e0m g\u00ec, b\u1ea1n c\u00f3 th\u1ec3 th\u1ea5y t\u00f4i \u0111ang kh\u00e1m ph\u00e1 c\u00f4ng ngh\u1ec7 m\u1edbi, t\u00ecm ki\u1ebfm nh\u1eefng ch\u1ee9c n\u0103ng \u0111\u1ed9c l\u1ea1, ho\u1eb7c ch\u01a1i game. T\u00f4i tin r\u1eb1ng vi\u1ec7c h\u1ecdc h\u1ecfi kh\u00f4ng ng\u1eebng l\u00e0 ch\u00eca kh\u00f3a \u0111\u1ec3 tr\u1edf th\u00e0nh m\u1ed9t ng\u01b0\u1eddi t\u00e0i gi\u1ecfi.', en: 'When I\'m not working, you can find me exploring new technologies, discovering unique features, or gaming. I believe continuous learning is the key to becoming truly skilled.' },
    'exp-title': { vi: 'Kinh nghi\u1ec7m l\u00e0m vi\u1ec7c', en: 'Work Experience' },
    // Contact
    'contact-title': { vi: 'Li\u00ean h\u1ec7 v\u1edbi t\u00f4i', en: 'Contact Me' },
    'contact-sub': { vi: 'B\u1ea1n c\u00f3 d\u1ef1 \u00e1n c\u1ea7n th\u1ef1c hi\u1ec7n? H\u00e3y li\u00ean h\u1ec7 v\u1edbi t\u00f4i \u0111\u1ec3 \u0111\u01b0\u1ee3c t\u01b0 v\u1ea5n mi\u1ec5n ph\u00ed!', en: 'Have a project in mind? Contact me for a free consultation!' },
    'contact-info-title': { vi: 'Th\u00f4ng tin li\u00ean h\u1ec7', en: 'Contact Information' },
    'msg-form-title': { vi: 'G\u1eedi tin nh\u1eafn', en: 'Send Message' },
    'submit-btn': { vi: 'G\u1eedi tin nh\u1eafn', en: 'Send Message' },
    // Footer
    'footer-copy': { vi: '\u00a9 2026 Nguyen Truong Tu \u2022 ADMIN NTXV SOFTWARE. T\u1ea5t c\u1ea3 quy\u1ec1n \u0111\u01b0\u1ee3c b\u1ea3o l\u01b0u.', en: '\u00a9 2026 Nguyen Truong Tu \u2022 ADMIN NTXV SOFTWARE. All rights reserved.' },
    // Boost section
    'boost-title': { vi: 'T\u0103ng T\u01b0\u01a1ng T\u00e1c MXH', en: 'Social Media Boost' },
    'boost-sub': { vi: 'D\u1ecbch v\u1ee5 t\u0103ng followers, like, comment ch\u1ea5t l\u01b0\u1ee3ng cao tr\u00ean c\u00e1c n\u1ec1n t\u1ea3ng m\u1ea1ng x\u00e3 h\u1ed9i h\u00e0ng \u0111\u1ea7u', en: 'High-quality followers, likes, and comment boosting on top social media platforms' },
    // Hero buttons
    'hero-btn1': { vi: 'Xem d\u1ef1 \u00e1n c\u1ee7a t\u00f4i', en: 'View My Projects' },
    'hero-btn2': { vi: 'Li\u00ean h\u1ec7 ngay', en: 'Contact Now' },
    // Projects
    'projects-title': { vi: 'D\u1ef1 \u00e1n n\u1ed5i b\u1eadt', en: 'Featured Projects' },
    'projects-sub': { vi: 'M\u1ed9t s\u1ed1 d\u1ef1 \u00e1n ti\u00eau bi\u1ec3u m\u00e0 t\u00f4i \u0111\u00e3 th\u1ef1c hi\u1ec7n', en: 'Some representative projects I have completed' },
    // Skills
    'skills-title': { vi: 'K\u1ef9 n\u0103ng c\u1ee7a t\u00f4i', en: 'My Skills' },
    'skills-sub': { vi: 'Nh\u1eefng c\u00f4ng ngh\u1ec7 v\u00e0 k\u1ef9 n\u0103ng m\u00e0 t\u00f4i \u0111\u00e3 t\u00edch l\u0169y qua nhi\u1ec1u n\u0103m l\u00e0m vi\u1ec7c', en: 'Technologies and skills I have accumulated over years of work' },
  };

  // Extra inline translations for elements not covered by data-vi/en or IDs
  const inlineMap = {
        vi: {
      // About section stats
      '[data-about-stat="years"]': 'N\u0103m kinh nghi\u1ec7m',
      '[data-about-stat="projects"]': 'D\u1ef1 \u00e1n ho\u00e0n th\u00e0nh',
      '[data-about-stat="clients"]': 'Kh\u00e1ch h\u00e0ng h\u00e0i l\u00f2ng',
      '[data-about-stat="certs"]': 'Ch\u1ee9ng ch\u1ec9',
      // Experience
      '[data-exp="self"]': 'T\u1ef1 h\u1ecdc t\u1ea1i nh\u00e0 v\u00e0 t\u1ef1 trau d\u1ed3i ki\u1ebfn th\u1ee9c',
      '[data-exp="social"]': 'Nh\u1eadn \u0111\u01a1n t\u1eeb c\u00e1c kh\u00e1ch h\u00e0ng tr\u00ean m\u1ea1ng x\u00e3 h\u1ed9i, ch\u1ee7 y\u1ebfu l\u00e0 Facebook, Zalo, Discord',
      '[data-exp="cheat"]': 'B\u00e1n c\u00e1c ph\u1ea7n m\u1ec1m can thi\u1ec7p game cho ng\u01b0\u1eddi ch\u01a1i',
      // Experience times
      '[data-exp-time="self"]': '2021 \u2022 Hi\u1ec7n t\u1ea1i (2026)',
      '[data-exp-time="social"]': 'Facebook Groups \u2022 2021 - Hi\u1ec7n t\u1ea1i (2026)',
      '[data-exp-time="cheat"]': 'CHEATS \u2022 2023 - Hi\u1ec7n t\u1ea1i (2026)',
      // Tools heading
      '[data-tools-heading]': 'C\u00f4ng c\u1ee5 & Kh\u00e1c',
      // Skills card headings
      '[data-skill-section="design"]': 'Thi\u1ebft k\u1ebf \u0111\u1ed3 h\u1ecda',
      '[data-skill-section="it"]': 'C\u00f4ng ngh\u1ec7 th\u00f4ng tin',
      // Contact info
      '[data-contact="address-val"]': 'TP. H\u1ed3 Ch\u00ed Minh - B\u00ecnh Ch\u00e1nh, Vi\u1ec7t Nam',
      '[data-contact="zalo-note"]': 'G\u1eedi bill x\u00e1c nh\u1eadn sau khi thanh to\u00e1n',
      '[data-contact="follow"]': 'H\u00e3y theo d\u00f5i t\u00f4i',
      // Contact form labels
      '[data-label="name"]': 'H\u1ecd v\u00e0 t\u00ean',
      '[data-label="email"]': 'Email',
      '[data-label="subject"]': 'Ch\u1ee7 \u0111\u1ec1',
      '[data-label="message"]': 'N\u1ed9i dung',
      // Footer links
      '[data-footer="privacy"]': 'Ch\u00ednh s\u00e1ch b\u1ea3o m\u1eadt',
      '[data-footer="terms"]': '\u0110i\u1ec1u kho\u1ea3n s\u1eed d\u1ee5ng',
      // FreeFireSection 
      '[data-ff="title"]': 'Cheat Free Fire',
      '[data-ff="sub"]': 'Ph\u1ea7n m\u1ec1m can thi\u1ec7p game chuy\u00ean nghi\u1ec7p - Aimbot, Bypass, T\u1ed1i \u01b0u m\u00e1y',
      // Products
      '[data-product="1day"]': '1 Ng\u00e0y',
      '[data-product="7days"]': '7 Ng\u00e0y',
      '[data-product="30days"]': '30 Ng\u00e0y',
      '[data-product="forever"]': 'V\u0129nh Vi\u1ec5n',
      '[data-product="price-label"]': 'Gi\u00e1 Ni\u00eam Y\u1ebft',
      '[data-product="optimize-desc"]': 'C\u1ea3i thi\u1ec7n t\u1ed1c \u0111\u1ed9 m\u00e1y - T\u1eaft t\u00ednh n\u0103ng th\u1eeba, t\u0103ng hi\u1ec7u su\u1ea5t High Performance v\u1edbi \u0111\u1ed9 tr\u1ec5 c\u1ef1c th\u1ea5p',
      // Contact section info labels
      '[data-contact-label="email"]': 'Email',
      '[data-contact-label="zalo"]': 'Zalo / S\u0110T',
      '[data-contact-label="address"]': '\u0110\u1ecba ch\u1ec9',
      // Section form
      '[data-form-title]': 'G\u1eedi tin nh\u1eafn',
      '[data-contact-info-title]': 'Th\u00f4ng tin li\u00ean h\u1ec7',
      // Pay popup
      '[data-pay="title"]': 'THANH TO\u00c1N',
      '[data-pay="sub"]': 'Qu\u00e9t m\u00e3 QR \u0111\u1ec3 thanh to\u00e1n',
      '[data-pay="note"]': '<strong>Ghi ch\u00fa:</strong> Sau khi chuy\u1ec3n kho\u1ea3n, vui l\u00f2ng ch\u1ee5p m\u00e0n h\u00ecnh v\u00e0 g\u1eedi v\u1ec1 Zalo <strong>0984315043</strong>. X\u1eed l\u00fd trong <strong>5-15 ph\u00fat</strong>. C\u1ea3m \u01a1n!',
      // Buy buttons
      '[data-buy-btn]': 'Mua ngay',
      '[data-contact-now-btn]': 'Li\u00ean h\u1ec7 ngay',
    },    en: {
      '[data-about-stat="years"]': 'Years Experience',
      '[data-about-stat="projects"]': 'Projects Done',
      '[data-about-stat="clients"]': 'Happy Clients',
      '[data-about-stat="certs"]': 'Certificates',
      '[data-exp="self"]': 'Self-taught at home, continuously improving my skills',
      '[data-exp="social"]': 'Taking orders from clients on social media, mainly Facebook, Zalo, Discord',
      '[data-exp="cheat"]': 'Selling game modification software to players',
      '[data-exp-time="self"]': '2021 ï¿½ Present (2026)',
      '[data-exp-time="social"]': 'Facebook Groups ï¿½ 2021 - Present (2026)',
      '[data-exp-time="cheat"]': 'CHEATS ï¿½ 2023 - Present (2026)',
      '[data-tools-heading]': 'Tools & Other',
      '[data-skill-section="design"]': 'Graphic Design',
      '[data-skill-section="it"]': 'Information Technology',
      '[data-contact="address-val"]': 'Ho Chi Minh City - Binh Chanh, Vietnam',
      '[data-contact="zalo-note"]': 'Send payment confirmation screenshot',
      '[data-contact="follow"]': 'Follow Me',
      '[data-label="name"]': 'Full Name',
      '[data-label="email"]': 'Email',
      '[data-label="subject"]': 'Subject',
      '[data-label="message"]': 'Message',
      '[data-footer="privacy"]': 'Privacy Policy',
      '[data-footer="terms"]': 'Terms of Service',
      '[data-ff="title"]': 'Free Fire Cheats',
      '[data-ff="sub"]': 'Professional game modification software - Aimbot, Bypass, PC Optimization',
      '[data-product="1day"]': '1 Day',
      '[data-product="7days"]': '7 Days',
      '[data-product="30days"]': '30 Days',
      '[data-product="forever"]': 'Lifetime',
      '[data-product="price-label"]': 'Listed Price',
      '[data-product="optimize-desc"]': 'Improve PC speed - Disable unnecessary features, boost performance with ultra-low latency in High Performance mode',
      '[data-contact-label="email"]': 'Email',
      '[data-contact-label="zalo"]': 'Zalo / Phone',
      '[data-contact-label="address"]': 'Address',
      '[data-form-title]': 'Send Message',
      '[data-contact-info-title]': 'Contact Information',
      '[data-pay="title"]': 'PAYMENT',
      '[data-pay="sub"]': 'Scan the QR code to pay',
      '[data-pay="note"]': '<strong>Note:</strong> After transferring, please screenshot and send to Zalo <strong>0984315043</strong>. Processed within <strong>5-15 minutes</strong>. Thank you!',
      '[data-buy-btn]': 'Buy Now',
      '[data-contact-now-btn]': 'Contact Now',
    }
  };

  function applyLang(en) {
    const lang = en ? 'en' : 'vi';
    // data-vi / data-en elements
    document.querySelectorAll('[data-vi]').forEach(el => {
      el.textContent = en ? el.dataset.en : el.dataset.vi;
    });
    // Named IDs
    Object.entries(translations).forEach(([id, obj]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = en ? obj.en : obj.vi;
    });
    // Inline selector map
    Object.entries(inlineMap[lang]).forEach(([sel, val]) => {
      try {
        document.querySelectorAll(sel).forEach(el => {
          if(val.includes('<')) el.innerHTML = val;
          else el.textContent = val;
        });
      } catch(e) {}
    });
    // Nav label
    label.textContent = en ? 'EN' : 'VI';
    document.documentElement.lang = en ? 'en' : 'vi';
    // Update form placeholders
    if(en){
      const n = document.getElementById('name'); if(n) n.placeholder='Full Name';
      const e = document.getElementById('email'); if(e) e.placeholder='email@example.com';
      const m = document.getElementById('message'); if(m) m.placeholder='Describe your message in detail...';
      const sb = document.querySelector('#contactForm button[type=submit]'); if(sb) sb.textContent='Send Message';
    } else {
      const n = document.getElementById('name'); if(n) n.placeholder='Nguy\u1ec5n V\u0103n A';
      const e = document.getElementById('email'); if(e) e.placeholder='email@example.com';
      const s = document.getElementById('subject'); if(s) s.placeholder='H\u00e3y \u0111\u1eb7t ch\u1ee7 \u0111\u1ec1';
      const m = document.getElementById('message'); if(m) m.placeholder='M\u00f4 t\u1ea3 chi ti\u1ebft tin nh\u1eafn c\u1ee7a b\u1ea1n...';
      const sb = document.querySelector('#contactForm button[type=submit]'); if(sb) sb.textContent='G\u1eedi tin nh\u1eafn';
    }
    // Update back-to-top title
    const btt = document.getElementById('backToTop');
    if(btt) btt.title = en ? 'Back to top' : 'L\u00ean \u0111\u1ea7u trang';
    // Update document title
    document.title = en ? 'NTXV DZAII \u2022 Portfolio' : 'NTXV DZAII';
    // Contact form validation messages stored for later use
    window._lang = lang;

    // -- Chuy?n d?i giï¿½ cheat game VND ? USD --
    applyCheatPriceCurrency(en);

    // -- Re-render boost/dv panels v?i ngï¿½n ng? m?i --
    if(typeof dvRenderCategories === 'function') dvRenderCategories();
    if(typeof dvRenderServices === 'function') dvRenderServices();
    if(typeof dvUpdateTotal === 'function') dvUpdateTotal();
    if(typeof renderCategories === 'function') renderCategories();
    if(typeof renderServices === 'function') renderServices();

    // -- Cheat key labels: ngï¿½y ? day, vinh vi?n ? Lifetime --
    document.querySelectorAll('.cheat-key-label').forEach(el => {
      const txt = el.getAttribute('data-vi-label') || el.textContent;
      if(!el.getAttribute('data-vi-label')) el.setAttribute('data-vi-label', txt);
      const map = {
        'Key 1 ngï¿½y':'Key 1 Day','Key 3 ngï¿½y':'Key 3 Days','Key 7 ngï¿½y':'Key 7 Days',
        'Key 14 ngï¿½y':'Key 14 Days','Key 30 ngï¿½y':'Key 30 Days','Key vinh vi?n':'Key Lifetime',
        'Giï¿½ niï¿½m y?t':'Listed Price','Mua 1 l?n ï¿½ Dï¿½ng vinh vi?n':'One-time ï¿½ Lifetime'
      };
      el.textContent = en ? (map[txt] || txt) : txt;
    });

    // -- Data-label trï¿½n price cells (dï¿½ng trong buyWithSelected) --
    document.querySelectorAll('.selectable-price[data-label]').forEach(el => {
      const vi = el.getAttribute('data-vi-label') || el.getAttribute('data-label');
      if(!el.getAttribute('data-vi-label')) el.setAttribute('data-vi-label', vi);
      const map = {
        'Key 1 ngï¿½y':'Key 1 Day','Key 3 ngï¿½y':'Key 3 Days','Key 7 ngï¿½y':'Key 7 Days',
        'Key 14 ngï¿½y':'Key 14 Days','Key 30 ngï¿½y':'Key 30 Days','Key vinh vi?n':'Key Lifetime',
        'Mua 1 l?n ï¿½ Dï¿½ng vinh vi?n':'One-time ï¿½ Lifetime'
      };
      el.setAttribute('data-label', en ? (map[vi]||vi) : vi);
    });

    const tpLabel = document.getElementById('tpLabel');
    if(tpLabel) tpLabel.textContent = en ? 'CHOOSE THEME' : 'CH\u1eccN GIAO DI\u1ec6N';

    // -- Settings panel labels --
    const fireflyLabel = document.querySelector('#fireflyRow .settings-label');
    if(fireflyLabel) fireflyLabel.textContent = en ? 'Wukong Fireflies' : '\u0110om \u0111\u00f3m Wukong';

    // floatNotif lang refs removed

    // -- Theme save popup language (stored so next popup uses correct lang) --
    window._isEN = en;

    // -- Theme picker descriptions --
    const tpDescs = document.querySelectorAll('.tp-desc');
    if(tpDescs[0]) tpDescs[0].textContent = en ? 'Dark mystique, starry sky' : 'T\u1ed1i huy\u1ec1n b\u00ed, sao l\u1ea5p l\u00e1nh';
    if(tpDescs[1]) tpDescs[1].textContent = en ? 'Bright, easy to read daytime' : 'S\u00e1ng s\u1ee7a, d\u1ec5 \u0111\u1ecdc ban ng\u00e0y';
    if(tpDescs[2]) tpDescs[2].textContent = en ? 'Mystical Chinese bamboo forest' : 'R\u1eebng tre Trung Hoa huy\u1ec1n \u1ea3o';

    // -- Boost section: warranty badges dï¿½ re-render qua dvRenderServices --
    // -- boostServiceList (main page) cung re-render --
    if(typeof renderServices === 'function') renderServices();
  }

  // -- C?p nh?t giï¿½ cheat game --
  function applyCheatPriceCurrency(en){
    document.querySelectorAll('.selectable-price').forEach(cell => {
      const rawStr = cell.getAttribute('data-price') || '';
      const raw = parseInt(rawStr.replace(/\./g,'').replace(/[^0-9]/g,'')) || 0;
      const numEl = cell.querySelector('.cheat-price-num');
      const vndEl = cell.querySelector('.cheat-vnd');
      if(!raw || !numEl) return;
      if(en){
        const usd = (raw / 25400);
        numEl.textContent = '$' + usd.toFixed(2);
        if(vndEl){
          const origVnd = vndEl.getAttribute('data-vi-vnd') || vndEl.textContent;
          if(!vndEl.getAttribute('data-vi-vnd')) vndEl.setAttribute('data-vi-vnd', origVnd);
          vndEl.textContent = 'USD';
        }
      } else {
        numEl.textContent = rawStr;
        if(vndEl){
          const orig = vndEl.getAttribute('data-vi-vnd');
          if(orig) vndEl.textContent = orig; else vndEl.textContent = 'VND';
        }
      }
    });
    // Optimizer big price
    const bigNum = document.querySelector('.cheat-price-big');
    const bigVnd = document.querySelector('.cheat-vnd-big');
    if(bigNum){
      const rawB = parseInt(bigNum.getAttribute('data-raw') || bigNum.textContent.replace(/\D/g,'')) || 0;
      if(!bigNum.getAttribute('data-raw')) bigNum.setAttribute('data-raw', rawB);
      bigNum.textContent = en ? ('$'+(rawB/25400).toFixed(2)) : rawB.toLocaleString('vi-VN');
      if(bigVnd) bigVnd.textContent = en ? 'USD' : 'VND';
    }
  }

  if(isEN) applyLang(true);

  btn.addEventListener('click', () => {
    isEN = !isEN;
    btn.classList.remove('switching'); void btn.offsetWidth; btn.classList.add('switching');
    // Animated transition effect
    const overlay = document.getElementById('pageTransition');
    if(overlay) { overlay.classList.add('active'); setTimeout(() => overlay.classList.remove('active'), 500); }
    applyLang(isEN);
    localStorage.setItem('lang', isEN ? 'en' : 'vi');
    showToast(isEN ? 'Switched to English' : '\u0110\u00e3 chuy\u1ec3n sang Ti\u1ebfng Vi\u1ec7t', 'info');
  });
})();




/* -- LAZY IMAGE LOAD FADE -- */
(function(){
  /* Use IntersectionObserver for lazy images that aren't natively handled */
  const lazyObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        const img = entry.target;
        if(img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        img.addEventListener('load', () => img.classList.add('loaded'));
        if(img.complete) img.classList.add('loaded');
        lazyObs.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    if(img.complete) { img.classList.add('loaded'); }
    else { img.addEventListener('load', () => img.classList.add('loaded')); lazyObs.observe(img); }
  });
})();

/* -- RIPPLE EFFECT ON BUTTONS (togglable) -- */
let _clickFxEnabled = !_lowPerfDevice && localStorage.getItem('ntxv_clickfx') === '1';
(function(){
  document.querySelectorAll('.btn-primary, .btn-outline, .liquid-btn, .dl-btn').forEach(btn => {
    btn.classList.add('ripple-btn');
    btn.addEventListener('click', e => {
      if(!_clickFxEnabled) return;
      const r = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple-wave';
      const size = Math.max(r.width, r.height) * 2;
      ripple.style.width = ripple.style.height = size+'px';
      ripple.style.left = (e.clientX - r.left - size/2)+'px';
      ripple.style.top = (e.clientY - r.top - size/2)+'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
})();

/* -- CLICK PARTICLE BURST (togglable, theme-aware) -- */
if(!_isMobile && _enableDecorativeFx) {
document.addEventListener('click', (e) => {
  if(!_clickFxEnabled) return;
  const isLight = document.body.classList.contains('light-mode');
  const isWukong = document.body.classList.contains('wukong-mode');
  const colors = isWukong
    ? ['#4ab860','#c8a828','#e85820','#3a9060','#a8d040']
    : isLight
    ? ['#1e1b4b','#3730a3','#4f46e5','#6d28d9','#1e3a8a']
    : ['#6366f1','#a855f7','#ec4899','#38bdf8','#6ee7b7'];
  const count = 6;
  for(let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'burst-particle';
    const angle = (i / count) * 360;
    const dist = 40 + Math.random() * 40;
    const dx = Math.cos(angle * Math.PI/180) * dist;
    const dy = Math.sin(angle * Math.PI/180) * dist;
    p.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${colors[i%colors.length]};--dx:${dx}px;--dy:${dy}px;--duration:${0.5+Math.random()*0.3}s;`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
});
} // end !_isMobile guard for click burst

/* -- ENHANCED SCROLL REVEAL -- */
(function(){
  const revealEls = document.querySelectorAll('section, .card-glow, .project-card, .skill-item, .timeline-item, .lb-btn, .lb-link');
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if(entry.isIntersecting) {
        entry.target.style.transitionDelay = (i % 5) * 0.08 + 's';
        entry.target.classList.add('revealed');
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => {
    el.classList.add('reveal-section');
    revObs.observe(el);
  });
})();

/* -- CONTACT FORM VALIDATION with i18n -- */

/* Content protection hooks removed for better UX */

/* -- SCALE REVEAL OBSERVER -- */
(function(){
  const scaleEls = document.querySelectorAll('.scale-reveal');
  const scaleObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if(entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('scale-revealed'), i * 60);
        scaleObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  scaleEls.forEach(el => scaleObs.observe(el));
})();

/* -- SUBPAGE -- */
const spPanel = document.getElementById('subpagePanel');
const spCloseBtn = document.getElementById('subpageCloseBtn');
const NTXV_STANDALONE_PAGES = {
  software: '/phan-mem/',
  boost: '/tang-tuong-tac/',
};

function ntxvOpenStandalonePage(path) {
  const target = path || '/';
  const normalizedTarget = target.endsWith('/') ? target : target + '/';
  const normalizedCurrent = window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname + '/';
  if (normalizedCurrent === normalizedTarget) return;
  const newWindow = window.open(target, '_blank', 'noopener');
  if (!newWindow) window.location.href = target;
}

function ntxvCanUsePanelRoutes() {
  return typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:' && window.history && typeof window.history.pushState === 'function';
}

function ntxvNormalizeRoute(path) {
  if (!path) return '/';
  let clean = String(path).split('?')[0].split('#')[0];
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (clean.length > 1) clean = clean.replace(/\/+$/, '');
  return clean || '/';
}

function ntxvSetRoute(path, mode) {
  if (!ntxvCanUsePanelRoutes()) return;
  const target = ntxvNormalizeRoute(path);
  const current = ntxvNormalizeRoute(window.location.pathname);
  if (target === current) return;
  window.history[mode === 'replace' ? 'replaceState' : 'pushState']({ ntxvRoute: target }, '', target);
}

function ntxvClosePanelsSilently() {
  const op = document.getElementById('optimizePanel');
  const dv = document.getElementById('dichVuPanel');
  const blog = document.getElementById('blogSubpage');
  const pd = document.getElementById('projectDetailPage');

  if (spPanel) spPanel.classList.remove('sp-open');
  if (spCloseBtn) spCloseBtn.classList.remove('show');
  if (document.getElementById('spFallingCanvas')) document.getElementById('spFallingCanvas').style.display = 'none';
  document.querySelectorAll('.sp-bg-orb').forEach(o => o.style.display = 'none');
  if (window._spParticlesStop) window._spParticlesStop();

  if (op) op.classList.remove('sp-open', 'op-open');
  if (dv) dv.classList.remove('sp-open');
  if (blog) {
    blog.style.transform = 'translateX(100%)';
    blog.style.opacity = '0';
  }
  if (pd) {
    pd.style.transform = 'translateX(100%)';
    pd.style.opacity = '0';
  }
  document.body.style.overflow = '';
}

function ntxvApplyPanelRoute(path) {
  const clean = ntxvNormalizeRoute(path);
  ntxvClosePanelsSilently();

  if (clean === '/app-free') return ntxvOpenStandalonePage(NTXV_STANDALONE_PAGES.software);
  if (clean === '/app-optimize') return openOptimizeSubpage({ skipRoute: true });
  if (clean === '/services') return ntxvOpenStandalonePage(NTXV_STANDALONE_PAGES.boost);
  if (clean === '/blog') return openBlogSubpage({ skipRoute: true });
  if (clean.indexOf('/project/') === 0) {
    const key = clean.slice('/project/'.length);
    if (key) return openProjectDetail(key, { skipRoute: true });
  }
}

function openSubpage(opts){
  ntxvOpenStandalonePage(NTXV_STANDALONE_PAGES.software);
}

function closeSubpage(opts){
  opts = opts || {};
  spPanel.classList.remove('sp-open');
  document.body.style.overflow = '';
  updateOverlayCursorMode();
  document.getElementById('spFallingCanvas').style.display = 'none';
  document.querySelectorAll('.sp-bg-orb').forEach(o => o.style.display = 'none');
  if(window._spParticlesStop) window._spParticlesStop();
  if (!opts.skipRoute) ntxvSetRoute('/');
}

/* -- OPTIMIZE SUBPAGE -- */
function openOptimizeSubpage(opts){
  opts = opts || {};
  const op = document.getElementById('optimizePanel');
  if(!op) return;
  op.classList.add('sp-open');
  document.body.style.overflow = 'hidden';
  updateOverlayCursorMode();
  syncSubPanelTheme('op');
  setTimeout(() => {
    op.querySelectorAll('.sp-scroll-reveal').forEach((el,i) => {
      setTimeout(()=>el.classList.add('revealed'), i*60);
    });
  }, 300);
  if (!opts.skipRoute) ntxvSetRoute('/app-optimize');
}
function closeOptimizeSubpage(opts){
  opts = opts || {};
  const op = document.getElementById('optimizePanel');
  if(op){ op.classList.remove('sp-open','op-open'); document.body.style.overflow = ''; }
  updateOverlayCursorMode();
  if (!opts.skipRoute) ntxvSetRoute('/');
}

/* -- DICH VU PANEL -- */
let dvCurrentPlatform = 'facebook';
let dvCurrentCategory = 'T\u0103ng Like B\u00e0i Vi\u1ebft';
let dvCurrentService = null;

function openDichVuPanel(opts){
  ntxvOpenStandalonePage(NTXV_STANDALONE_PAGES.boost);
}
function closeDichVuPanel(opts){
  opts = opts || {};
  const dv = document.getElementById('dichVuPanel');
  if(dv){ dv.classList.remove('sp-open'); document.body.style.overflow = ''; }
  updateOverlayCursorMode();
  if (!opts.skipRoute) ntxvSetRoute('/');
}

function switchDvTab(tab){
  document.querySelectorAll('.dv-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.dv-pane').forEach(p=>p.classList.remove('active'));
  if(tab==='mxh'){
    document.getElementById('dvTab1').classList.add('active');
    document.getElementById('dvPane-mxh').classList.add('active');
  } else {
    document.getElementById('dvTab2').classList.add('active');
    document.getElementById('dvPane-cheat').classList.add('active');
  }
}

function dvSelectPlatform(btn){
  document.querySelectorAll('.dv-platform-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  dvCurrentPlatform = btn.dataset.platform;
  // reset to first category
  const cats = BOOST_DATA[dvCurrentPlatform]?.categories || [];
  dvCurrentCategory = cats[0] || '';
  dvCurrentService = null;
  dvRenderCategories();
  dvRenderServices();
  dvUpdateTotal();
}

function dvRenderCategories(){
  const cats = BOOST_DATA[dvCurrentPlatform]?.categories || [];
  const dd = document.getElementById('dvCategoryDropdown');
  const txt = document.getElementById('dvCategoryText');
  if(!dd||!txt) return;
  const isEN = localStorage.getItem('lang') === 'en';
  const catMap = {
    'T\u0103ng Like B\u00e0i Vi\u1ebft':'Post Likes','T\u0103ng C\u1ea3m X\u00fac H\u1ed7n H\u1ee3p':'Mixed Reactions',
    'T\u0103ng Like + CX + B\u00ecnh Lu\u1eadn':'Likes + Reactions + Comments','T\u0103ng B\u00ecnh Lu\u1eadn VN':'VN Comments',
    'T\u0103ng L\u1eddi M\u1eddi K\u1ebft B\u1ea1n':'Friend Requests','T\u0103ng Theo D\u00f5i':'Followers',
    'T\u0103ng Like Fanpage':'Page Likes','T\u0103ng Th\u00e0nh Vi\u00ean Nh\u00f3m':'Group Members',
    'T\u0103ng View Story':'Story Views','T\u0103ng M\u1eaft Livestream':'Livestream Views',
    '\u0110\u00e1nh Gi\u00e1 Page 5 Sao':'5-Star Page Rating',
    'Tang Follow':'Followers','Tang Tim (Like)':'Hearts (Likes)',
    'T\u0103ng View Gi\u00e1 R\u1ebb':'Cheap Views','T\u0103ng View Xu H\u01b0\u1edbng':'Trending Views',
    'T\u0103ng Chia S\u1ebb':'Shares','T\u0103ng B\u00ecnh Lu\u1eadn':'Comments',
    'Tang Followers':'Followers','Tang Like':'Likes','Tang View':'Views',
    'Tang Watch 4000h':'Watch 4000h','Tang Subscribers':'Subscribers',
    'Tang Member':'Members','Tang View Post':'Post Views','Tang Reaction':'Reactions',
    'T\u0103ng L\u01b0\u1ee3t Nghe':'Plays','Tang Save':'Saves','Tang Likes':'Likes',
  };
  const displayCat = isEN ? (catMap[dvCurrentCategory]||dvCurrentCategory) : dvCurrentCategory;
  txt.textContent = displayCat;
  dd.innerHTML = cats.map(c=>{
    const dc = isEN ? (catMap[c]||c) : c;
    const active = c===dvCurrentCategory;
    return `<div onclick="dvPickCategory('${c.replace(/'/g,"\\'")}',this)" style="padding:11px 16px;cursor:pointer;font-size:13px;font-weight:600;color:rgba(255,255,255,0.8);transition:background 0.15s;${active?'background:rgba(99,102,241,0.15);color:white;':''}" onmouseover="this.style.background='rgba(99,102,241,0.12)'" onmouseout="this.style.background='${active?'rgba(99,102,241,0.15)':'transparent'}'">
      ${dc}
    </div>`;
  }).join('');
}

function dvPickCategory(cat, el){
  dvCurrentCategory = cat;
  dvCurrentService = null;
  document.getElementById('dvCategoryText').textContent = cat;
  toggleDvCategoryDrop(true); // close
  dvRenderServices();
  dvUpdateTotal();
}

function toggleDvCategoryDrop(forceClose){
  const dd = document.getElementById('dvCategoryDropdown');
  const ch = document.getElementById('dvCatChevron');
  if(!dd) return;
  const isOpen = dd.style.opacity === '1';
  if(forceClose || isOpen){
    dd.style.maxHeight = '0'; dd.style.opacity = '0'; dd.style.pointerEvents = 'none';
    if(ch) ch.style.transform = 'rotate(0deg)';
  } else {
    dd.style.maxHeight = '280px'; dd.style.opacity = '1'; dd.style.pointerEvents = 'all';
    if(ch) ch.style.transform = 'rotate(180deg)';
    dvRenderCategories();
  }
}

function dvRenderServices(){
  const services = BOOST_DATA[dvCurrentPlatform]?.services[dvCurrentCategory] || [];
  const list = document.getElementById('dvServiceList');
  if(!list) return;
  dvCurrentService = null;
    const icons = {
      facebook: NTXV_UI_ICONS.socialFacebook,
      tiktok: NTXV_UI_ICONS.socialTiktok,
      youtube: NTXV_UI_ICONS.socialYoutube,
      telegram: NTXV_UI_ICONS.socialTelegram,
      spotify: NTXV_UI_ICONS.socialSpotify,
      shopee: NTXV_UI_ICONS.socialShopee,
      instagram: NTXV_UI_ICONS.socialInstagram
    };
  const icon = icons[dvCurrentPlatform] || NTXV_UI_ICONS.searchTool;
  const isEN = localStorage.getItem('lang') === 'en';
  const warrantyTxt  = isEN ? 'Warranty' : 'B\u1ea3o H\u00e0nh';
  const noWarrTxt    = isEN ? 'No Warranty' : 'Kh\u00f4ng B\u1ea3o H\u00e0nh';
  list.innerHTML = services.map((s,i)=>{
    const displayPrice = formatPrice(s.price, isEN);
    return `
    <div class="boost-service-item" data-idx="${i}" onclick="dvSelectService(this,${i})" style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);cursor:pointer;margin-bottom:8px;transition:all 0.25s;">
      <div style="font-size:18px;flex-shrink:0;">${icon}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:700;color:white;margin-bottom:3px;">${s.name}</div>
        <div>
          ${s.warranty
            ? `<span class="boost-badge boost-badge-warranty">${warrantyTxt}</span>`
            : `<span class="boost-badge boost-badge-nowarranty">${noWarrTxt}</span>`}
        </div>
      </div>
      <div style="font-family:Space Grotesk,sans-serif;font-size:14px;font-weight:800;color:#a78bfa;white-space:nowrap;">${displayPrice}</div>
    </div>`;
  }).join('');
}

/* -- PRICE CONVERSION HELPER -- */
// 1 USD ï¿½ 25.400 VND (rate tham kh?o)
const USD_RATE = 25400;
function formatPrice(priceStr, isEN){
  if(!priceStr || priceStr === 'Li\u00ean h\u1ec7' || priceStr === 'Contact') return isEN ? 'Contact' : 'Li\u00ean h\u1ec7';
  const raw = parseInt(priceStr.replace(/\./g,'').replace(/[^0-9]/g,'')) || 0;
  if(!raw) return priceStr;
  if(isEN){
    const usd = (raw / USD_RATE);
    return '$' + (usd < 1 ? usd.toFixed(2) : usd.toFixed(2));
  }
  return raw.toLocaleString('vi-VN') + 'd';
}

function dvSelectService(el, idx){
  document.querySelectorAll('#dvServiceList .boost-service-item').forEach(e=>{
    e.style.borderColor='rgba(255,255,255,0.08)';
    e.style.background='rgba(255,255,255,0.03)';
  });
  el.style.borderColor='rgba(99,102,241,0.5)';
  el.style.background='rgba(99,102,241,0.08)';
  const services = BOOST_DATA[dvCurrentPlatform]?.services[dvCurrentCategory] || [];
  dvCurrentService = services[idx];
  dvUpdateTotal();
}

function dvUpdateTotal(){
  const qty = parseInt(document.getElementById('dvQuantity')?.value) || 1;
  const totalEl = document.getElementById('dvTotalPrice');
  if(!totalEl) return;
  const isEN = localStorage.getItem('lang') === 'en';
  if(!dvCurrentService || dvCurrentService.price === 'Li\u00ean h\u1ec7' || dvCurrentService.price === 'Contact'){
    totalEl.textContent = isEN ? 'Contact' : 'Li\u00ean h\u1ec7';
    return;
  }
  const rawPrice = parseInt(dvCurrentService.price.replace(/\./g,'').replace(/[^0-9]/g,'')) || 0;
  const total = rawPrice * qty;
  if(isEN){
    totalEl.textContent = '$' + (total / USD_RATE).toFixed(2);
  } else {
    totalEl.textContent = total.toLocaleString('vi-VN') + 'd';
  }
}

function dvBuyNow(){
  const isEN = localStorage.getItem('lang') === 'en';
  if(!dvCurrentService){
    alert(isEN ? 'Please select a service!' : 'Vui l\u00f2ng ch\u1ecdn d\u1ecbch v\u1ee5!');
    return;
  }
  const qty = parseInt(document.getElementById('dvQuantity')?.value) || 1;
  const totalEl = document.getElementById('dvTotalPrice');
  const note = document.querySelector('#payNowPopup .pnNote');
  if(note){
    if(isEN){
      note.innerHTML = `• Service: <strong>${dvCurrentService.name}</strong><br>Quantity: <strong>${qty*1000} units</strong><br>Total: <strong>${totalEl?.textContent}</strong><br>After payment, screenshot and send to Zalo: <strong>0984315043</strong>`;
    } else {
      note.innerHTML = `• Dịch vụ: <strong>${dvCurrentService.name}</strong><br>Số lượng: <strong>${qty*1000} đơn vị</strong><br>Tổng: <strong>${totalEl?.textContent}</strong><br>Sau khi chuyển khoản, chụp bill gửi về Zalo: <strong>0984315043</strong>`;
    }
  }
  document.getElementById('payNowPopup').classList.add('show');
}

/* THEME SYNC CHO CAC SUB-PANELS */
function syncSubPanelTheme(prefix){
  const isLight = document.body.classList.contains('light-mode');
  const isWukong = document.body.classList.contains('wukong-mode');
  const icon = isWukong
    ? window.NTXV_THEME_ICONS.wukong
    : (isLight ? window.NTXV_THEME_ICONS.light : window.NTXV_THEME_ICONS.dark);
  const btn = document.getElementById(prefix + 'ThemeToggle');
  if(btn) btn.innerHTML = icon;
}

function syncAllPanelThemes(){
  ['op', 'dv'].forEach(p => syncSubPanelTheme(p));
  syncSpTheme();
}

const _origSelectTheme = window.selectTheme;
window.selectTheme = function(t){
  if(_origSelectTheme) _origSelectTheme(t);
  syncAllPanelThemes();
  syncFireflyRow();
  if(t !== 'wukong' && window._wukongForestToggle) window._wukongForestToggle(false);
  if(t === 'wukong' && window._wukongForestToggle){
    const saved = localStorage.getItem('ntxv_firefly');
    window._wukongForestToggle(saved !== '0');
  }
};


// Escape key closes all panels
document.addEventListener('keydown', function(e){
  if(e.key==='Escape'){
    closeOptimizeSubpage();
    closeDichVuPanel();
    closeBlogSubpage();
    closeProjectDetail();
  }
});

/* -- SAVE THEME POPUP ï¿½ shown AFTER theme change -- */
(function(){
  let _savePopupShown = false;

  window.showSaveThemePopup = function(themeName){
    if(_savePopupShown) return;
    _savePopupShown = true;
    const isEN = localStorage.getItem('lang') === 'en';

    const overlay = document.createElement('div');
    overlay.id = 'saveThemeOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px;';

    overlay.innerHTML = `
      <div style="background:#12122a;border:1px solid rgba(99,102,241,0.35);border-radius:24px;padding:36px 32px;max-width:380px;width:100%;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.6);animation:scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards;">
        <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#a855f7);display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 16px;box-shadow:0 8px 24px rgba(99,102,241,0.4);">${NTXV_UI_ICONS.searchProject}</div>
        <h3 style="font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:800;color:white;margin:0 0 10px;">${isEN ? 'Save this theme?' : 'L\u01b0u giao di\u1ec7n n\u00e0y?'}</h3>
        <p style="color:rgba(255,255,255,0.55);font-size:14px;line-height:1.6;margin:0 0 8px;">${isEN ? 'Current theme:' : 'Giao di\u1ec7n hi\u1ec7n t\u1ea1i:'} <strong style="color:#a78bfa;">${themeName}</strong></p>
        <p style="color:rgba(255,255,255,0.4);font-size:13px;margin:0 0 28px;">${isEN ? 'Save so it loads automatically next time?' : 'L\u01b0u \u0111\u1ec3 l\u1ea7n sau v\u00e0o l\u1ea1i t\u1ef1 \u0111\u1ed9ng d\u00f9ng giao di\u1ec7n n\u00e0y?'}</p>
        <div style="display:flex;gap:12px;justify-content:center;">
          <button id="saveThemeNo" style="flex:1;padding:11px 16px;border-radius:12px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:white;font-size:14px;font-weight:600;cursor:pointer;transition:all 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.14)'" onmouseout="this.style.background='rgba(255,255,255,0.08)'">${isEN ? 'No' : 'Kh\u00f4ng'}</button>
          <button id="saveThemeYes" style="flex:1;padding:11px 16px;border-radius:12px;background:linear-gradient(135deg,#6366f1,#a855f7);border:none;color:white;font-size:14px;font-weight:700;cursor:pointer;transition:all 0.2s;box-shadow:0 4px 16px rgba(99,102,241,0.4);" onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='none'">${isEN ? 'Save' : 'L\u01b0u l\u1ea1i'}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById('saveThemeYes').onclick = function(){
      const curTheme = window._getCurTheme ? window._getCurTheme() : (localStorage.getItem('themeMode') || 'dark');
      localStorage.setItem('themeMode', curTheme);
      localStorage.setItem('themeSaved', '1');
      overlay.remove();
      _savePopupShown = false;
      if(isEN) showToast('Theme saved!', 'success');
      else showToast('\u0110\u00e3 l\u01b0u giao di\u1ec7n!', 'success');
    };
    document.getElementById('saveThemeNo').onclick = function(){
      localStorage.removeItem('themeSaved');
      localStorage.removeItem('themeMode');
      overlay.remove();
      _savePopupShown = false;
    };
    overlay.addEventListener('click', function(e){
      if(e.target === overlay){ overlay.remove(); _savePopupShown = false; }
    });
  };
})();

// Close dv category dropdown on outside click
document.addEventListener('click', function(e){
  if(spThemeBtn) spThemeBtn.innerHTML = isWukong ? window.NTXV_THEME_ICONS.wukong : (isLight ? window.NTXV_THEME_ICONS.light : window.NTXV_THEME_ICONS.dark);
});

// Close dv category dropdown on outside click
document.addEventListener('click', function(e){
  if(!e.target.closest('#dvCategoryWrap')) toggleDvCategoryDrop(true);
});

function syncSpTheme(){
  const isLight = document.body.classList.contains('light-mode');
  const isWukong = document.body.classList.contains('wukong-mode');
  const spThemeBtn = document.getElementById('spThemeToggle');
  if(spThemeBtn) spThemeBtn.innerHTML = isWukong ? window.NTXV_THEME_ICONS.wukong : (isLight ? window.NTXV_THEME_ICONS.light : window.NTXV_THEME_ICONS.dark);
}
// SP lang toggle mirrors main
const spLangBtn = document.getElementById('spLangToggle');
const spLangLabel = document.getElementById('spLangLabel');
if(spLangBtn){
  spLangBtn.addEventListener('click', () => {
    document.getElementById('langToggle').click();
    // Sync label
    setTimeout(() => {
      const isEN = localStorage.getItem('lang') === 'en';
      if(spLangLabel) spLangLabel.textContent = isEN ? 'EN' : 'VI';
      applySpLang(isEN);
    }, 50);
  });
  // Init
  const isEN = localStorage.getItem('lang') === 'en';
  if(spLangLabel) spLangLabel.textContent = isEN ? 'EN' : 'VI';
  applySpLang(isEN);
}

// Subpage i18n
function applySpLang(en){
  const sp = {
    spBadge: { vi: '\u2728 MI\u1ec4N PH\u00cd 100%', en: '\u2728 100% FREE' },
    spHeroTitle: { vi: 'Kho Ph\u1ea7n M\u1ec1m Mi\u1ec5n Ph\u00ed', en: 'Free Software Library' },
    spHeroSub: { vi: 'T\u1ea3i v\u1ec1 v\u00e0 s\u1eed d\u1ee5ng ho\u00e0n to\u00e0n mi\u1ec5n ph\u00ed \u2022 kh\u00f4ng c\u1ea7n t\u00e0i kho\u1ea3n, kh\u00f4ng \u1ea9n ph\u00ed', en: 'Download and use completely free \u2022 no account needed, no hidden fees' },
    spDesignTitle: { vi: 'Adobe & Creative Suite', en: 'Adobe & Creative Suite' },
    sp3DTitle: { vi: '3D, CAD & Ti\u1ec7n \u00cdch', en: '3D, CAD & Utilities' },
    spNote: { vi: 'T\u1ea5t c\u1ea3 link t\u1ea3i \u0111\u01b0\u1ee3c d\u1eabn \u0111\u1ebfn Google Drive c\u1ee7a NTXV. N\u1ebfu link h\u1ecfng, h\u00e3y li\u00ean h\u1ec7 Zalo <strong style=\"color:#a78bfa;\">0984315043</strong> \u0111\u1ec3 \u0111\u01b0\u1ee3c c\u1eadp nh\u1eadt link m\u1edbi nh\u1ea5t. Thay <code style=\"background:rgba(255,255,255,0.08);padding:2px 6px;border-radius:4px;font-size:11px;\">YOUR_GOOGLE_DRIVE_LINK</code> b\u1eb1ng link th\u1eadt c\u1ee7a b\u1ea1n.', en: 'All download links point to NTXV\'s Google Drive. If any link breaks, contact Zalo <strong style=\"color:#a78bfa;\">0984315043</strong> for the latest links. Replace <code style=\"background:rgba(255,255,255,0.08);padding:2px 6px;border-radius:4px;font-size:11px;\">YOUR_GOOGLE_DRIVE_LINK</code> with your real link.' },
    spPayBtn: { vi: 'Thanh to\u00e1n', en: 'Pay Now' },
    'spDesc-ps':   { vi: 'Ch\u1ec9nh s\u1eeda \u1ea3nh chuy\u00ean nghi\u1ec7p, compositing, retouching v\u00e0 thi\u1ebft k\u1ebf \u0111\u1ed3 h\u1ecda raster cao c\u1ea5p', en: 'Professional photo editing, compositing, retouching and high-end raster graphic design' },
    'spDesc-ai':   { vi: 'Thi\u1ebft k\u1ebf \u0111\u1ed3 h\u1ecda vector kh\u00f4ng gi\u1edbi h\u1ea1n \u0111\u1ed9 ph\u00e2n gi\u1ea3i \u2022 logo, icon, poster, typography', en: 'Infinite-resolution vector graphics \u2022 logos, icons, posters, typography' },
    'spDesc-ae':   { vi: 'Hi\u1ec7u \u1ee9ng chuy\u1ec3n \u0111\u1ed9ng, animation, visual effects v\u00e0 compositing cho video chuy\u00ean nghi\u1ec7p', en: 'Motion graphics, animation, visual effects and compositing for professional video' },
    'spDesc-pr':   { vi: 'D\u1ef1ng phim chuy\u00ean nghi\u1ec7p, ch\u1ec9nh m\u00e0u LUT, multicam v\u00e0 xu\u1ea5t video ch\u1ea5t l\u01b0\u1ee3ng 4K/8K', en: 'Professional video editing, LUT color grading, multicam and 4K/8K export' },
    'spDesc-id':   { vi: 'Thi\u1ebft k\u1ebf \u1ea5n ph\u1ea9m, t\u1ea1p ch\u00ed, s\u00e1ch, brochure v\u00e0 t\u00e0i li\u1ec7u \u0111a trang chuy\u00ean nghi\u1ec7p', en: 'Layout design for magazines, books, brochures and professional multi-page documents' },
    'spDesc-acro': { vi: 'T\u1ea1o, ch\u1ec9nh s\u1eeda, k\u00fd v\u00e0 b\u1ea3o m\u1eadt t\u00e0i li\u1ec7u PDF chuy\u00ean nghi\u1ec7p \u2022 ti\u00eau chu\u1ea9n ng\u00e0nh', en: 'Create, edit, sign and secure professional PDF documents \u2022 the industry standard' },
    'spDesc-ch':   { vi: 'Ho\u1ea1t h\u00ecnh nh\u00e2n v\u1eadt 2D theo th\u1eddi gian th\u1ef1c d\u00f9ng webcam \u2022 livestream, phim ho\u1ea1t h\u00ecnh', en: 'Real-time 2D character animation using webcam \u2022 for livestreams and animated films' },
    'spDesc-cc':   { vi: 'Ch\u1ec9nh s\u1eeda video nhanh v\u1edbi AI \u2022 auto captions, effects, transitions xu h\u01b0\u1edbng TikTok/Reels', en: 'Fast AI-powered video editing \u2022 auto captions, effects, trending TikTok/Reels transitions' },
    'spDesc-su':   { vi: 'M\u00f4 h\u00ecnh 3D ki\u1ebfn tr\u00fac v\u00e0 n\u1ed9i th\u1ea5t tr\u1ef1c quan \u2022 d\u1ec5 h\u1ecdc, m\u1ea1nh m\u1ebd cho designer v\u00e0 architect', en: 'Intuitive 3D modeling for architecture and interiors \u2022 easy to learn, powerful for designers' },
    'spDesc-maya': { vi: '3D modeling, rigging, animation v\u00e0 VFX c\u1ea5p \u0111\u1ed9 Hollywood \u2022 chu\u1ea9n ng\u00e0nh \u0111i\u1ec7n \u1ea3nh & game', en: '3D modeling, rigging, animation and Hollywood-grade VFX \u2022 the film & game industry standard' },
    'spDesc-cad':  { vi: 'Thi\u1ebft k\u1ebf k\u1ef9 thu\u1eadt 2D/3D ch\u00ednh x\u00e1c \u2022 ki\u1ebfn tr\u00fac, c\u01a1 kh\u00ed, \u0111i\u1ec7n, x\u00e2y d\u1ef1ng v\u00e0 quy ho\u1ea1ch', en: 'Precise 2D/3D technical design \u2022 architecture, mechanical, electrical, construction and planning' },
    'spDesc-opt':  { vi: 'T\u1ed1i \u01b0u h\u00f3a PC do NTXV ph\u00e1t tri\u1ec3n \u2022 t\u1eaft ti\u1ebfn tr\u00ecnh th\u1eeba, High Performance mode, gi\u1ea3m \u0111\u1ed9 tr\u1ec5 t\u1ed1i \u0111a', en: 'PC optimizer developed by NTXV \u2022 kill background processes, High Performance mode, max latency reduction' },
  };
  const dlBtns = ['ps','ai','ae','pr','id','acro','ch','cc','su','maya','cad','opt'];
  dlBtns.forEach(k => {
    const el = document.getElementById('spDlBtn-'+k);
    if(el) el.textContent = en ? 'Download' : 'T\u1ea3i xu\u1ed1ng';
  });
  Object.entries(sp).forEach(([id, obj]) => {
    const el = document.getElementById(id);
    if(!el) return;
    const val = en ? obj.en : obj.vi;
    if(val && val.includes('<')) el.innerHTML = val;
    else if(val) el.textContent = val;
  });
}

/* -- SUBPAGE FALLING PARTICLES -- */
(function(){
  if(_isMobile){
    window._spParticlesStart = function(){};
    window._spParticlesStop  = function(){};
    return;
  }
  function initSpParticles(){
    const canvas = document.getElementById('spFallingCanvas');
    if(!canvas || _lowPerfDevice || !_enableDecorativeFx) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [], MAX = 18, animId, last = 0;
    function resize(){
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    const palette = ['rgba(99,102,241,','rgba(168,85,247,','rgba(236,72,153,','rgba(56,189,248,','rgba(110,231,183,','rgba(250,204,21,'];
    function Particle(){ this.reset(true); }
    Particle.prototype.reset = function(init){
      this.x = Math.random()*W;
      this.y = init ? Math.random()*H : -20;
      this.r = Math.random()*3+0.8;
      this.vy = Math.random()*1.2+0.4;
      this.vx = (Math.random()-0.5)*0.5;
      this.opacity = Math.random()*0.7+0.2;
      this.tw = Math.random()*Math.PI*2;
      this.spd = Math.random()*0.025+0.008;
      this.color = palette[Math.floor(Math.random()*palette.length)];
      this.type = Math.random() > 0.55 ? 1 : 0; // 0=circle, 1=diamond
      this.rot = Math.random()*Math.PI*2;
      this.rotSpd = (Math.random()-0.5)*0.03;
    };
    Particle.prototype.draw = function(){
      ctx.save();
      this.tw += this.spd;
      this.rot += this.rotSpd;
      const op = this.opacity*(0.5+0.5*Math.sin(this.tw));
      ctx.globalAlpha = Math.max(0.05, op);
      ctx.fillStyle = this.color+op+')';
      ctx.shadowColor = this.color+'0.8)';
      ctx.shadowBlur = this.r*5;
      ctx.translate(this.x, this.y);
      if(this.type===0){
        ctx.beginPath();
        ctx.arc(0,0,this.r,0,Math.PI*2);
        ctx.fill();
      } else {
        ctx.rotate(this.rot);
        const s = this.r*1.8;
        ctx.beginPath();
        ctx.moveTo(0,-s); ctx.lineTo(s,0); ctx.lineTo(0,s); ctx.lineTo(-s,0);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    };
    Particle.prototype.update = function(){
      this.x += this.vx; this.y += this.vy;
      if(this.y > H+20) this.reset(false);
      if(this.x < -20) this.x = W+20;
      if(this.x > W+20) this.x = -20;
    };
    for(let i=0;i<MAX;i++) particles.push(new Particle());
    function loop(now){
      if(!_pageFxActive()) {
        animId = requestAnimationFrame(loop);
        return;
      }
      if(now - last < 45){
        animId = requestAnimationFrame(loop);
        return;
      }
      last = now;
      ctx.clearRect(0,0,W,H);
      particles.forEach(p=>{p.update();p.draw();});
      animId = requestAnimationFrame(loop);
    }
    // Start/stop with subpage
    window._spParticlesStart = function(){ if(!animId) loop(); };
    window._spParticlesStop = function(){ if(animId){ cancelAnimationFrame(animId); animId=null; } };
    // Don't run until subpage opens
  }
  initSpParticles();
})();

// Sync sp lang when main lang changes
const origLangBtn = document.getElementById('langToggle');
if(origLangBtn){
  origLangBtn.addEventListener('click', () => {
    setTimeout(() => {
      const isEN = localStorage.getItem('lang') === 'en';
      if(spLangLabel) spLangLabel.textContent = isEN ? 'EN' : 'VI';
      applySpLang(isEN);
    }, 60);
  });
}

/* spFpsCounter removed */


/* overflow reset handled by handleSplashClick */

/* -- NEW FEATURES JS -- */

/* -- AURORA BACKGROUND -- */
if(!_isMobile && _enableDecorativeFx) {
(function(){
  const canvas = document.createElement('canvas');
  canvas.id = 'auroraCanvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let W, H;
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();

  const auroras = [
    { x: 0.2, y: 0.3, r: 0.5, g: 0.3, b: 1.0, speed: 0.0007, phase: 0 },
    { x: 0.7, y: 0.6, r: 0.8, g: 0.2, b: 0.9, speed: 0.0011, phase: 1.5 }
  ];

  let t = 0, last = 0;
  function loop(now){
    requestAnimationFrame(loop);
    if(!_pageFxActive()) return;
    if(now - last < 50) return;
    last = now;
    ctx.clearRect(0, 0, W, H);
    t += 1;
    auroras.forEach(a => {
      const cx = (a.x + 0.12 * Math.sin(t * a.speed + a.phase)) * W;
      const cy = (a.y + 0.1 * Math.cos(t * a.speed * 1.3 + a.phase)) * H;
      const rx = W * (0.4 + 0.15 * Math.sin(t * a.speed * 0.7 + a.phase));
      const ry = H * (0.2 + 0.1 * Math.cos(t * a.speed * 0.9 + a.phase + 1));
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
      const alpha = 0.12 + 0.06 * Math.sin(t * a.speed * 2 + a.phase);
      grad.addColorStop(0, `rgba(${Math.round(a.r*200)},${Math.round(a.g*100)},${Math.round(a.b*255)},${alpha})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx * Math.max(rx,ry)/rx, cy * Math.max(rx,ry)/ry, Math.max(rx, ry), 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    });
  }
  requestAnimationFrame(loop);
})();
} // end !_isMobile guard for aurora

/* -- STARS BACKGROUND -- */
if(!_isMobile && _enableDecorativeFx) {
(function(){
  const canvas = document.createElement('canvas');
  canvas.id = 'starsCanvas';
  document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext('2d');
  let W, H, stars = [];
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();
  const STAR_COUNT = _lowPerfDevice ? 40 : 68;
  for(let i = 0; i < STAR_COUNT; i++){
    stars.push({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.2 + 0.3,
      a: Math.random(),
      speed: Math.random() * 0.006 + 0.002,
      phase: Math.random() * Math.PI * 2
    });
  }
  let t = 0, last = 0;
  function loop(now){
    requestAnimationFrame(loop);
    if(!_pageFxActive()) return;
    if(now - last < 40) return;
    last = now;
    ctx.clearRect(0,0,W,H);
    t += 1;
    stars.forEach(s => {
      const a = s.a * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
    });
  }
  requestAnimationFrame(loop);
})();
} // end !_isMobile guard for stars

/* -- CURSOR TRAIL (theme-aware) -- */
if(!_isMobile && _enableDecorativeFx) {
(function(){
  if(!_enableDecorativeFx) return;
  const TRAIL = 5;
  const dots = [];
  function getTrailColors(){
    const isLight = document.body.classList.contains('light-mode');
    const isWukong = document.body.classList.contains('wukong-mode');
    if(isWukong) return ['#4ab860','#3a9050','#c8a828','#2a8040','#a8d040','#c89020','#e85820'];
    if(isLight)  return ['#1e1b4b','#3730a3','#4f46e5','#6d28d9','#7c3aed','#1e40af','#1e3a8a'];
    return ['#6366f1','#7c3aed','#a855f7','#c084fc','#e879f9','#ec4899','#f472b6'];
  }
  function updateDotColors(){
    const colors = getTrailColors();
    dots.forEach((d, i) => { d.el.style.background = colors[i % colors.length]; });
  }
  for(let i = 0; i < TRAIL; i++){
    const d = document.createElement('div');
    d.className = 'cursor-trail-dot';
    d.style.opacity = (1 - i / TRAIL) * 0.6;
    d.style.width = d.style.height = (6 - i * 0.3) + 'px';
    document.body.appendChild(d);
    dots.push({ el: d, x: 0, y: 0 });
  }
  updateDotColors();
  // Re-color when theme changes (observe class changes on body)
  const themeObs = new MutationObserver(updateDotColors);
  themeObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animate(){
    if(!_pageFxActive()){
      requestAnimationFrame(animate);
      return;
    }
    let px = mx, py = my;
    dots.forEach((d, i) => {
      const lag = 1 - i * 0.05;
      d.x += (px - d.x) * lag;
      d.y += (py - d.y) * lag;
      d.el.style.left = d.x + 'px';
      d.el.style.top = d.y + 'px';
      px = d.x; py = d.y;
    });
    requestAnimationFrame(animate);
  }
  animate();
})();
} // end !_isMobile guard for cursor trail

/* -- MORPHING BLOBS -- */
if(!_isMobile && _enableDecorativeFx) {
(function(){
  const b1 = document.createElement('div');
  b1.className = 'morphing-blob morphing-blob-1';
  const b2 = document.createElement('div');
  b2.className = 'morphing-blob morphing-blob-2';
  const b3 = document.createElement('div');
  b3.className = 'morphing-blob morphing-blob-3';
  document.body.insertBefore(b1, document.body.firstChild);
  document.body.insertBefore(b2, document.body.firstChild);
  document.body.insertBefore(b3, document.body.firstChild);
})();
} // end !_isMobile guard for morphing blobs

/* -- CLOCK WIDGET ï¿½ compact, click to expand icon -- */
(function(){
  const icons = ['\u23f0','\u23f0','\u23f0','\u23f0','\u2600','\u2600','\u2600','\u2600','\u2600','\u2600','\u2600','\u2600','\u263c','\u263c','\u2600','\u2600','\u2600','\u2600','\u263d','\u263d','\u263d','\u263d','\u263d','\u263d'];
  let expanded = false;
  let collapseTimer = null;

  function tick(){
    const vnTime = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' }));
    const h = String(vnTime.getHours()).padStart(2,'0');
    const m = String(vnTime.getMinutes()).padStart(2,'0');
    const s = String(vnTime.getSeconds()).padStart(2,'0');
    const iconEl = document.getElementById('clockIcon');
    const timeEl = document.getElementById('clockTime');
    if(iconEl) iconEl.textContent = icons[vnTime.getHours()];
    if(timeEl) timeEl.textContent = `${h}:${m}:${s}`;
  }

  tick();
  setInterval(tick, 1000);

  setTimeout(() => {
    const w = document.getElementById('clockWidget');
    if(!w) return;
    w.classList.add('show');

    w.addEventListener('click', () => {
      clearTimeout(collapseTimer);
      expanded = !expanded;
      w.classList.toggle('clock-expanded', expanded);
      if(expanded){
        // auto collapse after 4s
        collapseTimer = setTimeout(() => {
          expanded = false;
          w.classList.remove('clock-expanded');
        }, 4000);
      }
    });
  }, 1200);
})();

/* -- WEATHER WIDGET (simulated, top-right) -- */
(function(){
  const widget = document.getElementById('weatherWidget');
  if(!widget || _lowPerfDevice) {
    if(widget) widget.remove();
    return;
  }
  // Simulated HCM weather (realistic range 28-36ï¿½C)
  const temps = [32,33,34,33,32,31,30,31,32,34,35,36,35,34,33,32,31,30,31,32,33,34,33,32];
  const now = new Date();
  const hr = new Date(now.toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh'})).getHours();
  const temp = temps[hr];
  const conditions = [
    [0,6,'\u263d','clear'],
    [6,8,'\u2600','sunrise'],
    [8,11,'\u2600','sunny'],
    [11,14,'\u26c5','partly cloudy'],
    [14,17,'\u26c5','cloudy'],
    [17,19,'\u2600','evening'],
    [19,24,'\u263d','clear'],
  ];
  let icon='\u2600', desc='sunny';
  for(const [s,e,ic,dc] of conditions){
    if(hr>=s && hr<e){ icon=ic; desc=dc; break; }
  }
  document.getElementById('weatherIcon').textContent = icon;
  document.getElementById('weatherTemp').textContent = temp+'ï¿½C';
  widget.title = `TP.HCM ï¿½ ${temp}ï¿½C, ${desc}`;
  setTimeout(() => widget.classList.add('show'), 1600);
})();

/* -- MUSIC MOOD WAVEFORM -- */
(function(){
  const widget = document.getElementById('moodWidget');
  if(!widget || _lowPerfDevice) {
    if(widget) widget.remove();
    return;
  }
  const canvas = document.getElementById('moodCanvas');
  const ctx = canvas.getContext('2d');
  const W = 60, H = 28;
  const colors = ['#6366f1','#a855f7','#ec4899'];
  let t = 0, playing = false, last = 0;
  const moods = ['\u266b ambient','\u266a chill','\u266c lofi','\u25b6 focus'];
  const moodLabel = document.getElementById('moodLabel');

  function drawWave(now){
    requestAnimationFrame(drawWave);
    if(!_pageFxActive()) return;
    if(now - last < 80) return;
    last = now;
    ctx.clearRect(0,0,W,H);
    const bars = 12;
    for(let i=0;i<bars;i++){
      const x = (i / bars) * W + (W/bars)*0.2;
      const phase = t * (playing ? 0.12 : 0.03) + i * 0.7;
      const h = playing
        ? 4 + Math.abs(Math.sin(phase)) * 18 + Math.abs(Math.sin(phase*1.7+1))*6
        : 3 + Math.abs(Math.sin(i*0.5+t*0.02)) * 4;
      const cy = H/2;
      const color = colors[i % colors.length];
      ctx.fillStyle = color;
      ctx.globalAlpha = playing ? 0.7 + 0.3*Math.sin(phase) : 0.3;
      const bw = W/bars * 0.5;
      const bh = Math.max(3, h);
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x, cy-bh/2, bw, bh, 2) : ctx.rect(x, cy-bh/2, bw, bh);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    t++;
  }
  requestAnimationFrame(drawWave);

  // Sync with music player
  const music = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');
  if(musicBtn){
    musicBtn.addEventListener('click', () => {
      setTimeout(() => {
        playing = music && !music.paused;
        if(moodLabel) moodLabel.textContent = playing ? moods[Math.floor(Math.random()*moods.length)] : '\u23f8 paused';
      }, 150);
    });
  }

  setTimeout(() => widget.classList.add('show'), 2000);
})();

/* -- MINI STATS PILL (animated counters) -- */
(function(){
  const pill = document.getElementById('miniStatsPill');
  if(!pill) return;
  setTimeout(() => pill.classList.add('show'), 2400);

  const nums = pill.querySelectorAll('.msp-num');
  let animated = false;
  const ob = new IntersectionObserver(entries => {
    if(entries[0].isIntersecting && !animated){
      animated = true;
      nums.forEach(el => {
        const target = parseInt(el.dataset.target);
        let cur = 0;
        const step = target / 60;
        const t = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.textContent = Math.round(cur) + (target >= 100 ? '+' : '');
          if(cur >= target) clearInterval(t);
        }, 25);
      });
    }
  }, { threshold: 0.1 });
  ob.observe(pill);
})();


/* -- NAV DOTS REMOVED -- */
(function(){
  const legacyNavDots = document.getElementById('navDots');
  if (legacyNavDots) legacyNavDots.remove();
})();

/* -- FLOATING ACTION MENU -- */
if(!_isMobile && _enableDecorativeFx) {
(function(){
  const menu = document.createElement('div');
  menu.id = 'floatActionMenu';
  const famIcons = {
    top: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></svg>',
    lang: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 010 18"/><path d="M12 3a15 15 0 000 18"/></svg>',
    theme: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>',
    search: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
  };
  const items = [
    { icon: famIcons.top, tip: 'L\u00ean \u0111\u1ea7u trang', action: () => ntxvSmoothScroll.enabled ? ntxvSmoothScroll.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { icon: famIcons.lang, tip: '\u0110\u1ed5i ng\u00f4n ng\u1eef', action: () => document.getElementById('langToggle').click() },
    { icon: famIcons.theme, tip: '\u0110\u1ed5i giao di\u1ec7n', action: () => document.getElementById('themeToggle').click() },
    { icon: famIcons.search, tip: 'T\u00ecm ki\u1ebfm', action: () => typeof toggleSearch==='function' && toggleSearch() },
  ];
  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'fam-btn';
    btn.setAttribute('data-tip', item.tip);
    btn.innerHTML = item.icon;
    btn.addEventListener('click', item.action);
    menu.appendChild(btn);
  });
  document.body.appendChild(menu);
  window.__ntxvUpdateFloatingMenu = (scrollY) => {
    menu.classList.toggle('show', scrollY > 600);
  };
  if (!ntxvSmoothScroll.enabled) {
    window.addEventListener('scroll', () => {
      window.__ntxvUpdateFloatingMenu(window.scrollY);
    }, { passive: true });
  } else {
    window.__ntxvUpdateFloatingMenu(ntxvSmoothScroll.getScrollY());
  }
})();
} // end !_isMobile guard for float menu


/* -- MUSIC VISUALIZER -- */
(function(){
  const mc = document.getElementById('musicControl');
  if(!mc) return;
  const viz = document.createElement('div');
  viz.id = 'musicVisualizer';
  const bars = 6;
  for(let i = 0; i < bars; i++){
    const b = document.createElement('div');
    b.className = 'viz-bar';
    const h = 6 + Math.random() * 12;
    const d = 0.3 + Math.random() * 0.4;
    b.style.setProperty('--h', h + 'px');
    b.style.setProperty('--d', d + 's');
    b.style.animationDelay = (i * 0.07) + 's';
    viz.appendChild(b);
  }
  mc.appendChild(viz);
  const btn = document.getElementById('musicBtn');
  if(btn){
    const origClick = btn.onclick;
    btn.addEventListener('click', () => {
      const music = document.getElementById('bgMusic');
      setTimeout(() => {
        viz.classList.toggle('playing', music && !music.paused);
      }, 100);
    });
  }
})();

/* -- CONFETTI CELEBRATION -- */
function launchConfetti(x, y, count = 30) {
  const colors = ['#6366f1','#a855f7','#ec4899','#f59e0b','#10b981','#06b6d4'];
  for(let i = 0; i < count; i++){
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shapes = ['circle', 'square'];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const size = 6 + Math.random() * 8;
    p.style.cssText = `
      left: ${x + (Math.random() - 0.5) * 150}px;
      top: ${y}px;
      width: ${size}px; height: ${size}px;
      background: ${color};
      border-radius: ${shape === 'circle' ? '50%' : '2px'};
      --dur: ${1.5 + Math.random()}s;
      --delay: ${Math.random() * 0.4}s;
      transform-origin: center;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 2500);
  }
}

/* -- SPOTLIGHT CARD EFFECT -- */
if(!_isMobile && _enableDecorativeFx) {
(function(){
  document.querySelectorAll('.project-card, .dl-card, .stat-card').forEach(card => {
    card.classList.add('spotlight-card');
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--sx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--sy', (e.clientY - rect.top) + 'px');
    });
  });
})();

/* -- 3D TILT EFFECT -- */
(function(){
  document.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('tilt-card');
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((e.clientY - cy) / rect.height) * 8;
      const ry = -((e.clientX - cx) / rect.width) * 8;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
})();
} // end !_isMobile guard for spotlight + 3D tilt

/* -- TYPING INDICATOR -- */
(function(){
  const ind = document.createElement('div');
  ind.id = 'typingIndicator';
  ind.innerHTML = `<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div><span>Đang nhập...</span>`;
  document.body.appendChild(ind);
  const form = document.getElementById('contactForm');
  if(!form) return;
  const inputs = form.querySelectorAll('input, textarea');
  let typingTimer;
  inputs.forEach(inp => {
    inp.addEventListener('input', () => {
      ind.classList.add('show');
      clearTimeout(typingTimer);
      typingTimer = setTimeout(() => ind.classList.remove('show'), 1500);
    });
    inp.addEventListener('blur', () => { clearTimeout(typingTimer); ind.classList.remove('show'); });
  });
})();




/* -- HOLO CARDS -- */
document.querySelectorAll('.stat-card, .dl-card').forEach(el => el.classList.add('holo-card'));

/* -- GRADIENT BORDER ON HOVER -- */
document.querySelectorAll('.project-card').forEach(el => el.classList.add('gradient-border-animated'));

/* -- GLITCH EFFECT ON NAME -- */
(function(){
  const nameEl = document.querySelector('.gradient-text');
  if(nameEl && !nameEl.classList.contains('gradient-text-skip')){
    // Only add to nav brand
    const navBrand = document.querySelector('nav a.gradient-text');
    if(navBrand){
      navBrand.classList.add('glitch-text');
      navBrand.setAttribute('data-text', navBrand.textContent);
    }
  }
})();

/* -- SETTINGS: click fx + sound toggles -- */
function applyClickFxSetting(on){
  _clickFxEnabled = on;
  localStorage.setItem('ntxv_clickfx', on ? '1' : '0');
}


/* -- SEARCH BUTTON FIX ï¿½ ensure button always fires -- */
(function(){
  const btn = document.getElementById('searchBtn');
  if(btn){
    btn.onclick = null; // clear any duplicates
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      if(typeof toggleSearch === 'function') toggleSearch();
    });
  }
})();

/* -- SEARCH -- */
const _searchIndex = [
  /* -- SECTIONS -- */
  { icon:NTXV_UI_ICONS.searchHome, title:'Trang chủ', desc:'Trang chính, hero section, phần giới thiệu bản thân', href:'#home', tags:'home hero chinh' },
  { icon:NTXV_UI_ICONS.searchAbout, title:'Giới thiệu', desc:'Về Nguyễn Trường Tú, thông tin cá nhân và kinh nghiệm làm việc', href:'#about', tags:'about ve toi thong tin ca nhan kinh nghiem' },
  { icon:NTXV_UI_ICONS.searchProject, title:'Dự án', desc:'Các dự án thiết kế và phát triển đã thực hiện', href:'#projects', tags:'projects du an thiet ke design' },
  { icon:NTXV_UI_ICONS.searchContact, title:'Liên hệ', desc:'Form liên hệ, gửi tin nhắn và đặt dịch vụ', href:'#contact', tags:'contact lien he dat hang gui tin nhan' },
  { icon:NTXV_UI_ICONS.searchLink, title:'Link Bio', desc:'Tổng hợp mạng xã hội: Facebook, Zalo, Discord, Instagram', href:'#linkbio', tags:'linkbio mang xa hoi social' },
  { icon:NTXV_UI_ICONS.searchSkill, title:'Kỹ năng', desc:'Photoshop, Illustrator, After Effects, Figma và lập trình', href:'#skills', tags:'skills ky nang cong nghe tech code lap trinh' },

  /* -- FREE TOOLS / PH?N M?M -- */
  { icon:NTXV_UI_ICONS.searchTool, title:'Kho Phần Mềm Miễn Phí', desc:'Tải phần mềm miễn phí: Adobe, Office, tools...', href:'javascript:void(0)', action:'openSubpage', tags:'free mien phi phan mem tai' },
  { icon:NTXV_UI_ICONS.searchAdobe, title:'Adobe Photoshop (Free)', desc:'Tải Adobe Photoshop miễn phí, chỉnh sửa ảnh chuyên nghiệp', href:'javascript:void(0)', action:'openSubpage', tags:'photoshop adobe anh chinh sua design mien phi free tai' },
  { icon:NTXV_UI_ICONS.searchAdobe, title:'Adobe Premiere Pro (Free)', desc:'Tải Premiere Pro miễn phí, dựng phim và video editing', href:'javascript:void(0)', action:'openSubpage', tags:'premiere pro video edit dung phim mien phi free adobe' },
  { icon:NTXV_UI_ICONS.searchAdobe, title:'Adobe After Effects (Free)', desc:'Tải After Effects miễn phí, motion graphics và VFX animation', href:'javascript:void(0)', action:'openSubpage', tags:'after effects motion graphics vfx animation mien phi free adobe' },
  { icon:NTXV_UI_ICONS.searchDesign, title:'Adobe Illustrator (Free)', desc:'Tải Illustrator miễn phí, thiết kế vector đồ họa', href:'javascript:void(0)', action:'openSubpage', tags:'illustrator vector do hoa mien phi free adobe' },
  { icon:NTXV_UI_ICONS.searchTool, title:'AutoCAD (Free)', desc:'Tải AutoCAD miễn phí, thiết kế kỹ thuật 2D/3D CAD', href:'javascript:void(0)', action:'openSubpage', tags:'autocad ky thuat 2d 3d cad mien phi free' },
  { icon:NTXV_UI_ICONS.searchGame, title:'Game Tools (Free)', desc:'Tools hỗ trợ game, phần mềm chơi game miễn phí', href:'javascript:void(0)', action:'openSubpage', tags:'game tools choi game mien phi free' },
  { icon:NTXV_UI_ICONS.searchDesign, title:'Figma (Free)', desc:'Tải Figma miễn phí, thiết kế UI/UX prototype', href:'javascript:void(0)', action:'openSubpage', tags:'figma ui ux prototype thiet ke mien phi free' },
  { icon:NTXV_UI_ICONS.searchTool, title:'PC Optimizer (Free)', desc:'Phần mềm tối ưu hóa máy tính, tăng tốc PC', href:'javascript:void(0)', action:'openSubpage', tags:'pc optimizer tang toc may tinh mien phi free' },

  /* -- D?CH V? -- */
  { icon:NTXV_UI_ICONS.searchDesign, title:'Dịch vụ thiết kế UI/UX', desc:'Thiết kế giao diện ứng dụng và website chuyên nghiệp', href:'#projects', tags:'thiet ke ui ux app website giao dien' },
  { icon:NTXV_UI_ICONS.searchDesign, title:'Dịch vụ chỉnh màu video', desc:'Color grading, chỉnh màu video và preset Lightroom', href:'#projects', tags:'chinh mau video color grading lightroom preset' },
  { icon:NTXV_UI_ICONS.searchBoost, title:'Dịch vụ tăng follow', desc:'Tăng followers, likes, comments cho TikTok, Facebook, Instagram', href:'/tang-tuong-tac/', tags:'tang follow follower like comment mang xa hoi tiktok facebook instagram' },
  { icon:NTXV_UI_ICONS.searchGame, title:'Cheat Free Fire', desc:'Dịch vụ hack cheat Free Fire và mod game', href:'/cheat-game/', tags:'cheat hack free fire game mod' },
  { icon:NTXV_UI_ICONS.searchDesign, title:'Thiết kế banner poster', desc:'Thiết kế banner, poster, thumbnail YouTube chuyên nghiệp', href:'#projects', tags:'banner poster thumbnail youtube thiet ke do hoa' },
  { icon:NTXV_UI_ICONS.searchCode, title:'Thiết kế website', desc:'Lập trình và thiết kế web HTML, CSS, JavaScript', href:'#projects', tags:'website web html css js javascript lap trinh thiet ke' },
  { icon:NTXV_UI_ICONS.searchPay, title:'Thanh toán', desc:'Thanh toán qua QR và chuyển khoản ngân hàng', href:'javascript:void(0)', action:'showPayNow', tags:'thanh toan qr chuyen khoan ngan hang pay' },

  /* -- LIï¿½N H? & M?NG Xï¿½ H?I -- */
  { icon:NTXV_UI_ICONS.socialFacebook, title:'Facebook', desc:'facebook.com/nttne08 • Trang cá nhân Facebook', href:'https://www.facebook.com/nttne08/', external:true, tags:'facebook fb mang xa hoi' },
  { icon:NTXV_UI_ICONS.searchLink, title:'Discord', desc:'discord.gg/RM9WzmzcuK • Server Discord NTXV', href:'https://discord.gg/RM9WzmzcuK', external:true, tags:'discord server chat' },
  { icon:NTXV_UI_ICONS.searchContact, title:'Zalo', desc:'0984315043 • Nhắn tin qua Zalo', href:'https://zalo.me/0984315043', external:true, tags:'zalo nhan tin sdt so dien thoai 0984315043' },
  { icon:NTXV_UI_ICONS.socialInstagram, title:'Instagram', desc:'@ngtruongtu • Ảnh và story Instagram', href:'https://www.instagram.com/ngtruongtu/', external:true, tags:'instagram ig anh story' },
  { icon:NTXV_UI_ICONS.searchCode, title:'GitHub', desc:'github.com/Nguyentudzvcl • Code và dự án mã nguồn', href:'https://github.com/Nguyentudzvcl', external:true, tags:'github code source ma nguon lap trinh' },
];

function toggleSearch(){
  const ov = document.getElementById('searchOverlay');
  const inp = document.getElementById('searchInput');
  ov.classList.toggle('search-open');
  if(ov.classList.contains('search-open')){
    setTimeout(()=>inp.focus(), 100);
    doSearch('');
  }
}
function closeSearch(){
  const ov = document.getElementById('searchOverlay');
  ov.classList.remove('search-open');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';
}
function doSearch(q){
  const res = document.getElementById('searchResults');
  const term = q.trim().toLowerCase();
  const filtered = term
    ? _searchIndex.filter(x =>
        x.title.toLowerCase().includes(term) ||
        x.desc.toLowerCase().includes(term) ||
        (x.tags && x.tags.toLowerCase().includes(term))
      )
    : _searchIndex;
  if(!filtered.length){
    res.innerHTML = '<div style="text-align:center;color:rgba(255,255,255,0.3);padding:20px;font-size:14px;">Không tìm thấy kết quả</div>';
    return;
  }
  res.innerHTML = filtered.map(x => {
    let clickHandler = '';
    if(x.action === 'openSubpage') clickHandler = `onclick="closeSearch();openSubpage()"`;
    else if(x.action === 'showPayNow') clickHandler = `onclick="closeSearch();document.getElementById('payNowPopup').classList.add('show')"`;
    else if(x.external) clickHandler = `onclick="closeSearch()" target="_blank"`;
    else clickHandler = `onclick="closeSearch()"`;
    const href = (x.action || x.external) ? (x.external ? x.href : 'javascript:void(0)') : x.href;
    return `<a class="search-result-item" href="${href}" ${clickHandler}>
      <span class="search-result-icon">${x.icon}</span>
      <div class="search-result-text">
        <div class="search-result-title">${x.title}</div>
        <div class="search-result-desc">${x.desc}</div>
      </div>
    </a>`;
  }).join('');
}
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') closeSearch();
  if((e.ctrlKey || e.metaKey) && e.key === 'k'){ e.preventDefault(); toggleSearch(); }
});

/* -- FAQ TOGGLE -- */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const allItems = document.querySelectorAll('.faq-item');
  allItems.forEach(i => { if(i !== item) i.classList.remove('open'); });
  item.classList.toggle('open');
}



/* -- RESTORE CLICK FX SETTING -- */
(function(){
  const cfx = document.getElementById("toggleClickFx");
  const savedClickFx = localStorage.getItem('ntxv_clickfx');
  if(savedClickFx === null) localStorage.setItem('ntxv_clickfx', '0');
  if(cfx) cfx.checked = localStorage.getItem('ntxv_clickfx') === '1';
})();

/* ---------- BLACK MYTH WUKONG ï¿½ CHINESE FOREST CANVAS ---------- */
if(!_isMobile) {
(function(){
  const canvas = document.createElement('canvas');
  canvas.id = 'wukongCanvas';
  document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext('2d');
  let W, H, animId = null;
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener('resize', () => { resize(); createBamboos(); }); resize();

  const bamboos = [];
  function createBamboos(){
    bamboos.length = 0;
    const count = Math.floor(W/110) + 6;
    for(let i=0; i<count; i++){
      bamboos.push({
        x: Math.random()*W, baseY: H+20,
        height: H*(0.35+Math.random()*0.55),
        width: 3+Math.random()*5,
        swayAmp: 8+Math.random()*18, swaySpeed: 0.0004+Math.random()*0.0006,
        swayPhase: Math.random()*Math.PI*2,
        alpha: 0.06+Math.random()*0.16,
        segCount: 5+Math.floor(Math.random()*6),
        layer: Math.random()
      });
    }
    bamboos.sort((a,b)=>a.layer-b.layer);
  }
  createBamboos();

  const fireflies = Array.from({length:_lowPerfDevice ? 10 : 16},()=>({
    x:Math.random(), y:Math.random(),
    r:1.2+Math.random()*2.2, vx:(Math.random()-.5)*0.0003, vy:(Math.random()-.5)*0.0003,
    phase:Math.random()*Math.PI*2, speed:0.012+Math.random()*0.02,
    hue:[130,45,20][Math.floor(Math.random()*3)]
  }));

  const mists = Array.from({length:_lowPerfDevice ? 5 : 8},()=>({
    x:Math.random(), y:0.42+Math.random()*0.45,
    w:0.28+Math.random()*0.32, phase:Math.random()*Math.PI*2,
    speed:0.0003+Math.random()*0.0003, alpha:0.016+Math.random()*0.024
  }));

  const leaves = Array.from({length:_lowPerfDevice ? 7 : 10},()=>({
    x:Math.random(), y:Math.random(),
    size:3+Math.random()*5, vx:(Math.random()-.5)*0.0003, vy:0.0002+Math.random()*0.0003,
    rot:Math.random()*Math.PI*2, rotV:(Math.random()-.5)*0.015,
    alpha:0.15+Math.random()*0.35, hue:100+Math.floor(Math.random()*60)
  }));

  function drawBamboo(b, t){
    const sway = Math.sin(t*b.swaySpeed+b.swayPhase)*b.swayAmp;
    const x0=b.x, y0=b.baseY, x1=b.x+sway*0.2, y1=b.baseY-b.height*0.5, x2=b.x+sway, y2=b.baseY-b.height;
    ctx.save(); ctx.globalAlpha=b.alpha;
    const grd=ctx.createLinearGradient(x0,y0,x2,y2);
    grd.addColorStop(0,'rgba(18,55,13,0.9)'); grd.addColorStop(0.5,'rgba(38,95,22,0.85)'); grd.addColorStop(1,'rgba(58,130,28,0.6)');
    ctx.strokeStyle=grd; ctx.lineWidth=b.width; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x0,y0); ctx.bezierCurveTo(x1,y1,x1,y1,x2,y2); ctx.stroke();
    ctx.strokeStyle='rgba(12,40,8,0.7)'; ctx.lineWidth=b.width+1;
    for(let s=0;s<b.segCount;s++){
      const fr=s/b.segCount;
      const nx=fr<0.5?x0+(x1-x0)*fr*2:x1+(x2-x1)*(fr*2-1);
      const ny=y0+(y2-y0)*fr;
      ctx.beginPath(); ctx.moveTo(nx-b.width*1.5,ny); ctx.lineTo(nx+b.width*1.5,ny); ctx.stroke();
      if(s>0){
        ctx.save(); ctx.translate(nx,ny); ctx.rotate((s%2===0?1:-1)*0.6+sway*0.02);
        ctx.globalAlpha=b.alpha*0.65;
        ctx.fillStyle=`rgba(30,100,18,0.8)`;
        ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(12+b.width*2,-6,22+b.width*3,0); ctx.quadraticCurveTo(12+b.width*2,6,0,0); ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  let t=0, last=0;
  function loop(now){
    if(!_pageFxActive()) {
      animId=requestAnimationFrame(loop);
      return;
    }
    if(now - last < 60){
      animId=requestAnimationFrame(loop);
      return;
    }
    last = now;
    ctx.clearRect(0,0,W,H); t++;
    // Mist
    mists.forEach(m=>{
      const mx=(m.x+Math.sin(t*m.speed+m.phase)*0.05)*W, my=m.y*H;
      const grd=ctx.createRadialGradient(mx,my,0,mx,my,m.w*W*0.5);
      grd.addColorStop(0,`rgba(130,190,110,${m.alpha})`); grd.addColorStop(1,'rgba(0,0,0,0)');
      ctx.save(); ctx.scale(1,0.35); ctx.fillStyle=grd;
      ctx.beginPath(); ctx.arc(mx,my/0.35,m.w*W*0.5,0,Math.PI*2); ctx.fill(); ctx.restore();
    });
    // Back bamboos
    bamboos.filter(b=>b.layer<0.5).forEach(b=>drawBamboo(b,t));
    // Mid mist
    ctx.save();
    const mm=ctx.createLinearGradient(0,H*0.55,0,H*0.75);
    mm.addColorStop(0,'rgba(55,110,45,0)'); mm.addColorStop(0.5,`rgba(55,110,45,${0.028+0.012*Math.sin(t*0.002)})`); mm.addColorStop(1,'rgba(25,70,18,0)');
    ctx.fillStyle=mm; ctx.fillRect(0,H*0.55,W,H*0.2); ctx.restore();
    // Front bamboos
    bamboos.filter(b=>b.layer>=0.5).forEach(b=>drawBamboo(b,t));
    // Ground shadow
    const gg=ctx.createLinearGradient(0,H*0.82,0,H);
    gg.addColorStop(0,'rgba(0,0,0,0)'); gg.addColorStop(1,'rgba(2,8,4,0.5)');
    ctx.fillStyle=gg; ctx.fillRect(0,H*0.82,W,H*0.18);
    // Fireflies
    fireflies.forEach(f=>{
      f.phase+=f.speed; f.x+=f.vx+Math.sin(f.phase*0.7)*0.0002; f.y+=f.vy+Math.cos(f.phase*0.5)*0.00015;
      if(f.x<0)f.x=1; if(f.x>1)f.x=0; if(f.y<0)f.y=1; if(f.y>1)f.y=0;
      const blink=0.4+0.6*Math.abs(Math.sin(f.phase));
      const glw=ctx.createRadialGradient(f.x*W,f.y*H,0,f.x*W,f.y*H,f.r*9);
      const c=f.hue===130?[120,255,80]:f.hue===45?[255,210,60]:[255,120,30];
      glw.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${0.85*blink})`);
      glw.addColorStop(0.35,`rgba(${c[0]},${c[1]},${c[2]},${0.25*blink})`);
      glw.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=glw; ctx.beginPath(); ctx.arc(f.x*W,f.y*H,f.r*9,0,Math.PI*2); ctx.fill();
      ctx.save(); ctx.globalAlpha=blink;
      ctx.fillStyle=f.hue===130?'#a0ff80':f.hue===45?'#ffd840':'#ff9040';
      ctx.beginPath(); ctx.arc(f.x*W,f.y*H,f.r,0,Math.PI*2); ctx.fill(); ctx.restore();
    });
    // Falling leaves
    leaves.forEach(lf=>{
      lf.x+=lf.vx+Math.sin(t*0.005+lf.alpha*10)*0.0001; lf.y+=lf.vy; lf.rot+=lf.rotV;
      if(lf.y>1.05)lf.y=-0.05;
      ctx.save(); ctx.globalAlpha=lf.alpha; ctx.translate(lf.x*W,lf.y*H); ctx.rotate(lf.rot);
      ctx.fillStyle=`hsla(${lf.hue},60%,30%,0.85)`;
      ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(lf.size,-lf.size*0.4,lf.size*2,0); ctx.quadraticCurveTo(lf.size,lf.size*0.4,0,0); ctx.fill();
      ctx.restore();
    });
    animId=requestAnimationFrame(loop);
  }

  let running=false;
  window._wukongForestToggle=function(on){
    if(on && !running){ running=true; loop(); }
    else if(!on && animId){ cancelAnimationFrame(animId); animId=null; running=false; ctx.clearRect(0,0,W,H); }
  };
  if(document.body.classList.contains('wukong-mode')) window._wukongForestToggle(true);
})();
} // end !_isMobile guard for wukong forest




/* -- SOCIAL BOOST ORDER PANEL -- */
(function(){

  // -- DATA --
  const PLATFORM_ICONS = {
    facebook: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#1877f2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    tiktok: `<svg width="16" height="16" viewBox="0 0 48 48" fill="none"><path d="M38.4 14.4c-3.2 0-5.6-2.4-5.6-5.6V6h-6.4v26.4c0 2.4-2 4.4-4.4 4.4s-4.4-2-4.4-4.4 2-4.4 4.4-4.4c.48 0 .96.08 1.4.2V22c-.48-.06-.96-.1-1.4-.1-5.8 0-10.4 4.6-10.4 10.4S16.2 42.8 22 42.8s10.4-4.6 10.4-10.4V23.2c2.24 1.52 4.88 2.4 7.6 2.4V20c-.56 0-1.12-.04-1.6-.12V14.4z" fill="#fe2c55"/></svg>`,
    instagram: `<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="ig2" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f09433"/><stop offset="50%" stop-color="#dc2743"/><stop offset="100%" stop-color="#bc1888"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig2)"/><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="white" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="white" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1" fill="white"/></svg>`,
    youtube: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#FF0000"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    telegram: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#229ED9"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.375l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.184z"/></svg>`,
    spotify: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#1DB954"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`,
    shopee: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#EE4D2D"><path d="M12 1a5 5 0 0 0-5 5H5a2 2 0 0 0-2 2l-1 12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2L21 8a2 2 0 0 0-2-2h-2a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3H9a3 3 0 0 1 3-3zm0 7a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>`
  };

  const BOOST_DATA = {
    facebook: {
      categories: [
        'T\u0103ng Like B\u00e0i Vi\u1ebft',
        'T\u0103ng C\u1ea3m X\u00fac H\u1ed7n H\u1ee3p',
        'T\u0103ng Like + CX + B\u00ecnh Lu\u1eadn',
        'T\u0103ng B\u00ecnh Lu\u1eadn VN',
        'T\u0103ng L\u1eddi M\u1eddi K\u1ebft B\u1ea1n',
        'T\u0103ng Theo D\u00f5i',
        'T\u0103ng Like Fanpage',
        'T\u0103ng Th\u00e0nh Vi\u00ean Nh\u00f3m',
        'T\u0103ng View Story',
        'T\u0103ng M\u1eaft Livestream',
        '\u0110\u00e1nh Gi\u00e1 Page 5 Sao'
      ],
      services: {
        'T\u0103ng Like B\u00e0i Vi\u1ebft': [
          { name: 'Like b\u00e0i vi\u1ebft BH 30 ng\u00e0y (1k like)', warranty: true, price: '29.000\u0111' },
          { name: 'Like via clone chat l\u01b0\u1ee3ng BH 30 ng\u00e0y t\u1ed1c \u0111\u1ed9 nhanh', warranty: true, price: '39.000\u0111' },
          { name: 'Like via clone Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '12.650\u0111' }
        ],
        'T\u0103ng C\u1ea3m X\u00fac H\u1ed7n H\u1ee3p': [
          { name: 'T\u0103ng c\u1ea3m x\u00fac h\u1ed7n h\u1ee3p Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '21.450\u0111' }
        ],
        'T\u0103ng Like + CX + B\u00ecnh Lu\u1eadn': [
          { name: 'T\u0103ng like + c\u1ea3m x\u00fac + b\u00ecnh lu\u1eadn h\u1ed7n h\u1ee3p KBH', warranty: false, price: '36.439\u0111' }
        ],
        'T\u0103ng B\u00ecnh Lu\u1eadn VN': [
          { name: 'B\u00ecnh lu\u1eadn via clone VN (c\u00f3 AVT) KBH - t\u1ed1c \u0111\u1ed9 24-48h', warranty: false, price: '87.639\u0111' },
          { name: 'B\u00ecnh lu\u1eadn via clone VN (c\u00f3 AVT) si\u00eau t\u1ed1c KBH - 12-24h', warranty: false, price: '99.142\u0111' }
        ],
        'T\u0103ng L\u1eddi M\u1eddi K\u1ebft B\u1ea1n': [
          { name: 'L\u1eddi m\u1eddi k\u1ebft b\u1ea1n Ngo\u1ea1i BH 1 th\u00e1ng (100-200/ng\u00e0y)', warranty: true, price: '385.000\u0111' },
          { name: 'L\u1eddi m\u1eddi k\u1ebft b\u1ea1n Vi\u1ec7t BH 1 th\u00e1ng (100-200/ng\u00e0y)', warranty: true, price: '950.000\u0111' }
        ],
        'T\u0103ng Theo D\u00f5i': [
          { name: 'Follow Facebook BH 30 ng\u00e0y', warranty: true, price: '14.894\u0111' },
          { name: 'Follow Facebook Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '9.059\u0111' },
          { name: 'Follow Facebook Ngo\u1ea1i Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '12.187\u0111' }
        ],
        'T\u0103ng Like Fanpage': [
          { name: 'Like Page Ngo\u1ea1i Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '13.078\u0111' },
          { name: 'Like Page Ngo\u1ea1i BH 30 ng\u00e0y', warranty: true, price: '14.120\u0111' },
          { name: 'Like Page Vi\u1ec7t Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '42.185\u0111' },
          { name: 'Like Page Vi\u1ec7t BH 30 ng\u00e0y', warranty: true, price: '66.705\u0111' }
        ],
        'T\u0103ng Th\u00e0nh Vi\u00ean Nh\u00f3m': [
          { name: 'Member Vi\u1ec7t BH 7 ng\u00e0y', warranty: true, price: '11.102\u0111' },
          { name: 'Member Ngo\u1ea1i Kh\u00f4ng B\u1ea3o H\u00e0nh 7 ng\u00e0y', warranty: false, price: '9.772\u0111' }
        ],
        'T\u0103ng View Story': [
          { name: 'View Story Facebook Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '15.221\u0111' }
        ],
        'T\u0103ng M\u1eaft Livestream': [
          { name: 'L\u01b0\u1ee3t xem Livestream 15 ph\u00fat', warranty: false, price: '70.721\u0111' },
          { name: 'L\u01b0\u1ee3t xem Livestream 30 ph\u00fat', warranty: false, price: '121.441\u0111' },
          { name: 'L\u01b0\u1ee3t xem Livestream 60 ph\u00fat', warranty: false, price: '230.721\u0111' },
          { name: 'L\u01b0\u1ee3t xem Livestream 90 ph\u00fat', warranty: false, price: '340.762\u0111' }
        ],
        '\u0110\u00e1nh Gi\u00e1 Page 5 Sao': [
          { name: '\u0110\u00e1nh gi\u00e1 Page 5 Sao Facebook', warranty: false, price: 'Li\u00ean h\u1ec7' }
        ]
      }
    },
    tiktok: {
      categories: [
        'T\u0103ng Follow',
        'T\u0103ng Tim (Like)',
        'T\u0103ng View Gi\u00e1 R\u1ebb',
        'T\u0103ng View Xu H\u01b0\u1edbng',
        'T\u0103ng Chia S\u1ebb',
        'T\u0103ng B\u00ecnh Lu\u1eadn'
      ],
      services: {
        'T\u0103ng Follow': [
          { name: 'Follow TikTok Vi\u1ec7t Nam BH 6 th\u00e1ng', warranty: true, price: '130.717\u0111' },
          { name: 'Follow TikTok Vi\u1ec7t gi\u00e1 r\u1ebb BH 7 ng\u00e0y', warranty: true, price: '29.413\u0111' },
          { name: 'Follow TikTok t\u1ed1c \u0111\u1ed9 Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '31.114\u0111' }
        ],
        'T\u0103ng Tim (Like)': [
          { name: 'Tim TikTok BH 14 ng\u00e0y', warranty: true, price: '24.441\u0111' }
        ],
        'T\u0103ng View Gi\u00e1 R\u1ebb': [
          { name: 'View TikTok gi\u00e1 r\u1ebb Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '1.000\u0111' },
          { name: 'View TikTok VIP BH 1 n\u0103m', warranty: true, price: '6.319\u0111' }
        ],
        'T\u0103ng View Xu H\u01b0\u1edbng': [
          { name: 'View xu h\u01b0\u1edbng gi\u1eef ch\u00e2n 45% (video 30s) BH 30 ng\u00e0y', warranty: true, price: '22.758\u0111' }
        ],
        'T\u0103ng Chia S\u1ebb': [
          { name: 'Chia s\u1ebb TikTok BH 30 ng\u00e0y', warranty: true, price: '2.402\u0111' }
        ],
        'T\u0103ng B\u00ecnh Lu\u1eadn': [
          { name: 'B\u00ecnh lu\u1eadn TikTok Vi\u1ec7t BH 14 ng\u00e0y', warranty: true, price: '148.000\u0111' },
          { name: 'B\u00ecnh lu\u1eadn TikTok Vi\u1ec7t Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '54.000\u0111' }
        ]
      }
    },
    instagram: {
      categories: ['T\u0103ng Followers', 'T\u0103ng Like', 'T\u0103ng View', 'T\u0103ng B\u00ecnh Lu\u1eadn'],
      services: {
        'T\u0103ng Followers': [
          { name: 'Follow Instagram Vi\u1ec7t Nam', warranty: true, price: '79.000\u0111' },
          { name: 'Follow Instagram Qu\u1ed1c T\u1ebf', warranty: false, price: '55.000\u0111' }
        ],
        'T\u0103ng Like': [
          { name: 'Like B\u00e0i \u0110\u0103ng Instagram', warranty: false, price: '25.000\u0111' },
          { name: 'Like Reels Instagram', warranty: false, price: '29.000\u0111' }
        ],
        'T\u0103ng View': [
          { name: 'View Story Instagram', warranty: false, price: '19.000\u0111' },
          { name: 'View Reels Instagram', warranty: false, price: '25.000\u0111' }
        ],
        'T\u0103ng B\u00ecnh Lu\u1eadn': [
          { name: 'B\u00ecnh Lu\u1eadn Instagram Random', warranty: false, price: '69.000\u0111' }
        ]
      }
    },
    youtube: {
      categories: ['T\u0103ng Like', 'T\u0103ng Watch 4000h', 'T\u0103ng Subscribers'],
      services: {
        'T\u0103ng Like': [
          { name: 'Like YouTube BH 30 ng\u00e0y', warranty: true, price: '32.628\u0111' },
          { name: 'Like YouTube All Qu\u1ed1c Gia BH 30 ng\u00e0y', warranty: true, price: '37.228\u0111' }
        ],
        'T\u0103ng Watch 4000h': [
          { name: 'Watch 4000h b\u1eadt ki\u1ebfm ti\u1ec1n', warranty: false, price: '634.111\u0111' },
          { name: 'Watch 4000h view th\u1eadt', warranty: false, price: '1.156.111\u0111' }
        ],
        'T\u0103ng Subscribers': [
          { name: 'Subscribe YouTube BH 1 n\u0103m', warranty: true, price: '576.008\u0111' },
          { name: 'Subscribe YouTube BH Tr\u1ecdn \u0110\u1eddi', warranty: true, price: '999.768\u0111' },
          { name: 'Subscribe YouTube Kh\u00f4ng BH', warranty: false, price: '12.924\u0111' }
        ]
      }
    },
    telegram: {
      categories: ['T\u0103ng Member', 'T\u0103ng View Post', 'T\u0103ng Reaction'],
      services: {
        'T\u0103ng Member': [
          { name: 'Member Telegram 30 ng\u00e0y kh\u00f4ng t\u1ee5t', warranty: true, price: '24.900\u0111' },
          { name: 'Member Telegram 90 ng\u00e0y kh\u00f4ng t\u1ee5t', warranty: true, price: '34.162\u0111' }
        ],
        'T\u0103ng View Post': [
          { name: 'View 1 b\u00e0i \u0111\u0103ng', warranty: false, price: '1.300\u0111' },
          { name: 'View 10 b\u00e0i g\u1ea7n nh\u1ea5t', warranty: false, price: '5.668\u0111' },
          { name: 'View 50 b\u00e0i g\u1ea7n nh\u1ea5t', warranty: false, price: '15.405\u0111' },
          { name: 'View 100 b\u00e0i g\u1ea7n nh\u1ea5t', warranty: false, price: '32.590\u0111' }
        ],
        'T\u0103ng Reaction': [
          { name: 'Reaction + View Telegram', warranty: false, price: '3.205\u0111' }
        ]
      }
    },
    spotify: {
      categories: ['T\u0103ng Followers', 'T\u0103ng L\u01b0\u1ee3t Nghe', 'T\u0103ng Save'],
      services: {
        'T\u0103ng Followers': [
          { name: 'Ng\u01b0\u1eddi theo d\u00f5i Spotify Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '7.838\u0111' },
          { name: 'Ng\u01b0\u1eddi theo d\u00f5i Spotify BH 3 th\u00e1ng', warranty: true, price: '12.838\u0111' }
        ],
        'T\u0103ng L\u01b0\u1ee3t Nghe': [
          { name: 'L\u01b0\u1ee3t nghe Spotify Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '9.760\u0111' }
        ],
        'T\u0103ng Save': [
          { name: 'Save Spotify BH 1 n\u0103m', warranty: true, price: '18.014\u0111' }
        ]
      }
    },
    shopee: {
      categories: ['T\u0103ng Followers', 'T\u0103ng Likes'],
      services: {
        'T\u0103ng Followers': [
          { name: 'Follow Shopee Vi\u1ec7t Nam Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '78.142\u0111' },
          { name: 'Follow Shopee Vi\u1ec7t Nam t\u1ed1c \u0111\u1ed9 nhanh Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '88.142\u0111' }
        ],
        'T\u0103ng Likes': [
          { name: 'Like Shopee Vi\u1ec7t Nam Kh\u00f4ng B\u1ea3o H\u00e0nh', warranty: false, price: '55.478\u0111' }
        ]
      }
    }
  };

  let currentPlatform = 'facebook';
  let currentCategory = 'T\u0103ng Like B\u00e0i Vi\u1ebft';
  let currentService = null;

  const _CMAP = {
    'T\u0103ng Like B\u00e0i Vi\u1ebft': 'Post Likes',
    'T\u0103ng C\u1ea3m X\u00fac H\u1ed7n H\u1ee3p': 'Mixed Reactions',
    'T\u0103ng Like + CX + B\u00ecnh Lu\u1eadn': 'Likes + Reactions + Comments',
    'T\u0103ng B\u00ecnh Lu\u1eadn VN': 'VN Comments',
    'T\u0103ng L\u1eddi M\u1eddi K\u1ebft B\u1ea1n': 'Friend Requests',
    'T\u0103ng Theo D\u00f5i': 'Followers',
    'T\u0103ng Like Fanpage': 'Page Likes',
    'T\u0103ng Th\u00e0nh Vi\u00ean Nh\u00f3m': 'Group Members',
    'T\u0103ng View Story': 'Story Views',
    'T\u0103ng M\u1eaft Livestream': 'Livestream Views',
    '\u0110\u00e1nh Gi\u00e1 Page 5 Sao': '5-Star Rating',
    'T\u0103ng Follow': 'Followers',
    'T\u0103ng Tim (Like)': 'Hearts (Likes)',
    'T\u0103ng View Gi\u00e1 R\u1ebb': 'Cheap Views',
    'T\u0103ng View Xu H\u01b0\u1edbng': 'Trending Views',
    'T\u0103ng Chia S\u1ebb': 'Shares',
    'T\u0103ng B\u00ecnh Lu\u1eadn': 'Comments',
    'T\u0103ng Followers': 'Followers',
    'T\u0103ng Like': 'Likes',
    'T\u0103ng View': 'Views',
    'T\u0103ng Watch 4000h': 'Watch 4000h',
    'T\u0103ng Subscribers': 'Subscribers',
    'T\u0103ng Member': 'Members',
    'T\u0103ng View Post': 'Post Views',
    'T\u0103ng Reaction': 'Reactions',
    'T\u0103ng L\u01b0\u1ee3t Nghe': 'Plays',
    'T\u0103ng Save': 'Saves',
    'T\u0103ng Likes': 'Likes'
  };
  function renderCategories() {
    const cats = BOOST_DATA[currentPlatform].categories;
    const dd = document.getElementById('boostCategoryDropdown');
    if(!dd) return;
    const _en = localStorage.getItem('lang') === 'en';
    dd.innerHTML = cats.map(cat => {
      const dc = _en ? (_CMAP[cat]||cat) : cat;
      return `<div class="boost-dropdown-item${cat===currentCategory?' active':''}" onclick="boostSelectCategory(this)" data-value="${cat}">${dc}</div>`;
    }).join('');
    document.getElementById('boostCategoryText').textContent = _en ? (_CMAP[currentCategory]||currentCategory) : currentCategory;
    document.getElementById('boostCategoryIcon').innerHTML = PLATFORM_ICONS[currentPlatform];
  }

  function renderServices() {
    const services = BOOST_DATA[currentPlatform].services[currentCategory] || [];
    const list = document.getElementById('boostServiceList');
    if(!list) return;
    currentService = null;
    const _isEN = localStorage.getItem('lang') === 'en';
    const _wt = _isEN ? '\u2713 Warranty' : '\u2713 B\u1ea3o H\u00e0nh';
    const _nwt = _isEN ? '\u2717 No Warranty' : '\u2717 Kh\u00f4ng B\u1ea3o H\u00e0nh';
    list.innerHTML = services.map((s, i) => {
      const dp = formatPrice(s.price, _isEN);
      return `
      <div class="boost-service-item" data-idx="${i}" onclick="boostSelectService(this)">
        <div class="boost-service-icon">${PLATFORM_ICONS[currentPlatform]}</div>
        <div class="boost-service-meta">
          <div class="boost-service-name">${s.name}</div>
          <div class="boost-service-badges">
            ${s.warranty ? `<span class="boost-badge boost-badge-warranty">${_wt}</span>` : `<span class="boost-badge boost-badge-nowarranty">${_nwt}</span>`}
          </div>
        </div>
        <div class="boost-service-price">${dp}<span class="price-vnd"></span></div>
        <div class="boost-service-check">
          <svg width="10" height="10" viewBox="0 0 12 12" fill="white"><path d="M2 6l3 3 5-5" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
        </div>
      </div>`;
    }).join('');
  }

  // Public functions
  window.boostToggleDropdown = function(type) {
    const dd = document.getElementById('boost'+capitalize(type)+'Dropdown');
    const ch = document.getElementById('boost'+capitalize(type)+'Chevron');
    const isOpen = dd.classList.contains('open');
    // Close all
    ['Platform','Category'].forEach(t => {
      document.getElementById('boost'+t+'Dropdown').classList.remove('open');
      document.getElementById('boost'+t+'Chevron').classList.remove('open');
    });
    if(!isOpen) { dd.classList.add('open'); ch.classList.add('open'); }
  };

  window.boostSelectPlatform = function(el) {
    currentPlatform = el.dataset.value;
    currentCategory = BOOST_DATA[currentPlatform].categories[0];
    document.getElementById('boostPlatformText').textContent = el.dataset.label;
    document.getElementById('boostPlatformIcon').innerHTML = PLATFORM_ICONS[currentPlatform];
    document.getElementById('boostPlatformDropdown').querySelectorAll('.boost-dropdown-item').forEach(d => d.classList.toggle('active', d===el));
    document.getElementById('boostPlatformDropdown').classList.remove('open');
    document.getElementById('boostPlatformChevron').classList.remove('open');
    renderCategories();
    renderServices();
  };

  window.boostSelectCategory = function(el) {
    currentCategory = el.dataset.value;
    const _en = localStorage.getItem('lang') === 'en';
    document.getElementById('boostCategoryText').textContent = _en ? (_CMAP[currentCategory]||currentCategory) : currentCategory;
    document.getElementById('boostCategoryDropdown').querySelectorAll('.boost-dropdown-item').forEach(d => d.classList.toggle('active', d===el));
    document.getElementById('boostCategoryDropdown').classList.remove('open');
    document.getElementById('boostCategoryChevron').classList.remove('open');
    renderServices();
  };

  window.boostSelectService = function(el) {
    document.querySelectorAll('.boost-service-item').forEach(i => i.classList.remove('selected'));
    el.classList.add('selected');
    const idx = parseInt(el.dataset.idx);
    currentService = BOOST_DATA[currentPlatform].services[currentCategory][idx];
  };

  window.boostBuyNow = function() {
    const _en = localStorage.getItem('lang') === 'en';
    const noteEl = document.querySelector('#payNowPopup .pnNote');
    if(currentService && noteEl) {
      const pd = formatPrice(currentService.price, _en);
      noteEl.innerHTML = _en
        ? `• <strong>${currentService.name}</strong><br><strong>Total: ${pd}</strong><br>After payment, screenshot and send to Zalo: <strong>0984315043</strong>`
        : `• <strong>${currentService.name}</strong><br><strong>Thanh toán: ${pd}</strong><br>Sau khi chuyển khoản, chụp bill gửi về Zalo: <strong>0984315043</strong>`;
    } else if(noteEl) {
      noteEl.innerHTML = _en
        ? `• Please select a service before ordering.<br>Contact Zalo: <strong>0984315043</strong>`
        : `• Vui lòng chọn dịch vụ bên trên trước khi đặt hàng.<br>Liên hệ Zalo: <strong>0984315043</strong>`;
    }
    document.getElementById('payNowPopup').classList.add('show');
  };

  function capitalize(s){ return s.charAt(0).toUpperCase()+s.slice(1); }

  // Close dropdowns on outside click
  document.addEventListener('click', e => {
    if(!e.target.closest('#boostPlatformWrap') && !e.target.closest('#boostCategoryWrap')) {
      ['Platform','Category'].forEach(t => {
        const dd = document.getElementById('boost'+t+'Dropdown');
        const ch = document.getElementById('boost'+t+'Chevron');
        if(dd) dd.classList.remove('open');
        if(ch) ch.classList.remove('open');
      });
    }
  });

  // Init
  renderCategories();
  renderServices();
})();

/* -- STARFIELD BACKGROUND -- */
if(!_isMobile && _enableDecorativeFx) (function(){
  const canvas = document.getElementById('starfieldCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, stars = [], shootingStars = [];
  const STAR_COUNT = _lowPerfDevice ? 72 : 110;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randBetween(a, b) { return a + Math.random() * (b - a); }

  class Star {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : Math.random() * H;
      this.r = randBetween(0.3, 1.8);
      this.baseOpacity = randBetween(0.3, 1.0);
      this.opacity = this.baseOpacity;
      this.twinkleSpeed = randBetween(0.008, 0.025);
      this.twinkleOffset = Math.random() * Math.PI * 2;
      this.t = 0;
      // Color palette: white, blue-white, soft purple, warm
      const cols = ['255,255,255','200,210,255','180,180,255','255,240,200','150,200,255'];
      this.color = cols[Math.floor(Math.random() * cols.length)];
    }
    draw(time) {
      this.t = time * this.twinkleSpeed + this.twinkleOffset;
      const op = this.baseOpacity * (0.5 + 0.5 * Math.sin(this.t));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${op})`;
      // Glow for larger stars
      if(this.r > 1.2) {
        ctx.shadowColor = `rgba(${this.color},${op * 0.6})`;
        ctx.shadowBlur = this.r * 4;
      } else {
        ctx.shadowBlur = 0;
      }
      ctx.fill();
    }
  }

  class ShootingStar {
    constructor() { this.reset(); }
    reset() {
      this.x = randBetween(W * 0.2, W * 0.9);
      this.y = randBetween(0, H * 0.4);
      this.len = randBetween(80, 200);
      this.speed = randBetween(6, 14);
      this.angle = randBetween(25, 45) * Math.PI / 180;
      this.opacity = 0;
      this.phase = 'fadein'; // fadein, trail, fadeout
      this.life = 0;
      this.maxLife = randBetween(40, 80);
      this.active = false;
      this.delay = randBetween(60, 300);
      this.delayCount = 0;
    }
    update() {
      if(!this.active) {
        this.delayCount++;
        if(this.delayCount >= this.delay) { this.active = true; }
        return;
      }
      this.life++;
      this.x += Math.cos(this.angle) * this.speed;
      this.y += Math.sin(this.angle) * this.speed;
      if(this.life < 10) this.opacity = this.life / 10;
      else if(this.life > this.maxLife - 10) this.opacity = (this.maxLife - this.life) / 10;
      else this.opacity = 1;
      if(this.life >= this.maxLife || this.x > W + 100 || this.y > H + 100) this.reset();
    }
    draw() {
      if(!this.active || this.opacity <= 0) return;
      const tailX = this.x - Math.cos(this.angle) * this.len;
      const tailY = this.y - Math.sin(this.angle) * this.len;
      const grad = ctx.createLinearGradient(tailX, tailY, this.x, this.y);
      grad.addColorStop(0, `rgba(255,255,255,0)`);
      grad.addColorStop(0.7, `rgba(200,220,255,${this.opacity * 0.4})`);
      grad.addColorStop(1, `rgba(255,255,255,${this.opacity})`);
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(this.x, this.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = `rgba(200,220,255,${this.opacity * 0.5})`;
      ctx.shadowBlur = 6;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  // Init stars
  for(let i = 0; i < STAR_COUNT; i++) stars.push(new Star());
  // Init shooting stars
  for(let i = 0; i < (_lowPerfDevice ? 1 : 2); i++) shootingStars.push(new ShootingStar());

  // Nebula clouds (static, drawn once on bg layer)
  function drawNebulae() {
    // Deep purple nebula top-right
    const g1 = ctx.createRadialGradient(W*0.75, H*0.15, 0, W*0.75, H*0.15, W*0.3);
    g1.addColorStop(0, 'rgba(80,30,120,0.12)');
    g1.addColorStop(0.5, 'rgba(50,20,90,0.06)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);
    // Blue nebula bottom-left
    const g2 = ctx.createRadialGradient(W*0.2, H*0.8, 0, W*0.2, H*0.8, W*0.25);
    g2.addColorStop(0, 'rgba(30,60,120,0.1)');
    g2.addColorStop(0.5, 'rgba(20,40,90,0.05)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
    // Indigo center glow
    const g3 = ctx.createRadialGradient(W*0.5, H*0.45, 0, W*0.5, H*0.45, W*0.4);
    g3.addColorStop(0, 'rgba(60,40,140,0.07)');
    g3.addColorStop(1, 'transparent');
    ctx.fillStyle = g3;
    ctx.fillRect(0, 0, W, H);
  }

  let animId, last = 0;
  let t = 0;
  function loop(now) {
    animId = requestAnimationFrame(loop);
    if(!_pageFxActive() || document.body.classList.contains('no-particles')) return;
    if(now - last < 45) return;
    last = now;
    t++;
    // Fill with deep space gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#050510');
    bg.addColorStop(0.4, '#0a0820');
    bg.addColorStop(0.7, '#0d0a1a');
    bg.addColorStop(1, '#080615');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawNebulae();

    // Stars
    stars.forEach(s => s.draw(t));

    // Shooting stars
    shootingStars.forEach(s => { s.update(); s.draw(); });

  }
  function start(){
    if(animId) return;
    if(document.body.classList.contains('no-particles')) return;
    animId = requestAnimationFrame(loop);
  }
  function stop(){
    if(!animId) return;
    cancelAnimationFrame(animId);
    animId = null;
  }
  const classObs = new MutationObserver(() => {
    if(document.body.classList.contains('no-particles')) stop();
    else start();
  });
  classObs.observe(document.body, { attributes:true, attributeFilter:['class'] });

  if(!reduceMotion || !reduceMotion.matches) start();
})();

/* -- DICHVU NAV DROPDOWN -- */
function toggleDichVuNavMenu(e){
  e.stopPropagation();
  const dd = document.getElementById('dichvuNavDropdown');
  const ch = document.getElementById('dichvuNavChevron');
  const isOpen = dd.style.opacity === '1';
  if(isOpen){ closeDichVuNavMenu(); return; }
  // ï¿½ï¿½ng free menu tru?c
  closeFreeMenu();
  dd.style.opacity = '1';
  dd.style.pointerEvents = 'auto';
  dd.style.transform = 'translateX(-50%) translateY(0)';
  ch.style.transform = 'rotate(180deg)';
}
function closeDichVuNavMenu(){
  const dd = document.getElementById('dichvuNavDropdown');
  const ch = document.getElementById('dichvuNavChevron');
  if(!dd) return;
  dd.style.opacity = '0';
  dd.style.pointerEvents = 'none';
  dd.style.transform = 'translateX(-50%) translateY(-6px)';
  if(ch) ch.style.transform = 'rotate(0deg)';
}
document.addEventListener('click', function(e){
  if(!e.target.closest('#dichvuNavBtn') && !e.target.closest('#dichvuNavDropdown')) closeDichVuNavMenu();
});

/* -- BLOG SUBPAGE -- */
function openBlogSubpage(opts){
  opts = opts || {};
  const p = document.getElementById('blogSubpage');
  if(!p) return;
  p.style.transform = 'translateX(0)';
  p.style.opacity = '1';
  document.body.style.overflow = 'hidden';
  updateOverlayCursorMode();
  if (!opts.skipRoute) ntxvSetRoute('/blog');
}
function closeBlogSubpage(opts){
  opts = opts || {};
  const p = document.getElementById('blogSubpage');
  if(!p) return;
  p.style.transform = 'translateX(100%)';
  p.style.opacity = '0';
  document.body.style.overflow = '';
  updateOverlayCursorMode();
  if (!opts.skipRoute) ntxvSetRoute('/');
}

if (ntxvCanUsePanelRoutes()) {
  window.addEventListener('popstate', function() {
    ntxvApplyPanelRoute(window.location.pathname);
  });

  setTimeout(function() {
    ntxvApplyPanelRoute(window.location.pathname);
  }, 0);
}

/* -- PROJECT DETAIL SUBPAGE -- */
const PROJECT_DETAIL_DATA = {
  ff: {
    title:{vi:'Free Fire Cheating Software',en:'Free Fire Cheating Software'},
    badge:'HACK GAME',badgeColor:'rgba(245,158,11,0.15)',badgeBorder:'rgba(245,158,11,0.3)',badgeText:'#fbbf24',
    tags:['C#','C++','Anti-ban','Auto-update'],tagColors:['#818cf8','#c084fc','#34d399','#60a5fa'],hero:'panel.webp',
    desc:{vi:'Ph\u1ea7n m\u1ec1m cheat Free Fire cao c\u1ea5p d\u00e0nh cho th\u1ecb tr\u01b0\u1eddng Vi\u1ec7t Nam, \u0111\u01b0\u1ee3c ph\u00e1t tri\u1ec3n b\u1eb1ng C# v\u00e0 C++, bypass h\u1ec7 th\u1ed1ng anti-cheat c\u1ee7a Garena. C\u1eadp nh\u1eadt sau m\u1ed7i b\u1ea3n v\u00e1 game \u0111\u1ec3 \u0111\u1ea3m b\u1ea3o ho\u1ea1t \u0111\u1ed9ng \u1ed5n \u0111\u1ecbnh 24/7.',en:"The most premium Free Fire cheat on the Vietnamese market built in C# and C++, bypassing Garena's anticheat and staying updated after every patch."},
    features:[
      {icon:NTXV_UI_ICONS.featureAim,title:'Aimbot NTXV',desc:{vi:'Aimbot an to\u00e0n k\u00e8m ESP v\u1eadt ph\u1ea9m v\u00e0 s\u00fang, \u1ed5n \u0111\u1ecbnh cao khi s\u1eed d\u1ee5ng \u0111\u00fang c\u00e1ch.',en:'Safe aimbot with item and weapon ESP, highly stable when used properly.'}},
      {icon:NTXV_UI_ICONS.featureEye,title:'ESP / Wallhack',desc:{vi:'Hi\u1ec3n th\u1ecb v\u1ecb tr\u00ed k\u1ebb \u0111\u1ecbch, m\u00e1u v\u00e0 v\u0169 kh\u00ed xuy\u00ean qua t\u01b0\u1eddng.',en:'Displays enemy positions, health and weapons through walls.'}},
      {icon:NTXV_UI_ICONS.featureBolt,title:'Speed Hack',desc:{vi:'T\u0103ng t\u1ed1c \u0111\u1ed9 di chuy\u1ec3n, leo tr\u00e8o v\u00e0 b\u01a1i l\u1ed9i v\u01b0\u1ee3t gi\u1edbi h\u1ea1n th\u00f4ng th\u01b0\u1eddng.',en:'Boosts movement speed, climbing and swimming beyond normal limits.'}},
      {icon:NTXV_UI_ICONS.featureShield,title:'Anti-ban System',desc:{vi:'H\u1ec7 th\u1ed1ng b\u1ea3o v\u1ec7 t\u00e0i kho\u1ea3n, gi\u1ea3 l\u1eadp h\u00e0nh vi ng\u01b0\u1eddi d\u00f9ng \u0111\u1ec3 gi\u1ea3m nguy c\u01a1 b\u1ecb ph\u00e1t hi\u1ec7n.',en:'Advanced account protection simulating human behavior to avoid detection.'}},
      {icon:NTXV_UI_ICONS.featureRefresh,title:'Auto-update',desc:{vi:'T\u1ef1 \u0111\u1ed9ng c\u1eadp nh\u1eadt sau m\u1ed7i b\u1ea3n v\u00e1 c\u1ee7a Garena, kh\u00f4ng c\u1ea7n thao t\u00e1c th\u1ee7 c\u00f4ng.',en:'Automatically updates after every Garena patch with no manual action needed.'}},
      {icon:NTXV_UI_ICONS.featureSupport,title:{vi:'H\u1ed7 tr\u1ee3 24/7',en:'24/7 Support'},desc:{vi:'\u0110\u1ed9i ng\u0169 k\u1ef9 thu\u1eadt tr\u1ef1c tuy\u1ebfn 24/7, x\u1eed l\u00fd s\u1ef1 c\u1ed1 nhanh trong v\u00f2ng 30 ph\u00fat.',en:'Technical team online 24/7, resolving all issues within 30 minutes.'}},
    ],
    howItWorks:{vi:['T\u1ea3i ph\u1ea7n m\u1ec1m loader t\u1eeb NTXV sau khi thanh to\u00e1n','Ch\u1ea1y loader v\u1edbi quy\u1ec1n Administrator tr\u00ean Windows','Nh\u1eadp license key nh\u1eadn qua Zalo sau khi mua','Kh\u1edfi \u0111\u1ed9ng Free Fire \u0111\u1ec3 cheat t\u1ef1 \u0111\u1ed9ng inject','C\u1ea5u h\u00ecnh t\u00ednh n\u0103ng trong menu overlay (ph\u00edm DEL)'],en:['Download the NTXV loader after payment','Run the loader as Administrator on Windows','Enter the license key received via Zalo','Launch Free Fire so the cheat injects automatically','Configure features in the overlay menu (DEL key)']},
    cta:'https://zalo.me/0984315043',ctaText:{vi:'Li\u00ean h\u1ec7 qua Zalo',en:'Contact via Zalo'},
    gradient:'linear-gradient(135deg,#f59e0b,#ef4444)',
  },
  web: {
    title:{vi:'Website NTXV • Personal Brand',en:'Website NTXV • Personal Brand'},
    badge:'WEB PROJECT',badgeColor:'rgba(99,102,241,0.15)',badgeBorder:'rgba(99,102,241,0.3)',badgeText:'#a78bfa',
    tags:['HTML5','Tailwind CSS','Vanilla JS','Canvas'],tagColors:['#f87171','#38bdf8','#fbbf24','#4ade80'],hero:'web.webp',
    desc:{vi:'Website c\u00e1 nh\u00e2n ch\u00ednh th\u1ee9c c\u1ee7a Nguy\u1ec5n Tr\u01b0\u1eddng T\u00fa, \u0111\u01b0\u1ee3c x\u00e2y d\u1ef1ng t\u1eeb \u0111\u1ea7u b\u1eb1ng HTML5, Tailwind CSS v\u00e0 Vanilla JavaScript. Giao di\u1ec7n t\u1ea3i nhanh, hi\u1ec7u \u1ee9ng galaxy \u0111\u1ed3ng b\u1ed9 v\u00e0 animation \u0111\u01b0\u1ee3c tinh ch\u1ec9nh theo th\u01b0\u01a1ng hi\u1ec7u.',en:'Official personal website of Nguyen Truong Tu built from scratch with HTML5, Tailwind CSS and Vanilla JS.'},
    features:[
      {icon:NTXV_UI_ICONS.searchProject,title:'Galaxy Background',desc:{vi:'Hi\u1ec7u \u1ee9ng starfield b\u1eb1ng Canvas k\u1ebft h\u1ee3p nebula v\u00e0 shooting star render theo th\u1eddi gian th\u1ef1c.',en:'Canvas-based starfield animation with nebula and shooting stars rendered in real time.'}},
      {icon:NTXV_UI_ICONS.featureLayers,title:'Theme System',desc:{vi:'H\u1ed7 tr\u1ee3 theme t\u1ed1i v\u00e0 Black Myth Wukong, ghi nh\u1edb giao di\u1ec7n qua localStorage.',en:'Supports dark and Black Myth Wukong themes, saved via localStorage.'}},
      {icon:NTXV_UI_ICONS.featureGlobe,title:{vi:'\u0110a ng\u00f4n ng\u1eef',en:'Multilingual'},desc:{vi:'Chuy\u1ec3n \u0111\u1ed5i gi\u1eefa Ti\u1ebfng Vi\u1ec7t v\u00e0 English cho to\u00e0n b\u1ed9 n\u1ed9i dung m\u00e0 kh\u00f4ng c\u1ea7n reload trang.',en:'Toggle between Vietnamese and English without reloading the page.'}},
      {icon:NTXV_UI_ICONS.featureLayers,title:'Responsive',desc:{vi:'B\u1ed1 c\u1ee5c responsive hi\u1ec3n th\u1ecb \u1ed5n \u0111\u1ecbnh t\u1eeb mobile \u0111\u1ebfn desktop m\u00e0n h\u00ecnh l\u1edbn.',en:'Fully responsive from mobile to large desktop screens.'}},
      {icon:NTXV_UI_ICONS.featureBolt,title:'Performance',desc:{vi:'Kh\u00f4ng ph\u1ee5 thu\u1ed9c framework n\u1eb7ng, t\u1ea3i nhanh v\u00e0 gi\u1eef hi\u1ec7u n\u0103ng t\u1ed1t tr\u00ean c\u1ea3 mobile l\u1eabn desktop.',en:'No heavy framework dependency, optimized for fast performance on both mobile and desktop.'}},
      {icon:NTXV_UI_ICONS.searchPay,title:{vi:'T\u00edch h\u1ee3p d\u1ecbch v\u1ee5',en:'Service Integration'},desc:{vi:'H\u1ec7 th\u1ed1ng \u0111\u1eb7t h\u00e0ng t\u0103ng t\u01b0\u01a1ng t\u00e1c MXH, cheat game v\u00e0 thanh to\u00e1n \u0111\u01b0\u1ee3c t\u1ed5 ch\u1ee9c ngay trong trang.',en:'In-page ordering for social media boosts, game cheats and direct payment.'}},
    ],
    howItWorks:{vi:['Thi\u1ebft k\u1ebf wireframe v\u00e0 UI prototype trong Figma','Code HTML/CSS b\u1eb1ng Tailwind utility classes','Vi\u1ebft Vanilla JS cho animation, logic v\u00e0 i18n','D\u00f9ng Canvas API cho galaxy background','Deploy v\u00e0 t\u1ed1i \u01b0u tr\u00ean Cloudflare Pages'],en:['Design wireframe and UI prototype in Figma','Code HTML/CSS with Tailwind Utility Classes','Write vanilla JS for animation, logic, i18n','Canvas API for galaxy background animation','Deploy and optimize on Cloudflare Pages']},
    cta:'https://zalo.me/0984315043',ctaText:{vi:'Li\u00ean h\u1ec7 \u0111\u1eb7t web t\u01b0\u01a1ng t\u1ef1',en:'Contact for a Similar Website'},
      gradient:'linear-gradient(135deg,#6366f1,#a855f7)',
    },
    totnghiep: {
      title:{vi:'Dự án tốt nghiệp',en:'Graduation Project'},
      badge:'GRADUATION PROJECT',badgeColor:'rgba(245,158,11,0.15)',badgeBorder:'rgba(245,158,11,0.35)',badgeText:'#fbbf24',
      tags:['HTML','CSS','UI Design','Portfolio'],tagColors:['#f59e0b','#60a5fa','#c084fc','#34d399'],hero:'tk1.jpg',
      gallery:['tk1.jpg','tk2.jpg','tk3.jpg','tk4.jpg','tk5.jpg','tk6.jpg'],
      desc:{vi:'Dự án tốt nghiệp tập trung vào thiết kế hộp màu với định hướng thị giác rõ ràng, bố cục cân đối và cách trình bày chuyên nghiệp từ concept đến bản hoàn thiện.',en:'A graduation project focused on color box design with a clear visual direction, balanced layout, and a professional presentation from concept to final execution.'},
      features:[
        {icon:NTXV_UI_ICONS.featureLayers,title:{vi:'Bố cục hoàn chỉnh',en:'Complete Layout'},desc:{vi:'Toàn bộ cấu trúc được sắp xếp rõ ràng để trình bày nội dung tốt nghiệp mạch lạc và dễ theo dõi.',en:'The full structure is arranged clearly to present the graduation content in a clean and easy-to-follow way.'}},
        {icon:NTXV_UI_ICONS.searchProject,title:{vi:'Bộ trình bày dự án',en:'Project Presentation'},desc:{vi:'Thể hiện đầy đủ các góc nhìn quan trọng của dự án để làm rõ ý tưởng, màu sắc và cấu trúc thiết kế.',en:'Presents the key views of the project to clearly communicate the concept, color direction, and structural design.'}},
        {icon:NTXV_UI_ICONS.featureGlobe,title:{vi:'Tối ưu trình bày',en:'Presentation Optimized'},desc:{vi:'Thiết kế ưu tiên tính trực quan để khi xem tổng thể vẫn dễ nắm nội dung chính.',en:'Designed for clarity so the main content remains easy to understand at a glance.'}}
      ],
      howItWorks:{vi:['Lên bố cục và định hướng giao diện tổng thể','Thiết kế các khối nội dung chính và hình minh họa','Hoàn thiện các màn hình trình bày từ tk1 đến tk6','Tinh chỉnh bố cục để phần dự án nổi bật và dễ theo dõi'],en:['Planned the overall layout and interface direction','Designed the main content sections and visuals','Completed the presentation screens from tk1 to tk6','Refined the structure to keep the project clear and standout']},
      cta:'https://zalo.me/0984315043',ctaText:{vi:'Liên hệ xem dự án',en:'Contact to View Project'},
      gradient:'linear-gradient(135deg,#f59e0b,#a855f7)',
    },
    roblox: {
    title:{vi:'Script Hack Roblox',en:'Roblox Hack Script'},
    badge:'LUA SCRIPT',badgeColor:'rgba(16,185,129,0.15)',badgeBorder:'rgba(16,185,129,0.3)',badgeText:'#34d399',
    tags:['Lua 5.1','C# Injector','Synapse X','JJSploit'],tagColors:['#4ade80','#818cf8','#f472b6','#60a5fa'],hero:'sc.webp',
    desc:{vi:'B\u1ed9 script Lua chuy\u00ean d\u00f9ng cho Roblox, t\u01b0\u01a1ng th\u00edch v\u1edbi c\u00e1c executor ph\u1ed5 bi\u1ebfn nh\u01b0 Synapse X, JJSploit v\u00e0 KRNL. Script \u0111\u01b0\u1ee3c c\u1eadp nh\u1eadt th\u01b0\u1eddng xuy\u00ean theo c\u00e1c b\u1ea3n patch \u0111\u1ec3 gi\u1eef \u1ed5n \u0111\u1ecbnh khi s\u1eed d\u1ee5ng.',en:'Dedicated Lua scripts for Roblox, compatible with popular executors like Synapse X, JJSploit, and KRNL.'},
    features:[
      {icon:NTXV_UI_ICONS.featureBolt,title:'Speed / Fly Hack',desc:{vi:'Thay \u0111\u1ed5i WalkSpeed, JumpPower v\u00e0 b\u1eadt ch\u1ebf \u0111\u1ed9 bay t\u1ef1 do trong nhi\u1ec1u game Roblox.',en:'Change WalkSpeed, JumpPower and enable free-fly mode in Roblox games.'}},
      {icon:NTXV_UI_ICONS.featureAim,title:'ESP & Aimbot',desc:{vi:'Hi\u1ec3n th\u1ecb hitbox ng\u01b0\u1eddi ch\u01a1i kh\u00e1c, auto-aim v\u1edbi t\u00f9y ch\u1ec9nh FOV v\u00e0 smoothness.',en:'Displays other players hitboxes with customizable FOV and smoothness.'}},
      {icon:NTXV_UI_ICONS.featureRefresh,title:'Auto Farm',desc:{vi:'T\u1ef1 \u0111\u1ed9ng farm v\u00e0ng, XP v\u00e0 item trong c\u00e1c game RPG ho\u1eb7c simulator ph\u1ed5 bi\u1ebfn.',en:'Auto-farms gold, XP and items in popular RPG and simulator games.'}},
      {icon:NTXV_UI_ICONS.featureShield,title:'Anti-Cheat Bypass',desc:{vi:'Gi\u1ea3m nguy c\u01a1 b\u1ecb ph\u00e1t hi\u1ec7n b\u1eb1ng c\u00e1c c\u01a1 ch\u1ebf v\u01b0\u1ee3t qua anti-cheat theo t\u1eebng game.',en:'Bypasses each games cheat detection system, reducing ban rate.'}},
      {icon:NTXV_UI_ICONS.featureCode,title:'Universal Scripts',desc:{vi:'H\u1ed7 tr\u1ee3 nhi\u1ec1u game nh\u01b0 Blox Fruits, Pet Simulator, Adopt Me v\u00e0 nhi\u1ec1u t\u1ef1a game kh\u00e1c.',en:'Scripts working across many games such as Blox Fruits, Pet Simulator and Adopt Me.'}},
      {icon:NTXV_UI_ICONS.featureRefresh,title:{vi:'C\u1eadp nh\u1eadt li\u00ean t\u1ee5c',en:'Continuous Updates'},desc:{vi:'Script \u0111\u01b0\u1ee3c c\u1eadp nh\u1eadt sau m\u1ed7i l\u1ea7n Roblox patch \u0111\u1ec3 b\u1ea3o \u0111\u1ea3m v\u1eabn ho\u1ea1t \u0111\u1ed9ng \u1ed5n \u0111\u1ecbnh.',en:'Scripts updated after every Roblox patch to ensure stable operation.'}},
    ],
    howItWorks:{vi:['T\u1ea3i v\u00e0 c\u00e0i \u0111\u1eb7t executor (Synapse X / JJSploit / KRNL)','Nh\u1eadn script Lua t\u1eeb NTXV qua Zalo sau khi mua','M\u1edf Roblox v\u00e0 v\u00e0o game b\u1ea1n mu\u1ed1n s\u1eed d\u1ee5ng','Inject executor v\u00e0 d\u00e1n script v\u00e0o execute box','Nh\u1ea5n Execute \u0111\u1ec3 menu script hi\u1ec7n ra trong game'],en:['Download and install an executor (Synapse X / JJSploit / KRNL)','Receive the Lua script from NTXV via Zalo after purchase','Open Roblox and join the game you want to use it in','Inject the executor and paste the script into the execute box','Press Execute to show the script menu in-game']},
    cta:'https://zalo.me/0984315043',ctaText:{vi:'Mua script qua Zalo',en:'Buy Script via Zalo'},
    gradient:'linear-gradient(135deg,#10b981,#059669)',
  },
};

function openProjectDetail(key, opts){
  opts = opts || {};
  const data = PROJECT_DETAIL_DATA[key];
  if(!data) return;
  const _en = localStorage.getItem('lang') === 'en';
  const page = document.getElementById('projectDetailPage');
  const content = document.getElementById('pdContent');
  const navTitle = document.getElementById('pdNavTitle');
  if(!page||!content) return;
  const t = s => typeof s==='object' ? (_en?s.en:s.vi) : s;
  navTitle.textContent = 'NTXV • ' + normalizeVnText(t(data.title));
    const featureCards = data.features.map(f=>`
      <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);border-radius:16px;padding:20px;transition:all 0.3s;" onmouseover="this.style.borderColor='rgba(99,102,241,0.3)';this.style.transform='translateY(-3px)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.09)';this.style.transform='none'">
        <div style="font-size:28px;margin-bottom:10px;">${f.icon}</div>
        <h4 style="font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:800;color:white;margin:0 0 8px;">${t(f.title)}</h4>
        <p style="font-size:13px;color:rgba(255,255,255,0.5);line-height:1.6;margin:0;">${t(f.desc)}</p>
      </div>`).join('');
    const galleryHtml = Array.isArray(data.gallery) && data.gallery.length ? `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:28px;">
        ${data.gallery.map((src, idx)=>`<div style="border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);cursor:zoom-in;" onclick="openImgLightbox('${src}','${t(data.title)} ${idx+1}')"><img src="${src}" loading="lazy" decoding="async" style="width:100%;height:150px;object-fit:cover;display:block;" onerror="this.parentElement.style.display='none'"></div>`).join('')}
      </div>` : '';
  const stepsArr = _en ? data.howItWorks.en : data.howItWorks.vi;
  const steps = stepsArr.map((s,i)=>`
    <div style="display:flex;align-items:flex-start;gap:14px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
      <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#a855f7);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:white;flex-shrink:0;">${i+1}</div>
      <p style="font-size:14px;color:rgba(255,255,255,0.7);line-height:1.6;margin:4px 0 0;">${s}</p>
    </div>`).join('');
  const tagHtml = data.tags.map((tag,i)=>`<span style="padding:5px 14px;border-radius:999px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);color:${data.tagColors[i]||'#a78bfa'};font-size:12px;font-weight:600;">${tag}</span>`).join('');
  const intro = _en ? 'Overview' : 'Giới thiệu';
  const feat  = _en ? 'Key Features' : 'Tính năng nổi bật';
  const how   = _en ? 'How It Works' : 'Cách hoạt động';
  content.innerHTML = `
    <div style="text-align:center;margin-bottom:40px;">
      <div style="display:inline-block;background:${data.badgeColor};border:1px solid ${data.badgeBorder};border-radius:999px;padding:6px 18px;font-size:12px;font-weight:700;color:${data.badgeText};letter-spacing:1.5px;margin-bottom:16px;">${data.badge}</div>
      <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(24px,4vw,42px);font-weight:800;line-height:1.1;margin-bottom:12px;background:${data.gradient};-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">${t(data.title)}</h1>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:24px;">${tagHtml}</div>
      </div>
      <div style="width:100%;border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);margin-bottom:32px;max-height:420px;">
        <img src="${data.hero}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.parentElement.style.background='linear-gradient(135deg,#1e1040,#3d1a6e,#0a0a1e)';this.style.display='none'">
      </div>
      ${galleryHtml}
      <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.09);border-radius:16px;padding:24px;margin-bottom:32px;">
      <h2 style="font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:800;color:white;margin:0 0 12px;">${intro}</h2>
      <p style="font-size:15px;color:rgba(255,255,255,0.65);line-height:1.8;margin:0;">${t(data.desc)}</p>
    </div>
    <h2 style="font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:800;color:white;margin:0 0 16px;">${feat}</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-bottom:36px;">${featureCards}</div>
    <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.09);border-radius:16px;padding:24px;margin-bottom:32px;">
      <h2 style="font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:800;color:white;margin:0 0 8px;">${how}</h2>
      ${steps}
    </div>
    <div style="text-align:center;padding:40px 0 20px;">
      <a href="${data.cta}" target="_blank" style="display:inline-flex;align-items:center;gap:10px;padding:14px 36px;border-radius:999px;background:${data.gradient};color:white;font-size:15px;font-weight:700;text-decoration:none;box-shadow:0 12px 40px rgba(99,102,241,0.4);transition:all 0.3s;" onmouseover="this.style.transform='translateY(-3px) scale(1.03)'" onmouseout="this.style.transform='none'">${t(data.ctaText)}</a>
    </div>
  `;
  page.style.transform='translateX(0)';page.style.opacity='1';
  document.body.style.overflow='hidden';page.scrollTop=0;
  updateOverlayCursorMode();
  if (!opts.skipRoute) ntxvSetRoute('/project/' + key);
}

function closeProjectDetail(opts){
  opts = opts || {};
  const p = document.getElementById('projectDetailPage');
  if(!p) return;
  p.style.transform = 'translateX(100%)';
  p.style.opacity = '0';
  document.body.style.overflow = '';
  updateOverlayCursorMode();
  if (!opts.skipRoute) ntxvSetRoute('/');
}

/* -- ANNOUNCEMENT POPUP -- */
(function initAnnounce(){
  const modal = document.getElementById('v3AnnounceModal');
  if (!modal) return;
  const dismissKey = 'v3_announce_hide';
  const last = localStorage.getItem(dismissKey);
  const today = new Date().toDateString();
  if (last === today) return;
  function setAnnounceContent() {
    const isEN = localStorage.getItem('lang') === 'en';
    const title = document.getElementById('v3AnnTitle');
    const ann1  = document.getElementById('v3Ann1');
    const ann2  = document.getElementById('v3Ann2');
    const btn   = document.getElementById('v3AnnBtn');
    if (!title) return;
    if (isEN) {
      title.textContent = 'Featured Services';
      ann1.textContent  = 'Trusted verification service to strengthen profile credibility and improve brand trust.';
      ann2.textContent  = 'Multi-platform engagement growth with followers, likes, views and comments based on your needs.';
      btn.textContent   = 'View Services';
    } else {
      title.textContent = 'D\u1ecbch V\u1ee5 N\u1ed5i B\u1eadt';
      ann1.textContent  = 'D\u1ecbch v\u1ee5 t\u00edch xanh uy t\u00edn, h\u1ed7 tr\u1ee3 t\u1ed1i \u01b0u h\u1ed3 s\u01a1 v\u00e0 t\u0103ng \u0111\u1ed9 tin c\u1eady cho th\u01b0\u01a1ng hi\u1ec7u.';
      ann2.textContent  = 'D\u1ecbch v\u1ee5 t\u0103ng t\u01b0\u01a1ng t\u00e1c \u0111a n\u1ec1n t\u1ea3ng v\u1edbi follow, like, view v\u00e0 comment theo nhu c\u1ea7u.';
      btn.textContent   = 'Xem d\u1ecbch v\u1ee5';
    }
  }
  setAnnounceContent();
  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.addEventListener('click', () => setTimeout(setAnnounceContent, 80));
  setTimeout(() => { modal.classList.add('v3-show'); }, 2400);
  modal.addEventListener('click', function(e) {
    if (e.target === modal) v3CloseAnnounce();
  });
})();

(function initDecorCarousel() {
  function boot() {
    const root = document.querySelector('[data-decor-carousel]');
    if (!root) return;

    const track = root.querySelector('[data-decor-track]');
    const slides = Array.from(root.querySelectorAll('.decor-slide'));
    const prevBtn = root.querySelector('[data-decor-prev]');
    const nextBtn = root.querySelector('[data-decor-next]');
    const dotsWrap = root.querySelector('[data-decor-dots]');
    if (!track || slides.length <= 1 || !prevBtn || !nextBtn || !dotsWrap) return;

    let index = 0;
    let timer = null;

    dotsWrap.innerHTML = slides.map((_, i) =>
      `<button class="decor-carousel-dot${i === 0 ? ' is-active' : ''}" type="button" aria-label="Banner ${i + 1}" data-decor-dot="${i}"></button>`
    ).join('');

    const dots = Array.from(dotsWrap.querySelectorAll('[data-decor-dot]'));

    function render(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      track.style.transform = `translateX(${-index * 100}%)`;
      slides.forEach((slide, slideIndex) => slide.classList.toggle('is-active', slideIndex === index));
      dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === index));
    }

    function restartAuto() {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(() => render(index + 1), 4800);
    }

    prevBtn.addEventListener('click', () => {
      render(index - 1);
      restartAuto();
    });

    nextBtn.addEventListener('click', () => {
      render(index + 1);
      restartAuto();
    });

    dots.forEach((dot, dotIndex) => {
      dot.addEventListener('click', () => {
        render(dotIndex);
        restartAuto();
      });
    });

    root.addEventListener('mouseenter', () => {
      if (timer) window.clearInterval(timer);
    });

    root.addEventListener('mouseleave', restartAuto);

    render(0);
    restartAuto();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

window.v3CloseAnnounce = function() {
  const modal = document.getElementById('v3AnnounceModal');
  if (!modal) return;
  modal.classList.remove('v3-show');
  updateOverlayCursorMode();
  setTimeout(() => { if (modal) modal.style.display = 'none'; }, 460);
  if (document.getElementById('v3DontShow')?.checked) {
    localStorage.setItem('v3_announce_hide', new Date().toDateString());
  }
};


function openYTModal(embedUrl){
  const modal = document.getElementById('ytModal');
  const iframe = document.getElementById('ytIframe');
  if(!modal || !iframe) return;
  iframe.src = embedUrl;
  modal.style.display = 'flex';
  modal.style.opacity = '0';
  document.body.style.overflow = 'hidden';
  updateOverlayCursorMode();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { modal.style.opacity = '1'; });
  });
}
function closeYTModal(){
  const modal = document.getElementById('ytModal');
  const iframe = document.getElementById('ytIframe');
  if(!modal) return;
  modal.style.opacity = '0';
  setTimeout(() => {
    modal.style.display = 'none';
    iframe.src = '';
    document.body.style.overflow = '';
    updateOverlayCursorMode();
  }, 300);
}
document.addEventListener('keydown', function(e){
  if(e.key==='Escape'){ closeYTModal(); closeImgLightbox(); }
});

/* -----------------------------------------------------------
   VIP FEATURES ï¿½ NTXV DZAII v5.0
   1. AI Chatbot (Claude API ï¿½ Anthropic)
   2. Music Player (Lofi)
   3. Scroll Progress enhanced
   4. Marquee (mouse direction)
   5. Click Sound effects
   6. Scroll Reveal
   7. Custom Cursor
----------------------------------------------------------- */

/* -- 1. CLICK SOUND -- */
(function initClickSound(){
  if (_lowPerfDevice) return;
  function playClick(freq, dur) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.4, ctx.currentTime + dur);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.start(); osc.stop(ctx.currentTime + dur);
    } catch(e) {}
  }
  // Click ripple + sound on interactive elements
  document.addEventListener('click', function(e) {
    const target = e.target;
    const isInteractive = target.closest(
      'button, a, [onclick], .marquee-pill, label, input[type="checkbox"], .nav-link, .social-icon, input[type="range"]'
    );
    if (!isInteractive) return;

    // Sound
    const isCheckbox = target.closest('input[type="checkbox"]') || target.closest('.vmp-music-checkbox-wrap') || target.closest('label');
    if (isCheckbox) {
      playClick(1200, 0.08); // higher pitch for checkbox
    } else {
      playClick(750, 0.06);
    }

    // Ripple
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top  = e.clientY + 'px';
    ripple.style.width = '6px';
    ripple.style.height = '6px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
})();



/* -- 3. CUSTOM CURSOR -- */
(function initCursor() {
  const outer = document.getElementById('vipCursorOuter');
  if (!outer || window.matchMedia('(hover: none)').matches) return;
  let mx = 0, my = 0, ox = 0, oy = 0;
  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
  });
  (function loop() {
    ox += (mx - ox) * 0.14;
    oy += (my - oy) * 0.14;
    outer.style.left = ox + 'px';
    outer.style.top  = oy + 'px';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', function(e) {
    const h = e.target.closest('a, button, [onclick], .marquee-pill, label');
    outer.classList.toggle('hovered', !!h);
  });
})();

/* -- 4. MARQUEE ï¿½ JS PHYSICS (velocity-based, no CSS animation) -- */
(function initMarquee() {
  const wrap  = document.getElementById('vipMarquee');
  const track = document.getElementById('marqueeTrack');
  if (!wrap || !track) return;

  // Wait for layout so we can measure
  requestAnimationFrame(function() {
    const fullW   = track.scrollWidth / 2; // half because pills are duplicated
    const viewW   = wrap.clientWidth;
    // Start around center of the strip, not stuck at edge.
    let offset    = -Math.max(0, (fullW - viewW) / 2);
    // Default auto direction: move to the right.
    let velocity  = 0.42;         // px per frame
    const FRICTION = 0.96;        // inertia decay when no input
    const MIN_VEL  = 0.18;        // minimum auto-scroll speed
    const MAX_VEL  = 12;          // cap so it doesn't fly off screen

    let dragging   = false;
    let lastX      = 0;
    let lastTime   = 0;
    let dragVel    = 0;           // velocity measured during drag
    let hoverX     = null;        // last hover x for direction control

    // -- rAF loop --
    function tick() {
      if (!dragging) {
        // Apply friction when released
        velocity *= FRICTION;
        // Maintain minimum auto-scroll in the last drag direction
        const dir = velocity >= 0 ? 1 : -1;
        if (Math.abs(velocity) < MIN_VEL) velocity = MIN_VEL * dir;
      }

      offset += velocity;

      // Seamless wrap ï¿½ the track has 2 copies, each fullW wide
      if (offset <= -fullW) offset += fullW;
      if (offset >= 0)      offset -= fullW;

      track.style.transform = 'translateX(' + offset + 'px)';
      requestAnimationFrame(tick);
    }
    tick();

    // -- POINTER drag handlers (mouse + touch) --
    function onDragStart(e) {
      dragging = true;
      lastX    = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
      lastTime = performance.now();
      dragVel  = 0;
      wrap.classList.add('dragging');
      track.classList.add('dragging');
      e.preventDefault();
    }

    function onDragMove(e) {
      if (!dragging) return;
      const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
      const now     = performance.now();
      const dt      = Math.max(now - lastTime, 1);
      const dx      = clientX - lastX;

      // Drag should move the track directly (more "full range" feel)
      offset += dx;

      // velocity = pixels/ms * 16ms (one frame worth)
      dragVel  = (dx / dt) * 16;
      velocity = Math.max(-MAX_VEL, Math.min(MAX_VEL, dragVel));

      // Keep offset within seamless range immediately
      if (offset <= -fullW) offset += fullW;
      if (offset >= 0)      offset -= fullW;

      lastX    = clientX;
      lastTime = now;
      e.preventDefault();
    }

    function onDragEnd() {
      if (!dragging) return;
      dragging = false;
      // Hand off to inertia: keep current velocity, friction will decay it
      wrap.classList.remove('dragging');
      track.classList.remove('dragging');
    }

    // Hover/mouse move decides direction (without click-drag).
    wrap.addEventListener('mouseenter', function(e){
      hoverX = e.clientX;
    });
    wrap.addEventListener('mousemove', function(e){
      if (dragging) return;
      if (hoverX == null) {
        hoverX = e.clientX;
        return;
      }
      const dx = e.clientX - hoverX;
      hoverX = e.clientX;
      if (Math.abs(dx) < 0.6) return;
      const boost = Math.min(MAX_VEL, Math.max(MIN_VEL, Math.abs(dx) * 0.22));
      velocity = dx > 0 ? boost : -boost;
    }, { passive: true });
    wrap.addEventListener('mouseleave', function(){
      hoverX = null;
    });

    // Mouse
    wrap.addEventListener('mousedown',  onDragStart, { passive: false });
    window.addEventListener('mousemove',  onDragMove,  { passive: false });
    window.addEventListener('mouseup',    onDragEnd);

    // Touch
    wrap.addEventListener('touchstart', onDragStart, { passive: false });
    wrap.addEventListener('touchmove',  onDragMove,  { passive: false });
    wrap.addEventListener('touchend',   onDragEnd);
  });
})();

/* -- 5. SCROLL REVEAL -- */
function vipInitReveal() {
  const obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('vip-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.vip-reveal:not(.vip-visible)').forEach(function(el) {
    obs.observe(el);
  });
}
// Also run on DOMContentLoaded in case boot screen already finished
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(vipInitReveal, 1200);
});

/* -- 6. MUSIC PLAYER (hover expand / collapse) -- */
const VMP = {
  audio: null,
  playing: false,
  currentTrack: 0,
  collapseTimer: null,
  scrollHideTimer: null,
  idleShowTimer: null,
  lastScrollY: 0,
  initialized: false,
  icons: {
    play: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>',
    pause: '<svg class="ui-icon ui-icon-md" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3v14H7zm7 0h3v14h-3z"/></svg>',
    volumeLow: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 9.5a4 4 0 010 5"/></svg>',
    volumeMute: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M23 9l-6 6"/><path d="M17 9l6 6"/></svg>',
    volumeHigh: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 9.5a4 4 0 010 5"/><path d="M18.5 7a7.5 7.5 0 010 10"/></svg>',
    bubbleOn: NTXV_UI_ICONS.music,
    bubbleOff: NTXV_UI_ICONS.musicMuted
  },
  tracks: [
{ title: 'IU LÀ ĐÂY', artist: 'IU LA DAY - LOFI CHILL', icon: NTXV_UI_ICONS.music, url: '1.opus' }
  ],

  init: function() {
    if (this.initialized) return;
    this.audio = document.getElementById('bgMusic') || new Audio();
    this.audio.loop = true;
    this.audio.preload = 'auto';
    this.audio.volume = 0.3;
    this.audio.addEventListener('ended', () => this.next());
    this.audio.addEventListener('play', () => this.syncUI(true));
    this.audio.addEventListener('pause', () => this.syncUI(false));
    this.audio.addEventListener('volumechange', () => this.setVolume(Math.round((this.audio.volume || 0) * 100), true));
    this.loadTrack();
    this.initHover();
    this.initMotionMode();
    this.setVolume(30, true);
    this.syncUI(false);
    this.initialized = true;
  },

  initMotionMode: function() {
    const player = document.getElementById('vipMusicPlayer');
    if (!player) return;
    player.classList.toggle('vmp-reduced-motion', _prefersReducedMotion);
  },

  // Hover: expand panel, leave ? 1s delay collapse
  initHover: function() {
    const player = document.getElementById('vipMusicPlayer');
    const panel  = document.getElementById('vmpPanel');
    if (!player || !panel) return;

    player.addEventListener('mouseenter', () => {
      clearTimeout(this.collapseTimer);
      panel.classList.add('vmp-expanded');
    });
    player.addEventListener('mouseleave', () => {
      clearTimeout(this.collapseTimer);
      this.collapseTimer = setTimeout(() => {
        panel.classList.remove('vmp-expanded');
      }, 1000);
    });

    // Click the bubble icon ? also toggles play
    const bubble = document.getElementById('vmpIconBubble');
    if (bubble) {
      bubble.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        clearTimeout(this.collapseTimer);
        this.triggerBubbleBurst();
        panel.classList.add('vmp-expanded');
        player.classList.remove('vmp-compact');
        player.classList.add('vmp-awake');
        window.setTimeout(() => player.classList.remove('vmp-awake'), 520);
        this.togglePlay();
      });
    }
  },

  loadTrack: function() {
    const t = this.tracks[this.currentTrack];
    if (this.audio) this.audio.src = t.url;
    const title  = document.getElementById('vmpTitle');
    const artist = document.getElementById('vmpArtist');
    const art    = document.getElementById('vmpArt');
    const bubble = document.getElementById('vmpBubbleIcon');
    if (title)  title.textContent  = t.title;
    if (artist) artist.textContent = t.artist;
    if (art)    art.innerHTML    = t.icon || NTXV_UI_ICONS.music;
    if (bubble) bubble.innerHTML = t.icon || NTXV_UI_ICONS.music;
  },

  togglePlay: function() {
    if (this.playing) this.pause();
    else this.play();
  },

  play: function() {
    if (!this.audio) this.init();
    if (!this.audio) return;
    const p = this.audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => { this.syncUI(true); }).catch(() => { this.syncUI(false); });
    } else {
      this.syncUI(true);
    }
  },

  pause: function() {
    if (this.audio) this.audio.pause();
    this.syncUI(false);
  },

  syncUI: function(isPlaying) {
    this.playing = !!isPlaying;
    const btn    = document.getElementById('vmpPlayBtn');
    const waves  = document.getElementById('vmpWaves');
    const art    = document.getElementById('vmpArt');
    const bubble = document.getElementById('vmpIconBubble');
    const bubbleIcon = document.getElementById('vmpBubbleIcon');
    const player = document.getElementById('vipMusicPlayer');
    if (btn)    btn.innerHTML = isPlaying ? this.icons.pause : this.icons.play;
    if (waves)  waves.classList.toggle('paused', !isPlaying);
    if (art)    art.classList.toggle('spinning', isPlaying);
    if (bubble) bubble.classList.toggle('playing', isPlaying);
    if (bubbleIcon) bubbleIcon.innerHTML = isPlaying ? this.icons.bubbleOn : this.icons.bubbleOff;
    if (player) {
      player.classList.toggle('is-playing', isPlaying);
      player.classList.toggle('is-muted', !isPlaying);
    }
  },

  next: function() {
    this.currentTrack = (this.currentTrack + 1) % this.tracks.length;
    this.loadTrack();
    if (this.playing) this.play();
  },

  prev: function() {
    this.currentTrack = (this.currentTrack - 1 + this.tracks.length) % this.tracks.length;
    this.loadTrack();
    if (this.playing) this.play();
  },

  setVolume: function(val, fromAudio) {
    const pct = Math.max(0, Math.min(100, Number(val) || 0));
    if (this.audio && !fromAudio) this.audio.volume = pct / 100;
    const label   = document.getElementById('vmpVolLabel');
    const iconEl  = document.getElementById('vmpVolIconEl');
    const slider = document.getElementById('vmpVolSlider');
    if (label)  label.textContent  = pct + '%';
    if (slider && String(slider.value) !== String(pct)) slider.value = pct;
    if (iconEl) iconEl.innerHTML = pct === 0 ? this.icons.volumeMute : pct < 40 ? this.icons.volumeLow : this.icons.volumeHigh;
  },

  triggerBubbleBurst: function() {
    const bubble = document.getElementById('vmpIconBubble');
    if (!bubble) return;
    bubble.classList.remove('vmp-burst');
    void bubble.offsetWidth;
    bubble.classList.add('vmp-burst');
    window.setTimeout(() => bubble.classList.remove('vmp-burst'), 520);
  },

  handleScroll: function(scrollY) {
    const player = document.getElementById('vipMusicPlayer');
    if (!player || !this.initialized || player.classList.contains('vmp-reduced-motion')) return;
    const delta = Math.abs(scrollY - this.lastScrollY);
    if (delta < 0.75) return;

    this.lastScrollY = scrollY;
    clearTimeout(this.scrollHideTimer);
    clearTimeout(this.idleShowTimer);
    player.classList.add('vmp-compact');
    player.classList.remove('vmp-awake');

    this.scrollHideTimer = window.setTimeout(() => {
      player.classList.add('vmp-compact');
      player.classList.remove('vmp-awake');
    }, 300);

    this.idleShowTimer = window.setTimeout(() => {
      player.classList.remove('vmp-compact');
      player.classList.add('vmp-awake');
      window.setTimeout(() => player.classList.remove('vmp-awake'), 520);
    }, 3000);
  }
};

// Global wrappers
function vmpToggleMusic() { VMP.togglePlay(); }  // kept for compat
function vmpTogglePlay()  { VMP.togglePlay(); }
function vmpNext()        { VMP.next(); }
function vmpPrev()        { VMP.prev(); }
function vmpSetVolume(v)  { VMP.setVolume(v); }

// Init
window.VMP = VMP;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() { VMP.init(); }, { once: true });
} else {
  VMP.init();
}

/* -- AUTOPLAY UNLOCK: Bypass browser autoplay policy -- */
(function(){
  /* 1. T?o AudioContext silent d? "unlock" audio context s?m nh?t cï¿½ th? */
  function unlockAudio() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
      ctx.resume().catch(()=>{});
    } catch(e) {}
  }

  /* 2. Th? autoplay ngay sau khi loading screen bi?n m?t */
  function tryAutoplay() {
    if (!window.VMP || !VMP.audio) return;
    /* Muted tru?c d? tang kh? nang autoplay du?c duy?t */
    VMP.audio.muted = true;
    const p = VMP.audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        VMP.playing = true;
        setTimeout(() => {
          VMP.audio.muted = false;
          VMP.syncUI(true);
        }, 300);
      }).catch(() => {
        /* B? ch?n ? ch? c? ch? d?u tiï¿½n c?a user r?i play */
        VMP.audio.muted = false;
        VMP.playing = false;
        const events = ['pointerdown','touchstart','keydown','click'];
        function onGesture() {
          unlockAudio();
          VMP.play();
          events.forEach(ev => document.removeEventListener(ev, onGesture, true));
        }
        events.forEach(ev => document.addEventListener(ev, onGesture, { once: true, capture: true }));
      });
    }
  }

  /* 3. Chỉ hook vào event kết thúc loading thay vì override Element.remove */
  const onLoadingFinished = () => {
    unlockAudio();
    setTimeout(tryAutoplay, 200);
  };
  window.addEventListener('ntxv:loading-finished', onLoadingFinished, { once: true });
})();




/* -- 7. AI CHATBOT REMOVED -- */
function vipToggleChat() {}
function vipCloseChat() {}
function vipSendChat() {}
function vipSendQuick() {}



/* -- 9. MARQUEE INJECT & POSITION -- */
document.addEventListener('DOMContentLoaded', function() {
  // The marquee wrapper is injected after boot screen completes
  // But if DOM is ready, also ensure it's positioned correctly
  // Marquee already in HTML ï¿½ just init reveal
  vipInitReveal();
});

/* -- NATIVE WHEEL SCROLL -- */
/* Custom wheel interception removed to eliminate scroll hitching and 1s delay. */




/* -- UPDATED: initLoading ï¿½ cinematic t? A.html, g?i dï¿½ng init functions B --
 * Thay d?i so v?i cu:
 * 1. Dï¿½ng ls.classList.add('exit') thay vï¿½ 'hide' ? CSS transition scale+fade dï¿½ng
 * 2. Thï¿½m body.classList.add('loaded') ? .app-wrapper fade in
 * 3. G?i vipMusicPlayer show + vipInitReveal sau khi xong
 */
(function initLoading() {
  const fill  = document.getElementById('lsBarFill');
  const pctEl = document.getElementById('lsPercent');
  const ls    = document.getElementById('loadingScreen');
  if (!fill || !pctEl || !ls) return;
  if (ls.dataset.loadingInit === '1') return;
  ls.dataset.loadingInit = '1';
  document.body.classList.add('intro-loading');
  document.body.classList.remove('loaded');
  ls.classList.remove('exit');

  let pct = 0;
  let rafId = 0;
  let cleanupTimer = 0;
  let finished = false;
  const startAt = performance.now();
  const MIN_VISIBLE_MS = _prefersReducedMotion ? 700 : 1600;
  const EXIT_MS = _prefersReducedMotion ? 220 : 800;
  const PROGRESS_MS = Math.max(360, MIN_VISIBLE_MS - (_prefersReducedMotion ? 120 : 240));

  function syncProgress(nextPct) {
    pct = Math.max(pct, Math.min(100, nextPct));
    fill.style.width = pct + '%';
    pctEl.textContent = Math.round(pct) + '%';
  }

  function cleanupLoading() {
    if (ls.isConnected) ls.remove();
    document.body.classList.remove('intro-loading');
    window.dispatchEvent(new CustomEvent('ntxv:loading-finished'));

    const vmp = document.getElementById('vipMusicPlayer');
    if (vmp) vmp.classList.add('vmp-visible');

    try {
      if (window.VMP && typeof VMP.play === 'function') {
        VMP.play();
        setTimeout(() => {
          if (!VMP.playing) {
            const once = () => {
              VMP.play();
              window.removeEventListener('pointerdown', once, true);
            };
            window.addEventListener('pointerdown', once, true);
          }
        }, 300);
      }
    } catch(e) {}

    if (typeof vipInitReveal === 'function') vipInitReveal();
  }

  function finishLoading() {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    syncProgress(100);
    ls.classList.add('exit');
    document.body.classList.add('loaded');
    cleanupTimer = window.setTimeout(cleanupLoading, EXIT_MS);
  }

  function step(now) {
    if (finished) return;
    const elapsed = now - startAt;
    const ratio = Math.min(elapsed / PROGRESS_MS, 1);
    const eased = 1 - Math.pow(1 - ratio, 2.35);
    syncProgress(ratio >= 1 ? 100 : Math.min(99, eased * 100));

    if (elapsed >= MIN_VISIBLE_MS) {
      finishLoading();
      return;
    }

    rafId = requestAnimationFrame(step);
  }

  syncProgress(0);
  rafId = requestAnimationFrame(step);
  window.addEventListener('pagehide', () => {
    if (rafId) cancelAnimationFrame(rafId);
    if (cleanupTimer) clearTimeout(cleanupTimer);
  }, { once: true });
})();


