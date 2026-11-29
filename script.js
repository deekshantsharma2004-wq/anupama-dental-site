// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Booking form: honest request flow — builds a WhatsApp message, never claims confirmed
document.getElementById('bookForm').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const f = new FormData(ev.target);
  const msg = `Hi, I'd like to book an appointment.\nName: ${f.get('name')}\nMobile: ${f.get('mobile')}\nPreferred date: ${f.get('date')}\nTreatment: ${f.get('treatment')}`;
  document.getElementById('formSuccess').hidden = false;
  window.open('https://wa.me/917976346051?text=' + encodeURIComponent(msg), '_blank');
});

// Date min = today
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
