(() => {
  const box = document.getElementById('archive-lookup');
  if (!box) return;
  const items = JSON.parse(box.dataset.items);
  const input = document.getElementById('archive-digest');
  const answer = document.getElementById('archive-answer');
  const check = () => {
    const digest = input.value.trim().toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(digest)) {
      answer.textContent = 'Enter a SHA-256 checksum of exactly 64 hexadecimal characters.';
      return;
    }
    const found = items.filter(item => item[0] === digest);
    answer.textContent = found.length
      ? found.map(([, release, name, size]) => `Checksum match · ${release} · ${name} · ${size.toLocaleString('en-US')} bytes`).join(' / ')
      : 'No entry matches this checksum. Check the file version and compare its size.';
  };
  document.getElementById('archive-find').addEventListener('click', check);
  input.addEventListener('input', () => { answer.textContent = ''; });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) check(); });
  box.hidden = false;
})();
