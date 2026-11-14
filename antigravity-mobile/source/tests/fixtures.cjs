const frame = (native = false) => `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><style>
  :root{--background:#19171f;--foreground:#ebe5f5;--sidebar:#211c29;--border:#43384f;--app-font-scale:1;color-scheme:dark}
  *{box-sizing:border-box}html,body,#root{height:100%;width:100%;margin:0;overflow:hidden}
  body{font:14px/1.5 system-ui;background:var(--background);color:var(--foreground)}
  .h-full{height:100%;width:100%}.h-screen{height:100vh}.w-screen{width:100vw}
  .agy-shell{display:flex;flex-direction:column}.header{height:44px;flex-shrink:0;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px;padding:4px 12px}
  .split{display:flex;flex:1;min-height:0;position:relative;width:100%;height:100%;overflow:hidden}
  .navwrap{position:relative;width:256px;flex-shrink:0;overflow:hidden}
  .navinner{position:absolute;inset:0;width:256px;padding:12px;background:var(--sidebar)}
  .sash{width:1px;background:var(--border);flex-shrink:0}.mainwrap{min-width:300px;flex:1}
  .chatwrap{min-width:300px;flex:1}.panelwrap{width:310px;flex-shrink:0;overflow:hidden}
  .panelinner{position:absolute;right:0;width:310px;background:#231d2b;padding:18px}
  [data-testid=conversation-view]{display:flex;flex-direction:column;overflow-y:auto;height:100%;width:100%;padding:12px;gap:16px}
  [data-testid=agent-input-box]{margin-top:auto;border:1px solid #67547e;border-radius:16px;padding:8px;background:#292132}
  [data-lexical-editor]{min-height:32px;outline:none;font-size:12px}.tools{display:flex;justify-content:space-between;gap:4px;padding-top:6px}
  button{min-width:28px;height:28px;border:1px solid #554764;border-radius:8px;background:#33273e;color:inherit;font:12px system-ui;cursor:pointer}
  nav button{display:block;width:100%;margin-bottom:8px;text-align:start;padding-inline:8px}
  [data-markdown-root]{font-size:12px;line-height:1.4;max-width:100%}pre{white-space:pre;width:100%;background:#211c29;padding:12px;border-radius:12px;margin:0}
  table{border-collapse:collapse}td{white-space:nowrap;padding:8px;border:1px solid #45374e}
  [role=menu]{width:480px;min-width:480px;background:#33273e;padding:8px}
  [data-testid=mobile-layout]{height:100%;display:flex;flex-direction:column}
  .send{background:#c7b3fa;color:#2a1a3b;padding-inline:14px}.badge{color:#c7b3fa;font-size:11px;letter-spacing:1px}.native-content{flex:1;min-height:0}
</style></head><body><div id="root">
<div class="agy-shell h-screen w-screen">
${native ? '<div data-testid="mobile-layout"><header class="header"><button aria-label="Back">←</button>Native mobile layout</header><div class="native-content">' : `
<header class="header"><button data-testid="sidebar-toggle" aria-label="Toggle Sidebar">☰</button><span>My workspace</span></header>
<div class="split" data-testid="sidebar-split" data-split-root="true">
  <div class="navwrap"><div class="h-full navinner"><nav data-testid="sidebar-navigation-items"><h2>Conversations</h2><button data-sidebar-row-id="fixture-current">Current conversation</button><button data-sidebar-row-id="fixture-another">Another conversation</button><button>Settings</button></nav></div></div>
  <div class="sash" data-split-sash="true"></div><div class="mainwrap"><div class="split" data-testid="aux-pane-split" data-split-root="true"><div class="chatwrap">`}
<div data-testid="conversation-view" data-cascade-id="synthetic-test-only">
  <span class="badge">LOCAL LAYOUT FIXTURE · SYNTHETIC CONTENT</span>
  <h2>Plan a mobile interface</h2>
  <div data-testid="user-message-content">Make the conversation readable on my phone.</div>
  <div data-markdown-root><p>Keep long messages readable, with a comfortable line height and controls you can tap.</p><p>${'long_word_'.repeat(14)}</p>
  <pre><code>const readable = "${'horizontal code scrolling '.repeat(8)}";</code></pre><p>Wide tables scroll within the conversation:</p>
  <table><tbody><tr><td>Feature</td><td>Small screen behavior</td><td>Preserve original controls</td></tr><tr><td>Composer</td><td>Keep the draft when switching panes</td><td>Yes</td></tr></tbody></table></div>
  <div data-testid="agent-input-box"><div data-lexical-editor="true" contenteditable="true" role="textbox" aria-label="Message">My unsent draft stays here</div><div class="tools" data-testid="input-box-bottom-toolbar"><button aria-label="Attach">＋</button><button>Your model ⌄</button><button class="send">Send ↑</button></div></div>
</div>
${native ? '</div></div>' : `</div><div class="sash" data-split-sash="true"></div><div class="panelwrap"><div class="h-full panelinner" data-side-panel-open="true"><h2>Implementation plan</h2><p>Review this artifact using the original controls.</p><button>Review</button></div></div></div></div></div>`}
</div></div></body></html>`;

const dashboard = `<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>
html,body{margin:0;height:100%;background:#19171f;overflow:hidden}ga-root{height:100vh;display:block}ga-remote-control{display:block;height:100%}.app-container{display:flex;flex-direction:column;height:100%}.iframe-panel{flex:1;position:relative}.iframe-panel iframe{border:0;display:block;width:100%;height:100%}
</style></head><body><ga-root><ga-remote-control><div class="app-container"><div class="iframe-panel"><iframe title="Antigravity Remote Control" src="https://antigravity.static.usercontent.goog/web/2.31.0/?iframe=true"></iframe></div></div></ga-remote-control></ga-root></body></html>`;

module.exports = { frame, dashboard };
