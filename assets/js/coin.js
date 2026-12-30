(() => {
  const button = document.querySelector('.coin');
  function showLogo(visible) {
    button.classList.toggle('flipped', visible);
    button.title = visible ? button.dataset.photo : button.dataset.logo;
    button.setAttribute('aria-label', button.title);
  }
  showLogo(false);
  button.addEventListener('click', () => showLogo(!button.classList.contains('flipped')));
  button.disabled = false;
})();
