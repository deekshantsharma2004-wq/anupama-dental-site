// Services page: render all 17 services with detail sections from store
(function () {
  const S = window.AStore;
  const esc = S.esc;
  const services = S.getServices();
  const wrap = document.getElementById('servicesList');
  const chips = document.getElementById('svcJump');
  // Treatment photos (exact matches only)
  const photos = {
    'consultation': ['assets/cleaning.jpg', 'Dental check-up and cleaning', 800, 1200],
    'root-canal': ['assets/root-canal.jpg', 'Root canal treatment', 800, 534],
    'whitening': ['assets/whitening.jpg', 'Teeth whitening', 800, 1199],
    'implants': ['assets/implants.jpg', 'Dental implant treatment', 800, 1200],
    'aligners': ['assets/invisalign.jpg', 'Clear aligner trays', 800, 637],
    'kids': ['assets/kids.jpg', 'Kids dental check-up', 800, 1200]
  };
  if (chips) {
    chips.innerHTML = services.map(s => '<a href="#svc-' + esc(s.id) + '">' + esc(s.name) + '</a>').join('');
  }
  if (!wrap) return;
  const cats = ['Dental', 'Facial Aesthetics'];
  wrap.innerHTML = cats.map(cat => {
    const list = services.filter(s => s.cat === cat);
    return '<h2 class="cat-title">' + esc(cat) + '</h2>' + list.map(s => {
      const ph = photos[s.id];
      const img = ph ? '<img class="svc-photo" src="' + ph[0] + '" alt="' + esc(ph[1]) + '" width="' + ph[2] + '" height="' + ph[3] + '" loading="lazy">' : '';
      return '<article class="svc-detail reveal visible" id="svc-' + esc(s.id) + '">' +
        img +
        '<div class="svc-detail-head"><h3>' + esc(s.name) + '</h3><span class="price">' + esc(s.priceText) + '</span></div>' +
        '<p class="svc-desc">' + esc(s.desc) + '</p><p>' + esc(s.detail) + '</p>' +
        '<a class="btn btn-coral" href="book.html?treatment=' + encodeURIComponent(s.name) + '">Book for ' + esc(s.name) + ' →</a>' +
      '</article>';
    }).join('');
  }).join('');
})();
