(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice = 'auto';

  function apply() {
    root.dataset.theme = choice === 'auto' ? (system.matches ? 'dark' : 'light') : choice;
  }

  function restore() {
    try {
      const saved = localStorage.getItem('theme');
      choice = ['dark', 'light'].includes(saved) ? saved : 'auto';
    } catch { /* Keep the current choice if browser storage is disabled. */ }
    apply();
    const menu = document.getElementById('theme');
    if (menu) menu.value = choice;
  }

  restore();
  system.addEventListener('change', apply);
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (!event.key || event.key === 'theme') restore();
  });
  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('theme');
    menu.value = choice;
    menu.hidden = false;
    menu.addEventListener('change', () => {
      choice = menu.value;
      apply();
      try { localStorage.setItem('theme', choice); } catch { /* Session only. */ }
    });
  });
})();
