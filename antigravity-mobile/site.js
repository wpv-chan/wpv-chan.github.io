for (const button of document.querySelectorAll('[data-download]')) {
  button.addEventListener('click', async () => {
    const status = button.nextElementSibling;
    button.disabled = true;
    status.textContent = 'Preparing download…';
    try {
      const name = button.dataset.download;
      const response = await fetch(`${name}.zip.b64`);
      if (!response.ok) throw new Error('Download is not available.');
      const bytes = Uint8Array.from(atob((await response.text()).trim()), c => c.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/zip' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `antigravity-mobile-${name}.zip`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      status.textContent = 'Download ready.';
    } catch {
      status.textContent = 'Could not download. Please try again or use the source link.';
    } finally {
      button.disabled = false;
    }
  });
}
