# Antigravity Mobile View

A local Firefox layout patch for `https://antigravity.google.com/` and its cross-origin app frame at `https://antigravity.static.usercontent.goog/web/*`. Independent of Google.

## Install on Firefox for Android

1. Install [Violentmonkey from Mozilla](https://addons.mozilla.org/en-US/firefox/addon/violentmonkey/).
2. Open [the mobile-view userscript](https://wpv-chan.github.io/antigravity-mobile/antigravity-mobile.user.js) and confirm installation in Violentmonkey.
3. Reload Antigravity. Keep Firefox's **Desktop site** switch off. Tap **Aa** to choose 16, 18, or 20 px reading text, switch supported desktop panes, or turn the patch off.

If the userscript link displays code, install Violentmonkey first, then reopen the link. Both dashboard and app-frame matches must remain enabled. Firefox for iOS does not support this extension installation route.

If Aa is hidden, open Violentmonkey's menu for the page and choose **Mobile view settings**. Disable the script there to remove all injected UI, or turn off **Improve mobile layout** to restore original site styles.

## What changes

- Reading size, composer controls, touch targets, narrow menus, and horizontal code/table scrolling.
- A visual-viewport-aware height for the dashboard and the separate app frame, including a validated viewport message between the two origins.
- Recent desktop split layouts show one pane at a time; choose Chats, Conversation, or Side panel in Aa settings. Open artifacts through Google's existing controls first. Native mobile layouts retain their navigation.
- Wider desktop viewports (over 820 CSS pixels) retain original site styles.

The patch never submits prompts, approves tools, changes models, rewrites conversation content, or changes Google account authentication. It has no analytics or network calls. It stores only `enabled`, `fontSize`, and `showHandle` in extension/userscript storage. Userscript update checks are performed by Violentmonkey, separately from the patch.

## Verification and limits

This is **beta 0.1.0**, built from publicly served Antigravity assets inspected on 2026-11-14:

- The dashboard's `ga-root`, `ga-remote-control`, and `.iframe-panel` hooks.
- Public app bundle `https://antigravity.static.usercontent.goog/web/2.31.0/main.js`: `mobile-layout`, `sidebar-split`, `aux-pane-split`, `conversation-view`, `agent-input-box`, and `data-markdown-root`.
- The older `1.0.20260910010023` bundle retains conversation/composer hooks but lacks the recent split hooks. Typography improvements apply; its split layout is not adapted.

No Google source bundle, third-party wrapper code, account cookie, or conversation is included in the distribution. The installation-page phone illustration is illustrative, not a screenshot of an authenticated workspace.

Automated checks use Firefox with synthetic DOM fixtures reflecting those public hooks. They cover narrow widths, desktop fallback, touch targets, editable drafts, disabling/restoring styles, settings persistence, dynamic DOM replacement, and cross-origin frame messaging. These are **not authenticated end-to-end tests**. A real Google session and Android software keyboard have not been verified here. App updates may change hooks. If something breaks, turn the patch off using Aa or disable it in Violentmonkey.

## Build

Node.js 20+ and Python 3 are required. No install is needed to build.

```sh
npm run check
npm run build
```

Generated output:

- `site/antigravity-mobile.user.js`: self-contained userscript, including CSS.
- `extension/content.js`: the same content script for the standalone add-on.
- `artifacts/antigravity-mobile-extension-unsigned.zip`: unsigned extension source.
- `artifacts/antigravity-mobile-source.zip`: readable source and verification files.
- `site/`: buildless GitHub Pages installation page, downloadable archives (base64 encoded for static transport), and a readable copy of the source.

`src/mobile.css` and `src/mobile.js` are the editable sources. Run the build after edits; generated copies should not be edited directly. The host URL is configured in `scripts/build.mjs`.

## Firefox checks

```sh
npm install
npx playwright install firefox
npm test
```

Optional: set `PLAYWRIGHT_BROWSERS_PATH` for a browser cache in a custom location. Layout checks run with local fixtures; they do not connect to Google or require an account.

## Standalone Firefox extension

On Firefox desktop, open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `extension/manifest.json` after building. Temporary installs disappear when Firefox restarts. This source package is not signed and is not an installable release for regular Firefox for Android.

For permanent installation, submit the `extension` package to Mozilla for signing. [Mozilla's signing and distribution guide](https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/) describes listed and unlisted signing. An AMO account/API credential is not bundled. Do not disable signature verification. The Violentmonkey route uses its already signed extension.

## GitHub Pages

Publish only the contents of `site/` at `/antigravity-mobile/` in the existing Pages repository. No proxy, server, API key, or Google login is hosted on Pages. The actual app remains at Google's origin.

## License

MIT. Google and Antigravity names belong to their respective owners.
