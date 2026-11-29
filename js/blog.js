// Blog list + article reader (from store; admin edits reflect here)
(function () {
  const S = window.AStore;
  const list = document.getElementById('blogList');
  if (list) {
    const arts = S.getArticles().filter(a => a.published !== false);
    list.innerHTML = arts.length ? arts.map(a =>
      '<article class="card reveal visible"><p class="art-date">' + a.date + '</p><h3>' + a.title + '</h3><p>' + a.excerpt + '</p><a class="price" href="article.html?id=' + a.id + '">Read article →</a></article>'
    ).join('') : '<p>No articles yet.</p>';
  }
  const art = document.getElementById('articleBody');
  if (art) {
    const id = new URLSearchParams(location.search).get('id');
    const a = S.getArticles().find(x => x.id === id);
    if (!a) { art.innerHTML = '<p>Article not found. <a href="blog.html">Back to blog</a></p>'; return; }
    document.title = a.title + ' — Dr Anupama\'s Dental & Facial Aesthetics';
    const paras = a.body.split(/\n\n+/).map(p => '<p>' + p + '</p>').join('');
    art.innerHTML = '<p class="art-date">' + a.date + '</p><h1>' + a.title + '</h1>' + paras +
      '<div class="art-cta"><p>Have a question about your teeth or skin?</p><a class="btn btn-coral" href="book.html">Book a consultation →</a></div>';
  }
})();
