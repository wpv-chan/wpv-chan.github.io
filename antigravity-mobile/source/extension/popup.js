document.getElementById('settings').addEventListener('click', async () => {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  try {
    await browser.tabs.sendMessage(tab.id, { type: 'agm:open-settings' });
    window.close();
  } catch {
    document.getElementById('status').textContent = 'Open antigravity.google.com and reload it first.';
  }
});
