// Legacy Wix paths (Mission 016 audit) → closest current page. GitHub Pages serves 404.html for unknown paths and has
// no server-side redirects, so the 404 page forwards these few known paths. Everything else stays a normal 404.
(function () {
  // Only on the root (Spanish) 404 page, which GitHub Pages serves for every miss; never on /en/404.html itself.
  if (document.documentElement.lang !== 'es') return;
  var map = { '/servicios': '/creative/', '/proyectos': '/artistas/', '/m\u00fasica': '/catalogo/', '/musica': '/catalogo/', '/videos': '/', '/blog': '/editorial/' };
  var p;
  try { p = decodeURIComponent(location.pathname).replace(/\/+$/, '').toLowerCase(); } catch { return; }
  var to = map[p] || (p.indexOf('/blog/') === 0 ? '/editorial/' : null);
  // GitHub Pages serves the Spanish root 404.html for every miss: English misses get the English 404 page.
  if (!to && p.indexOf('/en/') === 0) to = '/en/404.html';
  if (to) location.replace(to);
})();
