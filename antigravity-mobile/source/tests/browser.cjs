// Offline behavior checks against synthetic DOM using verified public hooks.
// This does not simulate Google's services, authentication, or agent responses.
const assert = require('node:assert/strict');
const { readFileSync, mkdirSync, existsSync } = require('node:fs');
const path = require('node:path');
const { firefox } = require('playwright');
const { frame: frameHTML, dashboard } = require('./fixtures.cjs');
const root = path.resolve(__dirname, '..');
const script = readFileSync(path.join(root, 'extension/content.js'), 'utf8');
const FRAME = 'https://antigravity.static.usercontent.goog/web/2.31.0/';
const DASHBOARD = 'https://antigravity.google.com/';
const screenshotDir = path.join(root, 'artifacts');
mkdirSync(screenshotDir, { recursive: true });

async function main() {
  const browser = await firefox.launch({ headless: true });
  const failures = [];
  let passed = 0;
  async function check(name, task) {
    try { await task(); console.log(`PASS ${name}`); passed++; }
    catch (error) { failures.push({ name, message: error.stack }); console.error(`FAIL ${name}: ${error.message}`); }
  }
  async function setup(width = 390, native = false) {
    const context = await browser.newContext({ viewport: { width, height: 844 } });
    await context.route('**/*', route => route.fulfill({ contentType: 'text/html', body:
      route.request().url().startsWith(DASHBOARD) ? dashboard : frameHTML(native) }));
    // Mimic userscript storage, not page localStorage. Each document has its
    // own synthetic test storage; real cross-frame sync is supplied by the manager.
    await context.addInitScript(() => {
      const saved = {};
      window.GM_getValue = (key, fallback) => saved[key] || fallback;
      window.GM_setValue = (key, value) => { saved[key] = value; };
      window.GM_registerMenuCommand = (_title, callback) => { window.testOpenSettings = callback; };
    });
    await context.addInitScript({ content: script });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(FRAME);
    await page.waitForSelector('html[data-agm-active], html:not([data-agm-active]) #agm-mobile-tools', { state: 'attached' });
    await page.waitForFunction(() => !!document.getElementById('agm-mobile-tools')?.shadowRoot);
    return { context, page, errors };
  }
  async function tools(page) { await page.locator('#agm-mobile-tools #handle').click(); }

  try {
    for (const width of [320, 360, 390, 430, 640, 768, 820]) {
      await check(`desktop split fallback fits ${width}px`, async () => {
        const { context, page, errors } = await setup(width);
        try {
          const result = await page.evaluate(() => {
            const chat = document.querySelector('[data-testid="conversation-view"]');
            const box = chat.getBoundingClientRect();
            const text = getComputedStyle(document.querySelector('[data-markdown-root]'));
            return { width: innerWidth, scroll: document.documentElement.scrollWidth,
              chatLeft: box.left, chatWidth: box.width, font: text.fontSize,
              targets: [...document.querySelectorAll('[data-testid="agent-input-box"] button')].map(b => b.getBoundingClientRect().height) };
          });
          assert(result.scroll <= width + 1, JSON.stringify(result));
          assert(result.chatWidth >= width - 2, JSON.stringify(result));
          assert.equal(result.font, '16px');
          assert(result.targets.every(height => height >= 44), JSON.stringify(result));
          assert.deepEqual(errors, []);
          if (width === 390) await page.screenshot({ path: path.join(screenshotDir, 'firefox-mobile-layout.png') });
        } finally { await context.close(); }
      });
    }
    await check('native mobile layout retains its own navigation', async () => {
      const { context, page } = await setup(390, true);
      try {
        assert.equal(await page.locator('[data-testid="mobile-layout"]').count(), 1);
        await tools(page);
        await page.getByRole('button', { name: 'Larger', exact: true }).click();
        assert.equal(await page.locator('[data-markdown-root]').evaluate(n => getComputedStyle(n).fontSize), '18px');
        assert(await page.locator('#agm-mobile-tools [data-views]').isHidden());
      } finally { await context.close(); }
    });
    await check('settings, pane navigation, and original layout preserve drafts', async () => {
      const { context, page } = await setup();
      try {
        const draft = page.getByRole('textbox', { name: 'Message' });
        await draft.fill('Do not lose this unsent draft ✨');
        await tools(page);
        await page.getByRole('button', { name: 'Largest', exact: true }).click();
        assert.equal(await page.locator('[data-markdown-root]').evaluate(n => getComputedStyle(n).fontSize), '20px');
        await page.getByRole('button', { name: 'Chats', exact: true }).click();
        assert.equal(await page.locator('html').getAttribute('data-agm-view'), 'chats');
        assert(await page.getByRole('navigation').isVisible());
        await tools(page);
        await page.getByRole('button', { name: 'Side panel', exact: true }).click();
        const panel = await page.locator('[data-side-panel-open]').boundingBox();
        assert(panel.x >= -1 && panel.width >= 388, JSON.stringify(panel));
        await tools(page);
        await page.getByRole('button', { name: 'Conversation', exact: true }).click();
        assert.equal(await draft.textContent(), 'Do not lose this unsent draft ✨');
        await tools(page);
        await page.getByRole('checkbox', { name: 'Improve mobile layout' }).uncheck();
        assert.equal(await page.locator('html').getAttribute('data-agm-active'), null);
        assert.equal(await page.locator('[data-markdown-root]').evaluate(n => getComputedStyle(n).fontSize), '12px');
        assert.equal(await draft.textContent(), 'Do not lose this unsent draft ✨');
        await page.getByRole('checkbox', { name: 'Improve mobile layout' }).check();
        await page.getByRole('button', { name: 'Close settings' }).click();
        assert.equal(await draft.textContent(), 'Do not lose this unsent draft ✨');
      } finally { await context.close(); }
    });
    await check('native sidebar toggle and conversation selection still navigate', async () => {
      const { context, page } = await setup();
      try {
        await page.getByRole('button', { name: 'Toggle Sidebar', exact: true }).click();
        await page.waitForFunction(() => document.documentElement.dataset.agmView === 'chats');
        await page.getByRole('button', { name: 'Another conversation', exact: true }).click();
        await page.waitForFunction(() => document.documentElement.dataset.agmView === 'chat');
        await page.locator('[data-side-panel-open]').evaluate(n => n.setAttribute('data-side-panel-open', 'false'));
        await tools(page);
        assert(await page.getByRole('button', { name: 'Side panel', exact: true }).isDisabled());
      } finally { await context.close(); }
    });
    await check('hidden shortcut can be recovered from the userscript menu', async () => {
      const { context, page } = await setup();
      try {
        await tools(page);
        await page.getByRole('checkbox', { name: 'Show the Aa shortcut' }).uncheck();
        await page.getByRole('button', { name: 'Close settings' }).click();
        assert(await page.locator('#agm-mobile-tools #handle').isHidden());
        await page.evaluate(() => window.testOpenSettings());
        await page.getByRole('checkbox', { name: 'Show the Aa shortcut' }).check();
        assert(await page.locator('#agm-mobile-tools #handle').isVisible());
      } finally { await context.close(); }
    });
    await check('desktop sizing restores automatically at 1280px', async () => {
      const { context, page } = await setup();
      try {
        await page.setViewportSize({ width: 1280, height: 844 });
        await page.waitForFunction(() => !document.documentElement.hasAttribute('data-agm-active'));
        assert(await page.locator('#agm-mobile-tools').isHidden());
        assert.equal(await page.locator('[data-markdown-root]').evaluate(n => getComputedStyle(n).fontSize), '12px');
      } finally { await context.close(); }
    });
    await check('wide menus fit; long code scrolls without wrapping', async () => {
      const { context, page } = await setup(320);
      try {
        await page.evaluate(() => {
          const menu = document.createElement('div'); menu.setAttribute('role', 'menu');
          menu.textContent = 'Settings'; document.body.append(menu);
        });
        const menu = await page.getByRole('menu').boundingBox();
        assert(menu.width <= 296, JSON.stringify(menu));
        const pre = await page.locator('pre').evaluate(n => ({ width: n.clientWidth, scroll: n.scrollWidth, wrap: getComputedStyle(n).whiteSpace }));
        assert(pre.scroll > pre.width);
        assert.equal(pre.wrap, 'pre');
      } finally { await context.close(); }
    });
    await check('SPA DOM replacement keeps one settings shortcut', async () => {
      const { context, page } = await setup();
      try {
        await page.evaluate(() => { const root = document.getElementById('root'); const clone = root.cloneNode(true); root.replaceWith(clone); });
        await page.waitForFunction(() => document.querySelectorAll('#agm-mobile-tools').length === 1);
        assert.equal(await page.locator('[data-markdown-root]').evaluate(n => getComputedStyle(n).fontSize), '16px');
      } finally { await context.close(); }
    });
    await check('both origins are patched; parent viewport reaches only the app frame', async () => {
      const { context, page, errors } = await setup();
      try {
        await page.goto(DASHBOARD);
        const iframe = page.frameLocator('iframe');
        await iframe.locator('html[data-agm-active]').waitFor({ state: 'attached' });
        assert(await page.locator('#agm-mobile-tools').isHidden());
        assert.equal(await iframe.locator('#agm-mobile-tools').count(), 1);
        await page.evaluate(() => {
          const frame = document.querySelector('iframe');
          frame.contentWindow.postMessage({ type: 'agm:viewport:v1', height: 450 }, 'https://antigravity.static.usercontent.goog');
        });
        await iframe.locator('html').evaluate(n => new Promise(resolve => {
          const wait = () => n.style.getPropertyValue('--agm-height') === '450px' ? resolve() : requestAnimationFrame(wait); wait();
        }));
        assert.equal(await iframe.locator('#root').evaluate(n => n.getBoundingClientRect().height), 450);
        // Real postMessage calls: a frame-origin message is not accepted as
        // dashboard-origin, and the dashboard cannot send an invalid height.
        await iframe.locator('html').evaluate(() => {
          window.postMessage({ type: 'agm:viewport:v1', height: 300 }, location.origin);
        });
        await page.evaluate(() => {
          document.querySelector('iframe').contentWindow.postMessage({ type: 'agm:viewport:v1', height: -1 },
            'https://antigravity.static.usercontent.goog');
        });
        assert.equal(await iframe.locator('#root').evaluate(n => n.getBoundingClientRect().height), 450);
        assert.deepEqual(errors, []);
      } finally { await context.close(); }
    });
    await check('script stays inactive on non-Antigravity origins', async () => {
      const { context, page } = await setup();
      try {
        await page.goto('https://accounts.google.com/');
        assert.equal(await page.locator('#agm-mobile-style, #agm-mobile-tools').count(), 0);
        assert.equal(await page.locator('html').getAttribute('data-agm-active'), null);
      } finally { await context.close(); }
    });
    for (const width of [320, 390, 1280]) {
      await check(`installer fits ${width}px and downloads source`, async () => {
        const context = await browser.newContext({ viewport: { width, height: 900 } });
        try {
          const base = 'https://wpv-chan.github.io/antigravity-mobile/';
          await context.route('**/*', route => {
            const url = new URL(route.request().url());
            const name = url.pathname.slice('/antigravity-mobile/'.length) || 'index.html';
            const file = path.join(root, 'site', name);
            const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.svg': 'image/svg+xml' };
            return route.fulfill({ status: existsSync(file) ? 200 : 404,
              contentType: types[path.extname(file)] || 'text/plain', body: existsSync(file) ? readFileSync(file) : 'Not found' });
          });
          const page = await context.newPage();
          await page.goto(base);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          assert(overflow <= 1, `Installer overflows by ${overflow}px`);
          assert.equal(await page.locator('.install-script').getAttribute('href'), 'antigravity-mobile.user.js');
          if (width === 390 || width === 1280) await page.screenshot({ path: path.join(screenshotDir, `installer-${width}.png`), fullPage: true });
          await page.getByText('Can I inspect or change the code?', { exact: true }).click();
          const downloadReady = page.waitForEvent('download');
          await page.getByRole('button', { name: 'Download complete source ZIP' }).click();
          const download = await downloadReady;
          const bytes = readFileSync(await download.path());
          assert.equal(bytes.subarray(0, 4).toString('hex'), '504b0304');
        } finally { await context.close(); }
      });
    }
  } finally { await browser.close(); }
  console.log(`\n${passed} passed; ${failures.length} failed. Firefox synthetic-layout checks only.`);
  if (failures.length) { for (const failure of failures) console.error(failure.message); process.exitCode = 1; }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
