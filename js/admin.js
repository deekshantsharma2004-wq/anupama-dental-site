// Admin demo CRM (localStorage only). Demo login password: admin123
(function () {
  const S = window.AStore;
  const loginBox = document.getElementById('loginBox');
  const app = document.getElementById('adminApp');

  function isLogged() { return sessionStorage.getItem('anupama_admin') === '1'; }
  function showApp() { loginBox.hidden = true; app.hidden = false; renderAll(); }
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const pw = document.getElementById('loginPw').value;
    if (pw === 'admin123') { sessionStorage.setItem('anupama_admin', '1'); showApp(); }
    else document.getElementById('loginErr').hidden = false;
  });
  document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('anupama_admin'); location.reload();
  });
  if (isLogged()) showApp();

  // Tabs
  document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('.tab-pane').forEach(p => { p.hidden = p.dataset.pane !== b.dataset.tab; });
  }));

  const esc = S.esc; // full escape incl. quotes (attribute-safe)

  function renderAll() { renderDash(); renderAppts(); renderPatients(); renderLeads(); renderServices(); renderBlog(); renderSettings(); }

  function renderDash() {
    const bk = S.getBookings(), ld = S.getLeads(), pt = S.getPatients(), ar = S.getArticles();
    const today = S.todayStr(0);
    const stats = [
      ['Appointments today', bk.filter(b => b.date === today && b.status !== 'Cancelled').length],
      ['Total appointments', bk.length],
      ['Patients', pt.length],
      ['New leads', ld.filter(l => l.status === 'New').length],
      ['Articles', ar.length],
      ['Services', S.getServices().length]
    ];
    document.getElementById('dashStats').innerHTML = stats.map(s =>
      '<div class="stat"><strong>' + s[1] + '</strong><span>' + s[0] + '</span></div>').join('');
    const upcoming = bk.filter(b => b.date >= today && b.status !== 'Cancelled')
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);
    document.getElementById('dashUpcoming').innerHTML = upcoming.length ? upcoming.map(b =>
      '<tr><td>' + esc(S.fmtDate(b.date)) + ' ' + S.fmtTime(b.time) + '</td><td>' + esc(b.name) + (b.sample ? ' <span class="badge sample">Sample</span>' : '') + '</td><td>' + esc(b.treatment) + '</td><td>' + esc(b.status) + '</td></tr>'
    ).join('') : '<tr><td colspan="4">No upcoming appointments.</td></tr>';
  }

  const STATUSES = ['Requested', 'Confirmed', 'Completed', 'Cancelled', 'No-show'];
  function renderAppts() {
    const bk = S.getBookings().sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    document.getElementById('apptRows').innerHTML = bk.length ? bk.map(b =>
      '<tr><td>' + esc(S.fmtDate(b.date)) + '<br>' + S.fmtTime(b.time) + '</td><td>' + esc(b.name) + (b.sample ? ' <span class="badge sample">Sample</span>' : '') + '<br><small>' + esc(b.mobile) + '</small></td><td>' + esc(b.treatment) + '</td>' +
      '<td><select data-appt-status="' + esc(b.id) + '" aria-label="Appointment status">' + STATUSES.map(s => '<option' + (s === b.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></td>' +
      '<td><button class="btn btn-ghost btn-sm" data-appt-del="' + esc(b.id) + '">Delete</button></td></tr>'
    ).join('') : '<tr><td colspan="5">No appointments yet.</td></tr>';
  }
  document.getElementById('apptRows').addEventListener('change', (e) => {
    const sel = e.target.closest('[data-appt-status]'); if (!sel) return;
    const all = S.getBookings(); const bk = all.find(b => b.id === sel.dataset.apptStatus);
    if (bk) { bk.status = sel.value; S.saveBookings(all); renderDash(); }
  });
  document.getElementById('apptRows').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-appt-del]'); if (!btn) return;
    if (!confirm('Delete this appointment?')) return;
    S.saveBookings(S.getBookings().filter(b => b.id !== btn.dataset.apptDel)); renderAll();
  });

  function renderPatients() {
    const pt = S.getPatients();
    document.getElementById('patRows').innerHTML = pt.length ? pt.map(p =>
      '<tr><td>' + esc(p.name) + (p.sample ? ' <span class="badge sample">Sample</span>' : '') + '</td><td>' + esc(p.mobile) + '</td><td>' + esc(p.note || '') + '</td>' +
      '<td><button class="btn btn-ghost btn-sm" data-pat-del="' + esc(p.id) + '">Delete</button></td></tr>'
    ).join('') : '<tr><td colspan="4">No patients yet.</td></tr>';
  }
  document.getElementById('patForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const pt = S.getPatients();
    pt.push({ id: S.uid('pat'), name: f.get('name'), mobile: f.get('mobile'), note: f.get('note') || '', sample: false });
    S.savePatients(pt); e.target.reset(); renderAll();
  });
  document.getElementById('patRows').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pat-del]'); if (!btn) return;
    if (!confirm('Delete this patient?')) return;
    S.savePatients(S.getPatients().filter(p => p.id !== btn.dataset.patDel)); renderAll();
  });

  function renderLeads() {
    const ld = S.getLeads().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    document.getElementById('leadRows').innerHTML = ld.length ? ld.map(l =>
      '<tr><td>' + esc(l.name) + (l.sample ? ' <span class="badge sample">Sample</span>' : '') + '<br><small>' + esc(l.mobile) + '</small></td><td>' + esc(l.message) + '</td>' +
      '<td><select data-lead-status="' + esc(l.id) + '" aria-label="Lead status">' + ['New', 'Contacted', 'Closed'].map(s => '<option' + (s === l.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></td>' +
      '<td><button class="btn btn-ghost btn-sm" data-lead-del="' + esc(l.id) + '">Delete</button></td></tr>'
    ).join('') : '<tr><td colspan="4">No leads yet. Contact form entries appear here.</td></tr>';
  }
  document.getElementById('leadRows').addEventListener('change', (e) => {
    const sel = e.target.closest('[data-lead-status]'); if (!sel) return;
    const all = S.getLeads(); const l = all.find(x => x.id === sel.dataset.leadStatus);
    if (l) { l.status = sel.value; S.saveLeads(all); renderDash(); }
  });
  document.getElementById('leadRows').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lead-del]'); if (!btn) return;
    if (!confirm('Delete this lead?')) return;
    S.saveLeads(S.getLeads().filter(l => l.id !== btn.dataset.leadDel)); renderAll();
  });

  function renderServices() {
    const sv = S.getServices();
    document.getElementById('svcRows').innerHTML = sv.map(s =>
      '<tr><td>' + esc(s.name) + '<br><small>' + esc(s.cat) + '</small></td>' +
      '<td><input data-svc-price="' + esc(s.id) + '" value="' + esc(s.priceText) + '" aria-label="Price text for ' + esc(s.name) + '"></td></tr>'
    ).join('');
  }
  document.getElementById('svcSave').addEventListener('click', () => {
    const sv = S.getServices();
    let bad = null;
    document.querySelectorAll('[data-svc-price]').forEach(inp => {
      const val = inp.value.trim() || 'Price on consultation';
      const hit = S.findBanned(val);
      if (hit) bad = hit;
      const s = sv.find(x => x.id === inp.dataset.svcPrice);
      if (s) s.priceText = val;
    });
    if (bad) { alert('Price text contains a banned claim word: "' + bad + '". Please remove it — such claims are not allowed in dental advertising.'); return; }
    S.saveServices(sv);
    document.getElementById('svcSaved').hidden = false;
  });

  let editingId = null;
  function renderBlog() {
    const ar = S.getArticles();
    document.getElementById('blogRows').innerHTML = ar.length ? ar.map(a =>
      '<tr><td>' + esc(a.title) + '<br><small>' + esc(S.fmtDate(a.date)) + ' · ' + (a.published === false ? 'Draft' : 'Published') + '</small></td>' +
      '<td><button class="btn btn-ghost btn-sm" data-blog-edit="' + esc(a.id) + '">Edit</button> <button class="btn btn-ghost btn-sm" data-blog-del="' + esc(a.id) + '">Delete</button></td></tr>'
    ).join('') : '<tr><td colspan="2">No articles yet.</td></tr>';
  }
  document.getElementById('blogRows').addEventListener('click', (e) => {
    const ed = e.target.closest('[data-blog-edit]'), del = e.target.closest('[data-blog-del]');
    if (ed) {
      const a = S.getArticles().find(x => x.id === ed.dataset.blogEdit); if (!a) return;
      editingId = a.id;
      const f = document.getElementById('blogForm');
      f.title.value = a.title; f.excerpt.value = a.excerpt; f.body.value = a.body; f.date.value = a.date;
      f.published.checked = a.published !== false;
      document.getElementById('blogFormTitle').textContent = 'Edit article';
    }
    if (del) { if (!confirm('Delete this article?')) return; S.saveArticles(S.getArticles().filter(x => x.id !== del.dataset.blogDel)); renderAll(); }
  });
  document.getElementById('blogForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const ar = S.getArticles();
    const data = { title: f.title.value.trim(), excerpt: f.excerpt.value.trim(), body: f.body.value.trim(), date: f.date.value || S.todayStr(0), published: f.published.checked };
    const hit = S.findBanned(data.title + ' ' + data.excerpt + ' ' + data.body);
    if (hit) { alert('Article contains a banned claim word: "' + hit + '". Please remove it — such claims are not allowed in dental advertising.'); return; }
    if (editingId) {
      const a = ar.find(x => x.id === editingId); if (a) Object.assign(a, data);
    } else {
      ar.unshift(Object.assign({ id: S.uid('art') }, data));
    }
    S.saveArticles(ar); editingId = null; f.reset();
    document.getElementById('blogFormTitle').textContent = 'Add article';
    renderAll();
  });
  document.getElementById('blogCancel').addEventListener('click', () => {
    editingId = null; document.getElementById('blogForm').reset();
    document.getElementById('blogFormTitle').textContent = 'Add article';
  });

  function renderSettings() {
    const s = S.getSettings();
    const f = document.getElementById('settingsForm');
    f.phoneDisplay.value = s.phoneDisplay; f.phoneDigits.value = s.phoneDigits; f.email.value = s.email;
    f.morningStart.value = s.morningStart; f.morningEnd.value = s.morningEnd;
    f.eveningStart.value = s.eveningStart; f.eveningEnd.value = s.eveningEnd;
    f.closedSunday.checked = !!s.closedSunday; f.slotMins.value = s.slotMins;
  }
  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const digits = f.phoneDigits.value.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) { alert('WhatsApp number must be 10–15 digits (with country code, e.g. 917976346051).'); return; }
    if (f.morningStart.value >= f.morningEnd.value) { alert('Morning closing time must be after opening time.'); return; }
    if (f.eveningStart.value >= f.eveningEnd.value) { alert('Evening closing time must be after opening time.'); return; }
    S.saveSettings({
      phoneDisplay: f.phoneDisplay.value.trim(), phoneDigits: digits,
      email: f.email.value.trim(), morningStart: f.morningStart.value, morningEnd: f.morningEnd.value,
      eveningStart: f.eveningStart.value, eveningEnd: f.eveningEnd.value,
      closedSunday: f.closedSunday.checked, slotMins: Math.min(120, Math.max(10, +f.slotMins.value || 30))
    });
    document.getElementById('settingsSaved').hidden = false;
  });
})();
