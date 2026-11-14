// ==UserScript==
// @name         Antigravity Mobile View
// @namespace    https://wpv-chan.github.io/antigravity-mobile/
// @version      0.1.0
// @description  Readable text, larger touch controls and mobile panes for Antigravity Remote Control.
// @match        https://antigravity.google.com/*
// @match        https://antigravity.static.usercontent.goog/web/*
// @run-at       document-start
// @inject-into  content
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @downloadURL  https://wpv-chan.github.io/antigravity-mobile/antigravity-mobile.user.js
// @updateURL    https://wpv-chan.github.io/antigravity-mobile/antigravity-mobile.user.js
// @homepageURL  https://wpv-chan.github.io/antigravity-mobile/
// @license      MIT
// ==/UserScript==

(() => {
const MOBILE_CSS = "/* Layout hooks verified against the public Antigravity 2.31.0 web bundle.\n   Every rule is gated by our attribute. Removing it restores the site. */\nhtml[data-agm-active] {\n  --app-font-scale: var(--agm-font-scale, 1.143) !important;\n  --ga-font-size-base: var(--agm-font-size, 16px);\n  --ga-font-size-sm: max(14px, calc(var(--agm-font-size, 16px) - 2px));\n  --ga-font-size-xs: 13px;\n  text-size-adjust: 100%;\n  -webkit-text-size-adjust: 100%;\n}\n\n/* The dashboard and its cross-origin app frame have separate viewports. */\nhtml[data-agm-active][data-agm-surface=\"dashboard\"] ga-root {\n  height: var(--agm-height, 100dvh) !important;\n  min-height: 0 !important;\n  max-width: 100%;\n}\nhtml[data-agm-active] ga-remote-control,\nhtml[data-agm-active] ga-remote-control :is(.app-container, .iframe-panel) {\n  min-height: 0 !important;\n  min-width: 0 !important;\n}\nhtml[data-agm-active] ga-remote-control .iframe-panel {\n  flex: 1 1 0 !important;\n  overflow: hidden;\n}\nhtml[data-agm-active] ga-remote-control .iframe-panel > iframe {\n  width: 100% !important;\n  height: 100% !important;\n}\nhtml[data-agm-active][data-agm-surface=\"frame\"] :is(body, #root) {\n  height: var(--agm-height, 100dvh) !important;\n  min-width: 0 !important;\n}\nhtml[data-agm-active] #root > :is(.h-screen, .agy-shell),\nhtml[data-agm-active] #root [data-testid=\"mobile-layout\"] {\n  height: 100% !important;\n  width: 100% !important;\n  min-width: 0 !important;\n}\n\n/* Expand the reading column without changing editors' monospace metrics. */\nhtml[data-agm-active] [data-testid=\"conversation-view\"] {\n  min-width: 0 !important;\n  max-width: 100% !important;\n  --conversation-nav-reserve: 0px !important;\n  scroll-padding-block: 16px;\n}\nhtml[data-agm-active] :is([data-markdown-root], [data-testid=\"user-message-content\"]) {\n  font-size: var(--agm-font-size, 16px) !important;\n  line-height: 1.65 !important;\n  overflow-wrap: anywhere;\n  min-width: 0;\n  max-width: 100%;\n  user-select: text;\n}\nhtml[data-agm-active] [data-markdown-root] :is(p, li) {\n  font-size: inherit !important;\n  line-height: inherit !important;\n}\nhtml[data-agm-active] [data-markdown-root] pre {\n  max-width: 100%;\n  overflow: auto !important;\n  white-space: pre !important;\n  overflow-wrap: normal;\n  font-size: max(13px, calc(var(--agm-font-size, 16px) - 2px));\n  touch-action: pan-x pan-y;\n}\nhtml[data-agm-active] [data-markdown-root] table {\n  display: block;\n  max-width: 100%;\n  overflow-x: auto;\n  white-space: normal;\n}\nhtml[data-agm-active] [data-markdown-root] :is(img, video) {\n  max-width: 100%;\n  height: auto;\n}\n\n/* Keep the native composer and all submit/approval behavior. */\nhtml[data-agm-active] [data-testid=\"agent-input-box\"] {\n  min-width: 0 !important;\n  max-width: 100% !important;\n  padding-bottom: max(4px, env(safe-area-inset-bottom)) !important;\n}\nhtml[data-agm-active] :is([data-testid=\"agent-input-box\"], [data-testid=\"side-question-panel\"])\n  :is(textarea, [contenteditable=\"true\"], [role=\"textbox\"]) {\n  font-size: var(--agm-font-size, 16px) !important;\n  line-height: 1.5 !important;\n  min-height: 48px;\n  max-height: min(35dvh, 220px);\n  overflow-y: auto;\n  scroll-margin-block: 16px;\n}\nhtml[data-agm-active] [data-testid=\"input-box-bottom-toolbar\"] {\n  flex-wrap: wrap !important;\n  row-gap: 4px;\n}\nhtml[data-agm-active] :is([data-testid=\"agent-input-box\"], [data-testid=\"mobile-layout\"],\n  [data-testid=\"sidebar-navigation-items\"], [data-sidebar-scroll-container],\n  [data-testid=\"artifact-editor-header\"], [data-testid=\"pane-titlebar-toolbar\"])\n  :is(button, [role=\"button\"]) {\n  min-height: 44px !important;\n  min-width: 44px;\n}\nhtml[data-agm-active] :is([data-testid=\"sidebar-toggle\"],\n  [data-testid=\"aux_sidebar_toggle_button\"], .instance-dropdown-trigger) {\n  min-height: 44px !important;\n  min-width: 44px;\n}\nhtml[data-agm-active] [data-testid=\"sidebar-navigation-items\"] {\n  overflow-y: auto;\n  min-height: 0;\n}\nhtml[data-agm-active] :is([role=\"menuitem\"], [role=\"option\"]) {\n  min-height: 44px;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\nhtml[data-agm-active] :is([role=\"menu\"], [role=\"listbox\"], [role=\"dialog\"],\n  .mat-mdc-menu-panel.instance-menu, mat-dialog-content) {\n  min-width: 0 !important;\n  max-width: calc(100vw - 24px) !important;\n  box-sizing: border-box;\n  overflow-x: auto;\n}\nhtml[data-agm-active] :is(.cdk-overlay-pane, .mat-mdc-dialog-panel) {\n  max-width: calc(100vw - 24px) !important;\n}\n\n/* Desktop fallback: turn the verified 2.31 split panes into one view at a\n   time. Native mobile layouts do not use these splitters. No app state is\n   written and neither pane is removed from the document. */\nhtml[data-agm-active] [data-testid=\"sidebar-split\"] > :last-child,\nhtml[data-agm-active] [data-testid=\"aux-pane-split\"] > :first-child {\n  width: 100% !important;\n  min-width: 0 !important;\n  margin-left: 0 !important;\n  flex: 1 1 0 !important;\n  pointer-events: auto !important;\n}\nhtml[data-agm-active] :is([data-testid=\"sidebar-split\"], [data-testid=\"aux-pane-split\"])\n  > [data-split-sash] {\n  display: none !important;\n}\nhtml[data-agm-active] [data-testid=\"sidebar-split\"] > :first-child {\n  position: absolute !important;\n  inset: 0 auto 0 0 !important;\n  width: min(360px, calc(100% - 24px)) !important;\n  height: 100% !important;\n  min-width: 0 !important;\n  z-index: 90 !important;\n  visibility: visible !important;\n  background: var(--sidebar, var(--background, Canvas));\n  box-shadow: 16px 0 40px #0004;\n  transform: translateX(-115%);\n  pointer-events: none !important;\n  transition: none !important;\n}\nhtml[data-agm-active] [data-testid=\"sidebar-split\"] > :first-child > .h-full,\nhtml[data-agm-active] [data-testid=\"aux-pane-split\"] > :last-child > .h-full {\n  position: relative !important;\n  inset: auto !important;\n  width: 100% !important;\n  height: 100% !important;\n  pointer-events: auto !important;\n}\nhtml[data-agm-active][data-agm-view=\"chats\"] [data-testid=\"sidebar-split\"] > :first-child {\n  transform: none;\n  pointer-events: auto !important;\n}\nhtml[data-agm-active] [data-testid=\"aux-pane-split\"] > :last-child {\n  display: none !important;\n}\nhtml[data-agm-active][data-agm-view=\"panel\"] [data-testid=\"aux-pane-split\"] > :last-child {\n  display: flex !important;\n  position: absolute !important;\n  inset: 0 !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  height: 100% !important;\n  visibility: visible !important;\n  z-index: 80 !important;\n  pointer-events: auto !important;\n  background: var(--background, Canvas);\n}\n\n/* Hover-only conversation actions remain available on a touchscreen. */\nhtml[data-agm-active] [data-testid=\"user-message-actions\"] {\n  opacity: 1 !important;\n}\n@media (prefers-reduced-motion: reduce) {\n  html[data-agm-active] [data-testid=\"conversation-view\"] * {\n    scroll-behavior: auto !important;\n  }\n}\n";
/* Shared content script. The build prepends MOBILE_CSS from mobile.css.
   This script only reads layout hooks and stores its own preferences. */
(function installMobileView() {
  'use strict';
  const DASHBOARD = 'https://antigravity.google.com';
  const FRAME = 'https://antigravity.static.usercontent.goog';
  const origin = location.origin;
  if (!(origin === DASHBOARD || (origin === FRAME && location.pathname.startsWith('/web/')))) return;
  const root = document.documentElement;
  if (!root) {
    document.addEventListener('DOMContentLoaded', installMobileView, { once: true });
    return;
  }
  if (document.getElementById('agm-mobile-style')) return;
  const isFrame = origin === FRAME;
  const key = 'antigravityMobilePreferencesV1';
  const narrow = matchMedia('(max-width: 820px)');
  const defaults = { enabled: true, fontSize: 16, showHandle: true };
  let preferences = { ...defaults };
  let hostHeight = null;
  let scheduled = false;
  let ui;
  let panel;
  let opener;
  let previousFocus;
  let view = 'chat';
  let focusTimer;
  const extension = typeof browser !== 'undefined' && browser.runtime?.id ? browser : null;

  const sanitize = value => ({
    enabled: typeof value?.enabled === 'boolean' ? value.enabled : true,
    fontSize: [16, 18, 20].includes(value?.fontSize) ? value.fontSize : 16,
    showHandle: typeof value?.showHandle === 'boolean' ? value.showHandle : true,
  });
  const style = document.createElement('style');
  style.id = 'agm-mobile-style';
  style.textContent = MOBILE_CSS;
  (document.head || root).append(style);
  root.dataset.agmSurface = isFrame ? 'frame' : 'dashboard';

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; refresh(); });
  }

  function refresh() {
    const active = preferences.enabled && narrow.matches;
    root.toggleAttribute('data-agm-active', active);
    root.dataset.agmView = view;
    root.style.setProperty('--agm-font-size', `${preferences.fontSize}px`);
    root.style.setProperty('--agm-font-scale', String(preferences.fontSize / 14));
    const viewport = window.visualViewport;
    const height = isFrame && hostHeight !== null
      ? Math.min(innerHeight, hostHeight)
      : (viewport?.scale === 1 ? viewport.height : innerHeight);
    root.style.setProperty('--agm-height', `${Math.round(height)}px`);

    if (!isFrame) {
      for (const frame of document.querySelectorAll('ga-remote-control iframe')) {
        let url;
        try { url = new URL(frame.src); } catch { continue; }
        if (url.origin !== FRAME || !url.pathname.startsWith('/web/')) continue;
        const rect = frame.getBoundingClientRect();
        const bottom = (viewport?.offsetTop || 0) + height;
        const visibleHeight = Math.max(120, Math.min(rect.height, bottom - Math.max(rect.top, viewport?.offsetTop || 0)));
        frame.contentWindow?.postMessage({ type: 'agm:viewport:v1', height: visibleHeight }, FRAME);
      }
    }
    if (!ui) return;
    const hasFrame = !isFrame && !!document.querySelector(`ga-remote-control iframe[src^="${FRAME}/web/"]`);
    ui.hidden = hasFrame || !narrow.matches;
    opener.hidden = !preferences.showHandle;
    opener.setAttribute('aria-label', active ? 'Mobile layout settings' : 'Enable mobile layout');
    opener.dataset.enabled = String(active);
    panel.querySelector('[name="enabled"]').checked = preferences.enabled;
    panel.querySelector('[name="showHandle"]').checked = preferences.showHandle;
    for (const button of panel.querySelectorAll('[data-font]')) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.font) === preferences.fontSize));
    }
    const split = !!document.querySelector('[data-testid="sidebar-split"]');
    panel.querySelector('[data-views]').hidden = !split;
    const hasPanel = !!document.querySelector('[data-testid="aux-pane-split"] [data-side-panel-open="true"], [data-testid="aux-pane-split"] [data-aux-pane-open="true"]');
    panel.querySelector('[data-view="panel"]').disabled = !hasPanel;
    panel.querySelector('[data-panel-hint]').hidden = hasPanel;
    for (const button of panel.querySelectorAll('[data-view]')) {
      button.setAttribute('aria-pressed', String(button.dataset.view === view));
    }
    panel.querySelector('[role="status"]').textContent = !preferences.enabled ? 'Original layout is on.'
      : !narrow.matches ? 'Mobile improvements apply below 820 px.'
      : document.querySelector('[data-testid="mobile-layout"]') ? 'Native mobile layout enhanced.'
      : split ? 'Desktop panes adapted for a small screen.'
      : 'Mobile text and touch improvements are on.';
  }

  async function save(patch) {
    preferences = sanitize({ ...preferences, ...patch });
    refresh();
    try {
      if (typeof GM_setValue === 'function') await GM_setValue(key, preferences);
      else if (extension) await extension.storage.local.set({ [key]: preferences });
    } catch { panel.querySelector('[role="status"]').textContent = 'Applied for this page. Preferences could not be saved.'; }
  }

  function closePanel() {
    if (!panel?.open) return;
    panel.close();
    opener.setAttribute('aria-expanded', 'false');
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  }

  function openPanel() {
    if (!panel || panel.open || ui.hidden) return;
    previousFocus = document.activeElement;
    refresh();
    panel.showModal();
    opener.setAttribute('aria-expanded', 'true');
    panel.querySelector('[data-close]').focus();
  }

  // No innerHTML, eval, page-context injection, or remote executable code.
  function element(tag, attributes = {}, text) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function mount() {
    if (ui || !document.body) return;
    ui = element('div', { id: 'agm-mobile-tools' });
    const shadow = ui.attachShadow({ mode: 'open' });
    const sheet = element('style');
    sheet.textContent = `
      :host { color-scheme: light dark; font: 15px/1.5 system-ui, sans-serif; }
      :host([hidden]), [hidden] { display:none !important; }
      * { box-sizing:border-box; }
      button, input { font:inherit; }
      button { min-height:44px; cursor:pointer; }
      button:focus-visible, input:focus-visible { outline:3px solid #9f8bff; outline-offset:3px; }
      #handle { position:fixed; right:0; top:42%; z-index:2147483000; width:44px; min-height:48px;
        border:1px solid light-dark(#d6cffa,#514275); border-right:0; border-radius:14px 0 0 14px;
        background:light-dark(#f0ecff,#29213d); color:light-dark(#503990,#e2d8ff); box-shadow:0 2px 12px #0002; }
      #handle[data-enabled="false"] { background:light-dark(#eee,#292929); color:light-dark(#444,#ccc); }
      dialog { position:fixed; inset:auto 0 12px; width:calc(100% - 24px); max-width:420px; max-height:85dvh;
        margin:auto; overflow:auto; border:1px solid light-dark(#d8d4e0,#514b60); border-radius:22px;
        padding:20px; background:light-dark(#faf8ff,#1d1925); color:light-dark(#292332,#f1eafa);
        box-shadow:0 16px 72px #0006; padding-bottom:max(20px, env(safe-area-inset-bottom)); }
      dialog::backdrop { background:#08051088; }
      header { display:flex; align-items:center; justify-content:space-between; gap:12px; }
      h2 { margin:0; font-size:20px; letter-spacing:-.5px; }
      p { margin:4px 0 16px; color:light-dark(#6f657c,#b9afc7); font-size:13px; }
      .close { border:0; background:transparent; color:inherit; border-radius:50%; width:44px; font-size:24px; }
      label { display:flex; align-items:center; gap:12px; padding:12px 0; min-height:48px; }
      input { width:20px; height:20px; accent-color:#8165d6; }
      fieldset { border:0; padding:12px 0; margin:0; }
      legend { font-weight:600; padding:0; }
      .choices { display:flex; gap:8px; margin-top:8px; }
      .choices button { flex:1; border:1px solid light-dark(#d5ccdf,#51475f); border-radius:12px;
        background:transparent; color:inherit; }
      .choices button[aria-pressed="true"] { background:light-dark(#e9e0ff,#463360); border-color:#a18acb; }
      footer { border-top:1px solid light-dark(#ded7e8,#3f354c); padding-top:12px; margin-top:8px; }
      [role="status"] { display:block; font-size:12px; color:light-dark(#6f657c,#b9afc7); }
    `;
    opener = element('button', { id: 'handle', type: 'button', 'aria-label': 'Mobile layout settings',
      'aria-expanded': 'false', 'aria-haspopup': 'dialog' }, 'Aa');
    opener.addEventListener('click', openPanel);
    panel = element('dialog', { 'aria-labelledby': 'agm-title' });
    const header = element('header');
    header.append(element('h2', { id: 'agm-title' }, 'Mobile view'));
    const close = element('button', { type: 'button', class: 'close', 'data-close': '', 'aria-label': 'Close settings' }, '×');
    close.addEventListener('click', closePanel);
    header.append(close);
    panel.append(header, element('p', {}, 'A little more room for your conversations.'));
    for (const [name, text] of [['enabled', 'Improve mobile layout'], ['showHandle', 'Show the Aa shortcut']]) {
      const label = element('label');
      const input = element('input', { type: 'checkbox', name });
      input.addEventListener('change', () => { save({ [name]: input.checked }); });
      label.append(input, document.createTextNode(text));
      panel.append(label);
    }
    const size = element('fieldset');
    size.append(element('legend', {}, 'Reading size'));
    const sizes = element('div', { class: 'choices' });
    for (const [number, text] of [[16, 'Standard'], [18, 'Larger'], [20, 'Largest']]) {
      const button = element('button', { type: 'button', 'data-font': String(number), 'aria-pressed': 'false' }, text);
      button.addEventListener('click', () => { save({ fontSize: number }); });
      sizes.append(button);
    }
    size.append(sizes);
    panel.append(size);
    const views = element('fieldset', { 'data-views': '' });
    views.append(element('legend', {}, 'Desktop panes'));
    const choices = element('div', { class: 'choices' });
    for (const [value, text] of [['chats', 'Chats'], ['chat', 'Conversation'], ['panel', 'Side panel']]) {
      const button = element('button', { type: 'button', 'data-view': value, 'aria-pressed': 'false' }, text);
      button.addEventListener('click', () => {
        view = value;
        refresh();
        closePanel();
      });
      choices.append(button);
    }
    views.append(choices);
    views.append(element('p', { 'data-panel-hint': '' }, 'Open a file or artifact with Antigravity’s controls first to use Side panel.'));
    panel.append(views);
    const footer = element('footer');
    footer.append(element('span', { role: 'status', 'aria-live': 'polite' }));
    panel.append(footer);
    panel.addEventListener('cancel', event => { event.preventDefault(); closePanel(); });
    panel.addEventListener('click', event => { if (event.target === panel) {
      const r = panel.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closePanel();
    } });
    shadow.append(sheet, opener, panel);
    document.body.append(ui);
    refresh();
  }

  // Only trusted dashboard -> app-frame messages carrying viewport dimensions.
  if (isFrame) addEventListener('message', event => {
    const height = event.data?.height;
    if (event.source !== parent || event.origin !== DASHBOARD || event.data?.type !== 'agm:viewport:v1'
      || typeof height !== 'number' || !Number.isFinite(height) || height < 120 || height > 10000) return;
    if (height === hostHeight) return;
    hostHeight = height;
    schedule();
  });
  narrow.addEventListener('change', () => { if (!narrow.matches) closePanel(); schedule(); });
  addEventListener('resize', schedule, { passive: true });
  visualViewport?.addEventListener('resize', schedule, { passive: true });
  visualViewport?.addEventListener('scroll', schedule, { passive: true });
  document.addEventListener('click', event => {
    if (!root.hasAttribute('data-agm-active') || !document.querySelector('[data-testid="sidebar-split"]')) return;
    const toggle = event.target.closest?.('[data-testid="sidebar-toggle"]');
    // Follow the native navigation gesture while allowing its own handler.
    // The auxiliary pane uses a different, lowercase accessibility label.
    if (toggle?.getAttribute('aria-label')?.startsWith('Toggle Sidebar')) {
      view = view === 'chats' ? 'chat' : 'chats';
      schedule();
    } else if (view === 'chats' && event.target.closest?.('[data-sidebar-row-id], a[href]')) {
      const sidebar = document.querySelector('[data-testid="sidebar-split"]')?.firstElementChild;
      if (sidebar?.contains(event.target)) { view = 'chat'; schedule(); }
    }
  }, true);
  document.addEventListener('focusin', event => {
    if (!root.hasAttribute('data-agm-active') || !event.target.closest?.('[data-testid="agent-input-box"], [data-testid="side-question-panel"]')) return;
    clearTimeout(focusTimer);
    focusTimer = setTimeout(() => {
      if (document.activeElement !== event.target) return;
      event.target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    }, 250);
  });
  const observer = new MutationObserver(records => {
    if (!records.some(record => [...record.addedNodes, ...record.removedNodes].some(node =>
      node.nodeType === Node.ELEMENT_NODE && node !== ui && node.id !== 'agm-mobile-style'))) return;
    mount();
    schedule();
  });
  observer.observe(root, { childList: true, subtree: true });
  mount();
  refresh();

  if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('Mobile view settings', openPanel);
  if (typeof GM_addValueChangeListener === 'function') GM_addValueChangeListener(key, (_key, _old, value) => {
    preferences = sanitize(value); schedule();
  });
  if (extension) {
    extension.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes[key]) { preferences = sanitize(changes[key].newValue); schedule(); }
    });
    extension.runtime.onMessage.addListener(message => {
      if (message?.type === 'agm:open-settings') { openPanel(); return Promise.resolve({ ok: true }); }
      return undefined;
    });
  }
  (async () => {
    try {
      const saved = typeof GM_getValue === 'function' ? await GM_getValue(key, defaults)
        : extension ? (await extension.storage.local.get(key))[key] : defaults;
      preferences = sanitize(saved);
      refresh();
    } catch { /* Defaults remain usable when storage is unavailable. */ }
  })();
})();

})();
