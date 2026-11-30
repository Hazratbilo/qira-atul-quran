const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    nav.classList.toggle('is-open', !isOpen);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
  });
}
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const status = document.querySelector('#form-status');
  const submit = contactForm.querySelector('[type="submit"]');
  const company = contactForm.querySelector('[name="company"]');
  if (window.emailjs) {
    emailjs.init({ publicKey: 'bZRdSUpDDpwp_92PX', limitRate: { id: 'academy-contact', throttle: 10000 } });
  }
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (company.value) return;
    if (!window.emailjs) {
      status.textContent = 'The message service is unavailable right now. Please email qiraatulquran18@gmail.com.';
      status.className = 'form-status is-error';
      return;
    }
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your message…';
    status.className = 'form-status';
    try {
      await emailjs.sendForm('service_oyicf87', 'template_dsfis46', contactForm);
      status.textContent = 'Your message was sent successfully. Thank you for contacting the academy.';
      status.className = 'form-status is-success';
      contactForm.reset();
    } catch (error) {
      console.error('EmailJS send failed:', error);
      status.textContent = 'Your message could not be sent. Please email qiraatulquran18@gmail.com or call +234 903 323 5152.';
      status.className = 'form-status is-error';
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
    }
  });
}

