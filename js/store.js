// Anupama site — local data store (static demo, localStorage only, no server)
(function () {
  const KEYS = {
    bookings: 'anupama_bookings',
    leads: 'anupama_leads',
    patients: 'anupama_patients',
    articles: 'anupama_articles',
    services: 'anupama_services',
    settings: 'anupama_settings',
    seeded: 'anupama_seeded_v3'
  };

  const DEFAULT_SETTINGS = {
    phoneDigits: '917976346051',
    phoneDisplay: '+91 79763 46051',
    email: 'dranupamasoni@gmail.com',
    morningStart: '10:00', morningEnd: '13:30',
    eveningStart: '17:00', eveningEnd: '19:00',
    closedSunday: true,
    slotMins: 30
  };

  const DEFAULT_SERVICES = [
    { id: 'consultation', name: 'Consultation & Check-up', cat: 'Dental', desc: 'Full oral examination and a clear treatment plan.', detail: 'Your first visit starts with a complete examination of teeth, gums and bite. The doctor explains what she finds, what treatment (if any) is needed, and the cost — before anything begins. Bring any old reports or X-rays if you have them.', priceText: 'Price on consultation' },
    { id: 'root-canal', name: 'Root Canal', cat: 'Dental', desc: 'Endodontic care by an MDS specialist in root canal treatment.', detail: 'When decay or injury reaches the nerve inside a tooth, root canal treatment removes the infected tissue, cleans the canals and seals the tooth so it can be saved. Dr. Anupama Soni is an MDS specialist in Endodontics (root canal treatment). The number of visits depends on the tooth\'s condition, confirmed after examination and X-ray.', priceText: 'Price on consultation' },
    { id: 'smile-designing', name: 'Smile Designing', cat: 'Dental', desc: 'Shape, shade and alignment planned around your face.', detail: 'Smile designing looks at your whole smile — tooth shape, shade, gum line and how your smile sits with your face. The plan may combine whitening, veneers, crowns or alignment, in the order that suits your case. Every step is explained before treatment starts.', priceText: 'Price on consultation' },
    { id: 'veneers', name: 'Veneers', cat: 'Dental', desc: 'Thin shells that reshape the front surface of teeth.', detail: 'Veneers are thin, tooth-coloured shells bonded to the front of teeth to improve shape, size or shade. They suit chipped, uneven or discoloured front teeth. The doctor checks whether your teeth and bite are suitable during consultation.', priceText: 'Price on consultation' },
    { id: 'whitening', name: 'Teeth Whitening', cat: 'Dental', desc: 'Clinic whitening for a brighter shade, done under supervision.', detail: 'Professional whitening lightens the shade of natural teeth using clinic-grade materials applied under the doctor\'s supervision. Results vary by person and starting shade. The doctor first checks your teeth and gums, and explains what change you can reasonably expect.', priceText: 'Price on consultation' },
    { id: 'crowns-bridges', name: 'Crowns & Bridges', cat: 'Dental', desc: 'Caps and fixed bridges to rebuild weak or missing teeth.', detail: 'A crown covers and protects a weak, broken or root-canal-treated tooth. A bridge replaces one or more missing teeth using support from neighbouring teeth. Material options and costs are explained after examination.', priceText: 'Price on consultation' },
    { id: 'implants', name: 'Dental Implants', cat: 'Dental', desc: 'Fixed replacement for missing teeth, planned step by step.', detail: 'An implant replaces the root of a missing tooth with a small titanium post, topped with a crown that looks and works like a natural tooth. Treatment is planned in stages after X-ray evaluation of bone and overall health. Timelines and cost depend on your case.', priceText: 'Price on consultation' },
    { id: 'aligners', name: 'Clear Aligners', cat: 'Dental', desc: 'Straighten teeth with removable, discreet trays.', detail: 'Clear aligners are a series of transparent, removable trays that gradually move teeth into place. They can be taken out for eating and brushing. Suitability, duration and cost are assessed after examination and records.', priceText: 'Price on consultation' },
    { id: 'kids', name: 'Kids Dentistry', cat: 'Dental', desc: 'Gentle check-ups and care for young smiles.', detail: 'Children\'s visits focus on gentle check-ups, cleaning, cavity care and guidance for parents on brushing and diet. Early visits help children stay comfortable with dental care and catch small problems early.', priceText: 'Price on consultation' },
    { id: 'botox', name: 'Botox', cat: 'Facial Aesthetics', desc: 'Relaxes specific facial muscles to soften expression lines.', detail: 'Botox (botulinum toxin) is injected in small amounts into specific facial muscles to relax them, softening lines caused by repeated expressions such as frown lines and crow\'s feet. Effects are temporary and vary by person. The doctor explains expected duration, aftercare and suitability during consultation.', priceText: 'Price on consultation' },
    { id: 'fillers', name: 'Fillers', cat: 'Facial Aesthetics', desc: 'Restores volume and shape in areas like lips and cheeks.', detail: 'Dermal fillers add volume under the skin to restore shape in areas such as lips, cheeks and smile lines. Results are temporary and depend on the product and area treated. The doctor discusses options, duration and aftercare before treatment.', priceText: 'Price on consultation' },
    { id: 'prp', name: 'PRP', cat: 'Facial Aesthetics', desc: 'Platelet-rich plasma from your own blood, used for skin and hair care.', detail: 'PRP uses a concentrated part of your own blood, prepared in the clinic, and applied or injected to support skin rejuvenation or hair care. Suitability and the number of sessions depend on your case, assessed during consultation.', priceText: 'Price on consultation' },
    { id: 'thread-lift', name: 'Thread Lift', cat: 'Facial Aesthetics', desc: 'Fine threads placed under the skin to lift and support tissue.', detail: 'A thread lift places fine absorbable threads under the skin to gently lift and support sagging tissue. Results are temporary and vary by person. The doctor explains the procedure, recovery and expected duration during consultation.', priceText: 'Price on consultation' },
    { id: 'micropigmentation', name: 'Micropigmentation (Brows & Lips)', cat: 'Facial Aesthetics', desc: 'Pigment for brows and lip colour that fades gradually.', detail: 'Micropigmentation places pigment into the upper layers of skin to define brows or add lip colour. It fades gradually over time and may need touch-ups. Colour and shape are planned with you before the procedure.', priceText: 'Price on consultation' },
    { id: 'hydrafacial', name: 'HydraFacial', cat: 'Facial Aesthetics', desc: 'Deep cleansing and hydration facial in one sitting.', detail: 'HydraFacial is a machine-based facial that cleanses, exfoliates and hydrates the skin in a single session. It suits dull, tired or congested skin. The doctor or trained staff assess your skin type first and adjust the steps accordingly.', priceText: 'Price on consultation' },
    { id: 'laser-hair', name: 'Laser Hair Reduction', cat: 'Facial Aesthetics', desc: 'Laser sessions to reduce unwanted hair growth over time.', detail: 'Laser hair reduction uses focused light to reduce hair growth over a series of sessions. The number of sessions depends on the area, hair type and skin type. A consultation and patch assessment come first.', priceText: 'Price on consultation' },
    { id: 'peels', name: 'Chemical Peels', cat: 'Facial Aesthetics', desc: 'Controlled exfoliation for texture, tan and marks.', detail: 'Chemical peels use mild acids to exfoliate the top layer of skin, helping with texture, tanning and superficial marks. Peel strength is chosen for your skin type, and aftercare (especially sun protection) is explained clearly.', priceText: 'Price on consultation' }
  ];

  const DEFAULT_ARTICLES = [
    {
      id: 'root-canal-signs', title: 'When do you actually need a root canal?',
      excerpt: 'Deep decay, lingering pain, sensitivity that stays — the signs that mean the nerve inside your tooth needs care, and what the treatment involves.',
      date: '2026-11-20', published: true,
      body: 'A root canal is needed when the soft tissue inside a tooth — the pulp, which holds the nerve — becomes infected or badly inflamed. This usually happens when decay goes deep, a tooth cracks, or an old filling fails.\n\nCommon signs include pain that lingers after hot or cold food, pain that wakes you at night, sensitivity when you bite, a pimple-like swelling on the gum, or a tooth that has darkened. Not every toothache means a root canal — sometimes a filling or simple care is enough. Only an examination and an X-ray can confirm.\n\nDuring treatment, the infected tissue is removed, the inside of the tooth is cleaned and shaped, and the space is sealed. A crown is often advised afterwards to protect the tooth. The number of visits depends on the tooth\'s condition.\n\nIf pain has been coming and going for weeks, do not wait for it to become severe. Early care is usually simpler than late care.\n\nThis article is general information only — your treatment is decided by the doctor after examination.'
    },
    {
      id: 'whitening-truth', title: 'Teeth whitening: what works, what doesn\'t',
      excerpt: 'Clinic whitening vs home remedies — what each can and cannot do for your shade, explained without hype.',
      date: '2026-11-22', published: true,
      body: 'Teeth naturally darken with age, and tea, coffee, tobacco and some medicines can add stains. Whitening works on the colour of natural teeth — it does not change the colour of crowns, fillings or veneers.\n\nClinic whitening uses stronger, supervised materials and usually gives a more even, noticeable change in fewer sittings. Home strips and trays can help mildly, but results are slower and less even. Home remedies like charcoal, lemon or baking soda scrubs do not truly whiten — they can wear enamel and make teeth sensitive.\n\nHow long results last depends on your habits. Tea, coffee and tobacco will stain again over time. The doctor first checks your teeth and gums, because whitening on decayed or sensitive teeth needs care first.\n\nIf you are planning whitening before an event, book a consultation a few weeks ahead so any needed cleaning or treatment can be done first.\n\nThis article is general information only — your treatment is decided by the doctor after examination.'
    },
    {
      id: 'cleaning-frequency', title: 'How often should you get a dental cleaning?',
      excerpt: 'For most people, every six months. Here\'s why, and what the doctor checks during a routine visit.',
      date: '2026-11-24', published: true,
      body: 'For most people, a professional cleaning every six months keeps gums healthy. If you build tartar quickly, smoke, or have gum problems, the doctor may advise more frequent visits.\n\nBrushing and flossing at home remove soft plaque, but hardened tartar (calculus) can only be removed with clinic instruments. Left alone, tartar irritates gums and can lead to bleeding, bad breath and eventually loose teeth.\n\nA routine visit is more than cleaning. The doctor checks for cavities, gum health, old fillings, bite problems and any early signs that need attention. Small problems found early are usually simpler and cheaper to treat.\n\nChildren benefit from regular visits too — early check-ups build comfort and catch cavities while they are small.\n\nThis article is general information only — your treatment is decided by the doctor after examination.'
    }
  ];

  function read(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function uid(prefix) { return (prefix || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function todayStr(offsetDays) {
    // Local (IST) calendar date — toISOString() is UTC and gives the wrong
    // day in India between midnight and 5:30 AM.
    const d = new Date(); d.setDate(d.getDate() + (offsetDays || 0));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Banned public claims (NDC-safe wording). Admin saves are checked against this.
  const BANNED = ['best', 'painless', '100%', 'guaranteed', 'perfect', 'permanent', 'offer', 'offers', 'discount'];
  function findBanned(text) {
    const t = String(text || '').toLowerCase();
    for (const w of BANNED) {
      if (w === '100%') { if (t.indexOf('100%') !== -1) return w; }
      else if (new RegExp('\\b' + w + '\\b').test(t)) return w;
    }
    return null;
  }

  function fmtDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function hoursText(s) {
    return 'Mon–Sat: ' + fmtTime(s.morningStart) + '–' + fmtTime(s.morningEnd) +
      ' & ' + fmtTime(s.eveningStart) + '–' + fmtTime(s.eveningEnd) +
      (s.closedSunday ? ' · Sunday closed' : ' · Sunday open');
  }

  function seed() {
    if (localStorage.getItem(KEYS.seeded)) return;
    write(KEYS.settings, DEFAULT_SETTINGS);
    write(KEYS.services, DEFAULT_SERVICES);
    write(KEYS.articles, DEFAULT_ARTICLES);
    const samplePatients = [
      { id: uid('pat'), name: 'Sample Patient — Ramesh Kumar', mobile: '9000000001', note: 'Sample data for demo', sample: true },
      { id: uid('pat'), name: 'Sample Patient — Sunita Devi', mobile: '9000000002', note: 'Sample data for demo', sample: true },
      { id: uid('pat'), name: 'Sample Patient — Aarav Singh', mobile: '9000000003', note: 'Sample data for demo', sample: true }
    ];
    write(KEYS.patients, samplePatients);
    const sampleBookings = [
      { id: uid('bk'), name: 'Sample Patient — Ramesh Kumar', mobile: '9000000001', treatment: 'Root Canal', date: todayStr(0), time: '10:30', status: 'Confirmed', sample: true, createdAt: new Date().toISOString() },
      { id: uid('bk'), name: 'Sample Patient — Sunita Devi', mobile: '9000000002', treatment: 'Consultation & Check-up', date: todayStr(1), time: '17:00', status: 'Requested', sample: true, createdAt: new Date().toISOString() },
      { id: uid('bk'), name: 'Sample Patient — Aarav Singh', mobile: '9000000003', treatment: 'Teeth Whitening', date: todayStr(3), time: '11:00', status: 'Requested', sample: true, createdAt: new Date().toISOString() }
    ];
    write(KEYS.bookings, sampleBookings);
    write(KEYS.leads, [
      { id: uid('lead'), name: 'Sample Lead — Priya Sharma', mobile: '9000000004', message: 'Sample enquiry: asking about aligners cost.', status: 'New', sample: true, createdAt: new Date().toISOString() }
    ]);
    localStorage.setItem(KEYS.seeded, '1');
  }

  // Slot generation from settings timings
  function toMins(t) { const p = t.split(':'); return (+p[0]) * 60 + (+p[1]); }
  function toTime(m) { const h = Math.floor(m / 60), mm = m % 60; return String(h).padStart(2, '0') + ':' + String(mm).padStart(2, '0'); }
  function fmtTime(t) {
    const p = t.split(':'); let h = +p[0]; const mm = p[1];
    const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12; if (h === 0) h = 12;
    return h + ':' + mm + ' ' + ap;
  }
  function generateSlots(dateStr, settings, bookings) {
    // Guard: a corrupted slotMins (0/negative) would loop forever.
    const slotMins = Math.min(120, Math.max(10, +settings.slotMins || 30));
    settings = Object.assign({}, settings, { slotMins: slotMins });
    const d = new Date(dateStr + 'T00:00:00');
    if (settings.closedSunday && d.getDay() === 0) return { closed: true, slots: [] };
    const slots = [];
    const ranges = [[settings.morningStart, settings.morningEnd], [settings.eveningStart, settings.eveningEnd]];
    const now = new Date();
    const isToday = dateStr === todayStr(0);
    const bookedSet = {};
    (bookings || []).forEach(b => { if (b.date === dateStr && b.status !== 'Cancelled') bookedSet[b.time] = true; });
    ranges.forEach(r => {
      for (let m = toMins(r[0]); m + settings.slotMins <= toMins(r[1]); m += settings.slotMins) {
        const t = toTime(m);
        let disabled = false, reason = '';
        if (bookedSet[t]) { disabled = true; reason = 'Booked'; }
        if (isToday && m <= now.getHours() * 60 + now.getMinutes()) { disabled = true; reason = reason || 'Past'; }
        slots.push({ time: t, label: fmtTime(t), disabled: disabled, reason: reason });
      }
    });
    return { closed: false, slots: slots };
  }

  window.AStore = {
    KEYS: KEYS, uid: uid, todayStr: todayStr, fmtTime: fmtTime, fmtDate: fmtDate,
    esc: esc, findBanned: findBanned, hoursText: hoursText,
    seed: seed,
    getSettings: function () { return Object.assign({}, DEFAULT_SETTINGS, read(KEYS.settings, {})); },
    saveSettings: function (s) { write(KEYS.settings, s); },
    getServices: function () { return read(KEYS.services, DEFAULT_SERVICES); },
    saveServices: function (s) { write(KEYS.services, s); },
    getArticles: function () { return read(KEYS.articles, DEFAULT_ARTICLES); },
    saveArticles: function (a) { write(KEYS.articles, a); },
    getBookings: function () { return read(KEYS.bookings, []); },
    saveBookings: function (b) { write(KEYS.bookings, b); },
    getLeads: function () { return read(KEYS.leads, []); },
    saveLeads: function (l) { write(KEYS.leads, l); },
    getPatients: function () { return read(KEYS.patients, []); },
    savePatients: function (p) { write(KEYS.patients, p); },
    generateSlots: generateSlots,
    isSlotFree: function (date, time) {
      return !this.getBookings().some(b => b.date === date && b.time === time && b.status !== 'Cancelled');
    },
    addBooking: function (bk) {
      const all = this.getBookings(); all.push(bk); this.saveBookings(all);
      const pats = this.getPatients();
      if (!pats.some(p => p.mobile === bk.mobile)) {
        pats.push({ id: uid('pat'), name: bk.name, mobile: bk.mobile, note: 'Added from booking', sample: false });
        this.savePatients(pats);
      }
      return bk;
    },
    waLink: function (msg) {
      const s = this.getSettings();
      return 'https://wa.me/' + s.phoneDigits + '?text=' + encodeURIComponent(msg);
    }
  };
  seed();
})();
