// Runs before the stylesheet, so a saved theme does not flash on page load.
try {
  document.documentElement.dataset.theme = localStorage.getItem('bd-theme') === 'light' ? 'light' : 'dark';
} catch {
  document.documentElement.dataset.theme = 'dark';
}
