// Full booking flow: treatment → date/time slots → details → save + WhatsApp
(function () {
  const S = window.AStore;
  const esc = S.esc;
  const services = S.getServices();

  const state = { treatment: '', date: '', time: '', name: '', mobile: '' };
  const steps = document.querySelectorAll('.step');
  const dots = document.querySelectorAll('.step-dot');

  function showStep(n) {
    steps.forEach(s => { s.hidden = +s.dataset.step !== n; });
    dots.forEach(d => { d.classList.toggle('on', +d.dataset.dot <= n); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Step 1: treatments
  const tWrap = document.getElementById('treatmentList');
  tWrap.innerHTML = services.map(s =>
    '<button type="button" class="pick" data-name="' + esc(s.name) + '"><strong>' + esc(s.name) + '</strong><span>' + esc(s.priceText) + '</span></button>'
  ).join('');
  const pre = new URLSearchParams(location.search).get('treatment');
  function pickTreatment(name) {
    state.treatment = name;
    tWrap.querySelectorAll('.pick').forEach(b => b.classList.toggle('sel', b.dataset.name === name));
    document.getElementById('toStep2').disabled = !name;
  }
  tWrap.addEventListener('click', (e) => {
    const b = e.target.closest('.pick'); if (b) pickTreatment(b.dataset.name);
  });
  if (pre && services.some(s => s.name === pre)) pickTreatment(pre);

  // Step 2: date + slots
  const dateInput = document.getElementById('bookDate');
  dateInput.min = S.todayStr(0);
  dateInput.max = S.todayStr(60);
  const slotWrap = document.getElementById('slotList');
  const slotMsg = document.getElementById('slotMsg');
  function renderSlots() {
    state.time = '';
    document.getElementById('toStep3').disabled = true;
    if (!dateInput.value) { slotWrap.innerHTML = ''; slotMsg.textContent = 'Pick a date to see available times.'; return; }
    state.date = dateInput.value;
    // Re-read settings every time so admin timing changes apply immediately.
    const res = S.generateSlots(state.date, S.getSettings(), S.getBookings());
    if (res.closed) { slotWrap.innerHTML = ''; slotMsg.textContent = 'The clinic is closed on Sundays. Please pick another day.'; return; }
    const open = res.slots.filter(s => !s.disabled);
    slotMsg.textContent = open.length ? 'Available times for ' + S.fmtDate(state.date) + ':' : 'No times left on this date — please pick another day.';
    slotWrap.innerHTML = res.slots.map(s =>
      '<button type="button" class="slot' + (s.disabled ? ' off' : '') + '" data-time="' + s.time + '"' + (s.disabled ? ' disabled' : '') + '>' + s.label + (s.reason ? '<small>' + s.reason + '</small>' : '') + '</button>'
    ).join('');
  }
  dateInput.addEventListener('change', renderSlots);
  slotWrap.addEventListener('click', (e) => {
    const b = e.target.closest('.slot'); if (!b || b.disabled) return;
    state.time = b.dataset.time;
    slotWrap.querySelectorAll('.slot').forEach(x => x.classList.toggle('sel', x === b));
    document.getElementById('toStep3').disabled = false;
  });

  // Step 3: details
  const nameInput = document.getElementById('bookName');
  const mobInput = document.getElementById('bookMobile');
  function validDetails() {
    return nameInput.value.trim().length >= 2 && /^[0-9]{10}$/.test(mobInput.value.trim());
  }
  [nameInput, mobInput].forEach(i => i.addEventListener('input', () => {
    document.getElementById('toStep4').disabled = !validDetails();
  }));

  // Step 4: review + confirm
  function renderReview() {
    document.getElementById('reviewBox').innerHTML =
      '<p><strong>Treatment:</strong> ' + esc(state.treatment) + '</p>' +
      '<p><strong>Date:</strong> ' + esc(S.fmtDate(state.date)) + ' · <strong>Time:</strong> ' + S.fmtTime(state.time) + '</p>' +
      '<p><strong>Name:</strong> ' + esc(nameInput.value.trim()) + ' · <strong>Mobile:</strong> ' + esc(mobInput.value.trim()) + '</p>';
  }
  let confirming = false;
  document.getElementById('confirmBtn').addEventListener('click', () => {
    if (confirming) return; // double-click guard
    if (!state.treatment || !state.date || !state.time || !validDetails()) { showStep(1); return; }
    // Re-check the slot at confirm time — it may have been booked meanwhile.
    if (!S.isSlotFree(state.date, state.time)) {
      alert('Sorry, that time was just booked. Please pick another time.');
      renderSlots(); showStep(2); return;
    }
    confirming = true;
    const bk = {
      id: S.uid('bk'), name: nameInput.value.trim(), mobile: mobInput.value.trim(),
      treatment: state.treatment, date: state.date, time: state.time,
      status: 'Requested', sample: false, createdAt: new Date().toISOString()
    };
    S.addBooking(bk);
    document.getElementById('doneBox').innerHTML =
      '<h3>✅ Booking request saved</h3>' +
      '<p>Booking ID: <strong>' + esc(bk.id) + '</strong></p>' +
      '<p>' + esc(bk.treatment) + ' · ' + esc(S.fmtDate(bk.date)) + ' · ' + S.fmtTime(bk.time) + '</p>' +
      '<p>Your slot is <strong>requested, not yet confirmed</strong> — the clinic confirms on call or WhatsApp. You can see this booking anytime in the <a href="portal.html">Patient Portal</a> with your mobile number.</p>' +
      '<a class="btn btn-wa btn-lg" target="_blank" rel="noopener" href="' + S.waLink('Hi, I\'d like to book an appointment.\nName: ' + bk.name + '\nMobile: ' + bk.mobile + '\nTreatment: ' + bk.treatment + '\nDate: ' + bk.date + '\nTime: ' + S.fmtTime(bk.time) + '\nBooking ID: ' + bk.id) + '">Send request on WhatsApp</a>';
    showStep(5);
  });

  document.getElementById('toStep2').addEventListener('click', () => showStep(2));
  document.getElementById('back1').addEventListener('click', () => showStep(1));
  document.getElementById('toStep3').addEventListener('click', () => showStep(3));
  document.getElementById('back2').addEventListener('click', () => showStep(2));
  document.getElementById('toStep4').addEventListener('click', () => { renderReview(); showStep(4); });
  document.getElementById('back3').addEventListener('click', () => showStep(3));
  showStep(1);
})();
