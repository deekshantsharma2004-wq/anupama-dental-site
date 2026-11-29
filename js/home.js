// Home: render service cards + blog preview from store (admin edits reflect here)
(function () {
  const S = window.AStore;
  const esc = S.esc;
  const icons = {
    'consultation': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 7c-5-3-11-2-14 2-3 4-1.4 10 0 15 1.1 4.4 1.7 9.6 2.8 13.7.8 3.1 3.4 3.7 4.5.8 1.2-3.1 2-6.8 6.7-6.8s5.5 3.7 6.7 6.8c1.1 2.9 3.7 2.3 4.5-.8 1.1-4.1 1.7-9.3 2.8-13.7 1.4-5 3-11 0-15C35 5 29 4 24 7z" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',
    'root-canal': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6c-5-3-11-2-14 2-3 4-1.4 10 0 15 1.1 4.4 1.7 9.6 2.8 13.7.8 3.1 3.4 3.7 4.5.8 1.2-3.1 2-6.8 6.7-6.8s5.5 3.7 6.7 6.8c1.1 2.9 3.7 2.3 4.5-.8 1.1-4.1 1.7-9.3 2.8-13.7 1.4-5 3-11 0-15C35 4 29 3 24 6z" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M24 14v14M24 28c-2 3-4 5-6 7M24 28c2 3 4 5 6 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'smile-designing': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 18c4 10 10 15 14 15s10-5 14-15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M14 14l2 4M24 12v5M34 14l-2 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'implants': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 8h16l-2 8H18zM19 20h10M20 26h8M21 32h6M22 38h4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'aligners': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 20c6-6 12-9 16-9s10 3 16 9c-2 9-8 14-16 14S10 29 8 20z" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 20v6M24 18v8M32 20v6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'kids': '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l4.5 10 11 1-8 7.5 2 11L24 30l-9.5 5.5 2-11-8-7.5 11-1z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>'
  };
  const featured = ['consultation', 'root-canal', 'smile-designing', 'implants', 'aligners', 'kids'];
  const services = S.getServices();
  const row = document.getElementById('svcRow');
  if (row) {
    row.innerHTML = featured.map(id => {
      const s = services.find(x => x.id === id);
      if (!s) return '';
      return '<article class="svc reveal visible"><span class="svc-ico">' + (icons[id] || icons['consultation']) + '</span><h3>' + esc(s.name) + '</h3><p>' + esc(s.desc) + '</p><span class="price">' + esc(s.priceText) + '</span></article>';
    }).join('');
  }
  const chips = document.getElementById('svcChips');
  if (chips) {
    chips.innerHTML = services.filter(s => featured.indexOf(s.id) === -1).map(s => '<li>' + esc(s.name) + '</li>').join('');
  }
  const blog = document.getElementById('blogPreview');
  if (blog) {
    const arts = S.getArticles().filter(a => a.published !== false).slice(0, 3);
    blog.innerHTML = arts.map(a =>
      '<article class="card reveal visible"><h3>' + esc(a.title) + '</h3><p>' + esc(a.excerpt) + '</p><a class="price" href="article.html?id=' + encodeURIComponent(a.id) + '">Read article →</a></article>'
    ).join('');
  }
})();
