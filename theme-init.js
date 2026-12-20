(function () {
  var saved = null;
  try {
    saved = localStorage.getItem('mka-theme');
  } catch (e) {
    saved = null;
  }
  document.documentElement.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
})();
