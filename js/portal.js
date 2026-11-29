// Patient portal: enter mobile → see own bookings (localStorage demo)
(function () {
  const S = window.AStore;
  const esc = S.esc;
  const form = document.getElementById('portalForm');
  const out = document.getElementById('portalOut');
  if (!form) return;

  function render() {
    const mob = document.getElementById('portalMobile').value.trim();
    const mine = S.getBookings().filter(b => b.mobile === mob)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    if (!mine.length) {
      out.innerHTML = '<div class="panel"><h3>No bookings found</h3><p>No bookings for mobile <strong>' + esc(mob) + '</strong> on this device. Bookings made on this website appear here. <a href="book.html">Book an appointment →</a></p></div>';
      return;
    }
    out.innerHTML = '<h3>Your bookings (' + mine.length + ')</h3>' + mine.map(b =>
      '<div class="bk-card"><div><strong>' + esc(b.treatment) + '</strong>' + (b.sample ? ' <span class="badge sample">Sample</span>' : '') + '<br><span>' + esc(S.fmtDate(b.date)) + ' · ' + S.fmtTime(b.time) + '</span><br><small>ID: ' + esc(b.id) + '</small></div>' +
      '<div class="bk-side"><span class="badge st-' + esc(b.status.toLowerCase()) + '">' + esc(b.status) + '</span>' +
      (b.status !== 'Cancelled' && b.status !== 'Completed' ? '<button class="btn btn-ghost btn-sm" data-cancel="' + esc(b.id) + '">Cancel</button>' : '') +
      '</div></div>'
    ).join('');
  }

  form.addEventListener('submit', (ev) => { ev.preventDefault(); render(); });
  out.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cancel]'); if (!btn) return;
    if (!confirm('Cancel this booking?')) return;
    const all = S.getBookings();
    const bk = all.find(b => b.id === btn.dataset.cancel);
    if (bk) { bk.status = 'Cancelled'; S.saveBookings(all); }
    render();
  });
})();
