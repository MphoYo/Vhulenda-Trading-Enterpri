const business = {
  whatsappNumber: '27648262050',
  email: 'Luvhimbivhonani@gmail.com',
  location: 'Tshivhulana Zone 4'
};

const defaultMessage = encodeURIComponent(
  `Hello Vhulenda Trading Enterprise, I would like to request a quote.\nLocation: ${business.location}`
);

function whatsappLink(message = defaultMessage) {
  return `https://wa.me/${business.whatsappNumber}?text=${message}`;
}

function buildQuoteMessage() {
  const fullName = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value.trim();
  const location = document.getElementById('location').value.trim();
  const message = document.getElementById('message').value.trim();

  return `Hello Vhulenda Trading Enterprise, I would like to request a quote.\n\n` +
    `Name: ${fullName}\n` +
    `Phone: ${phone}\n` +
    `Email: ${email || 'Not provided'}\n` +
    `Service Needed: ${service}\n` +
    `Location: ${location}\n` +
    `Message: ${message}`;
}

function openQuoteChannels(text) {
  const encodedText = encodeURIComponent(text);
  const whatsappUrl = whatsappLink(encodedText);
  const emailSubject = encodeURIComponent('Quote Request - Vhulenda Trading Enterprise');
  const emailBody = encodeURIComponent(text);
  const emailUrl = `mailto:${business.email}?subject=${emailSubject}&body=${emailBody}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  setTimeout(() => {
    window.location.href = emailUrl;
  }, 700);
}

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('#quickWhatsApp, #contactWhatsApp, #floatingWhatsApp').forEach((link) => {
  link.href = whatsappLink();
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const text = buildQuoteMessage();
    document.getElementById('formNote').textContent = 'Opening WhatsApp and preparing your email message...';
    openQuoteChannels(text);
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
