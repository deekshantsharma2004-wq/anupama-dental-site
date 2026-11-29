// Shared: reveal-on-scroll, active nav, mobile menu, live clinic settings
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Apply admin Settings (phone / WhatsApp / email / hours) to public pages,
  // so editing Settings in admin actually updates the website.
  if (window.AStore) {
    const S = window.AStore;
    const s = S.getSettings();
    const OLD_DIGITS = '917976346051';
    document.querySelectorAll('a[href^="tel:"]').forEach(a => {
      if (a.getAttribute('href') === 'tel:+' + OLD_DIGITS) a.setAttribute('href', 'tel:+' + s.phoneDigits);
    });
    document.querySelectorAll('a[href*="wa.me/' + OLD_DIGITS + '"]').forEach(a => {
      a.setAttribute('href', a.getAttribute('href').replace('wa.me/' + OLD_DIGITS, 'wa.me/' + s.phoneDigits));
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
      a.setAttribute('href', 'mailto:' + s.email);
      if (a.textContent.indexOf('@') !== -1) a.textContent = s.email;
    });
    document.querySelectorAll('.clinic-phone').forEach(el => { el.textContent = s.phoneDisplay; });
    document.querySelectorAll('.clinic-email').forEach(el => { el.textContent = s.email; });
    document.querySelectorAll('.clinic-hours').forEach(el => { el.textContent = S.hoursText(s); });
  }
})();
