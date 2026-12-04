document.querySelectorAll('[data-copy-order]').forEach((button) => {
  button.addEventListener('click', async () => {
    const code = document.getElementById('sample-order');
    const status = document.getElementById('copy-status');
    if (!code || !status) return;
    const selectText = () => {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Order selected. Press Command+C or Ctrl+C to copy.';
    };
    try {
      if (!navigator.clipboard || !window.isSecureContext) { selectText(); return; }
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = 'Order copied.';
    } catch { selectText(); }
  });
});
