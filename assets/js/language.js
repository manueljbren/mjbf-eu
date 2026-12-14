(() => {
  const url = new URL(location.href);
  const current = document.documentElement.lang;
  const choice = url.searchParams.get('lang');
  let saved;
  try {
    if (choice === current) localStorage.setItem('language', current);
    saved = localStorage.getItem('language');
  } catch {
    // The explicit language links also work without storage.
  }
  if (choice === current) {
    if (saved === current) {
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    return;
  }
  // An explicit /es/ URL always opens the Spanish translation.
  if (current === 'es') return;
  const spanish = /^es(-|$)/i.test(navigator.language);
  if (saved === 'es' || (!saved && spanish)) {
    url.pathname = '/es' + url.pathname;
    location.replace(url);
  }
})();
