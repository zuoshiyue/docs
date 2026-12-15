(function () {
  var KEY = 'docs.theme';
  var root = document.documentElement;
  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function apply(mode) {
    root.setAttribute('data-theme', mode);
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    if (window.$docsify) {
      window.$docsify.themeColor = mode === 'light' ? '#5b6cff' : '#7c8cff';
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'light' ? '#f4f6fb' : '#07090f');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      apply(current() === 'dark' ? 'light' : 'dark');
    });
    apply(current());
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 't' && e.target === document.body) {
      apply(current() === 'dark' ? 'light' : 'dark');
    }
  });
})();
