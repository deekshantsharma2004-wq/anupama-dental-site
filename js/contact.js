// Contact form: saves a lead locally + shows WhatsApp send option
(function () {
  const S = window.AStore;
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const f = new FormData(form);
    const lead = {
      id: S.uid('lead'), name: String(f.get('name') || '').trim(), mobile: String(f.get('mobile') || '').trim(),
      message: String(f.get('message') || '').trim(), status: 'New', sample: false, createdAt: new Date().toISOString()
    };
    if (lead.name.length < 2 || !/^[0-9]{10}$/.test(lead.mobile) || !lead.message) return;
    const leads = S.getLeads(); leads.push(lead); S.saveLeads(leads);
    const ok = document.getElementById('contactSuccess');
    if (ok) ok.hidden = false;
    const wa = document.getElementById('contactWa');
    if (wa) {
      wa.href = S.waLink('Hi, I have a question.\nName: ' + lead.name + '\nMobile: ' + lead.mobile + '\nMessage: ' + lead.message);
      wa.hidden = false;
    }
    form.reset();
  });
})();
