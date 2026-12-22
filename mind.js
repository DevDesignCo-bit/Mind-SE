document.querySelector('[data-close-notice]')?.addEventListener('click', event => {
  event.currentTarget.closest('.training-notice').hidden = true;
});
