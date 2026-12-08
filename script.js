// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// Booking form (only on the contact page)
const form = document.getElementById('booking');
if (form) {
  // Pre-select the service chosen on another page
  const chosen = new URLSearchParams(location.search).get('service');
  if (chosen) form.service.value = chosen;

  // Block past dates
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  form.date.min = now.toISOString().slice(0, 10);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = `Booking inquiry
Name: ${form.elements.name.value}
Phone: ${form.phone.value}
Service: ${form.service.value}
Date: ${form.date.value}
Message: ${form.message.value}`;
    if (e.submitter && e.submitter.value === 'email') {
      location.href = 'mailto:arunikaguesthouse108@gmail.com?subject=Booking%20inquiry&body=' + encodeURIComponent(text);
    } else {
      location.href = 'https://wa.me/918101782166?text=' + encodeURIComponent(text);
    }
  });
}
