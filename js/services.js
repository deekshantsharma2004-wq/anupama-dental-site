// Services page: render all 17 services with detail sections from store
(function () {
  const S = window.AStore;
  const services = S.getServices();
  const wrap = document.getElementById('servicesList');
  const chips = document.getElementById('svcJump');
  if (chips) {
    chips.innerHTML = services.map(s => '<a href="#svc-' + s.id + '">' + s.name + '</a>').join('');
  }
  if (!wrap) return;
  const cats = ['Dental', 'Facial Aesthetics'];
  wrap.innerHTML = cats.map(cat => {
    const list = services.filter(s => s.cat === cat);
    return '<h2 class="cat-title">' + cat + '</h2>' + list.map(s =>
      '<article class="svc-detail reveal visible" id="svc-' + s.id + '">' +
        '<div class="svc-detail-head"><h3>' + s.name + '</h3><span class="price">' + s.priceText + '</span></div>' +
        '<p class="svc-desc">' + s.desc + '</p><p>' + s.detail + '</p>' +
        '<a class="btn btn-coral" href="book.html?treatment=' + encodeURIComponent(s.name) + '">Book for ' + s.name + ' →</a>' +
      '</article>'
    ).join('');
  }).join('');
})();
