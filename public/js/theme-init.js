(function () {
  try {
    const saved = localStorage.getItem('tb_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();