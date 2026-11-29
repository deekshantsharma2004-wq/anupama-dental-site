// Blog list + article reader (from store; admin edits reflect here)
(function () {
  const S = window.AStore;
  const esc = S.esc;
  const list = document.getElementById('blogList');
  if (list) {
    const arts = S.getArticles().filter(a => a.published !== false);
    list.innerHTML = arts.length ? arts.map(a =>
      '<article class="card reveal visible"><p class="art-date">' + esc(S.fmtDate(a.date)) + '</p><h3>' + esc(a.title) + '</h3><p>' + esc(a.excerpt) + '</p><a class="price" href="article.html?id=' + encodeURIComponent(a.id) + '">Read article →</a></article>'
    ).join('') : '<p>No articles yet.</p>';
  }
  const art = document.getElementById('articleBody');
  if (art) {
    const id = new URLSearchParams(location.search).get('id');
    const a = S.getArticles().find(x => x.id === id);
    const titleEl = document.getElementById('artTitle');
    const dateEl = document.getElementById('artDate');
    const textEl = document.getElementById('artText');
    if (!a) {
      if (titleEl) titleEl.textContent = 'Article not found';
      if (textEl) textEl.innerHTML = '<p>This article does not exist. <a href="blog.html">Back to blog</a></p>';
      return;
    }
    document.title = a.title + ' — Dr Anupama\'s Dental & Facial Aesthetics';
    if (titleEl) titleEl.textContent = a.title;
    if (dateEl) dateEl.textContent = S.fmtDate(a.date);
    const paras = a.body.split(/\n\n+/).map(p => '<p>' + esc(p) + '</p>').join('');
    if (textEl) textEl.innerHTML = paras +
      '<div class="art-cta"><p>Have a question about your teeth or skin?</p><a class="btn btn-coral" href="book.html">Book a consultation →</a></div>';
    // Article structured data
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Article',
      headline: a.title, description: a.excerpt, datePublished: a.date,
      author: { '@type': 'Person', name: 'Dr. Anupama Soni' }
    });
    document.head.appendChild(ld);
  }
})();
