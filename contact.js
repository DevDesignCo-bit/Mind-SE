const form = document.querySelector('.contact-form');

form.addEventListener('submit', event => {
  event.preventDefault();

  const fields = new FormData(form);
  const email = fields.get('email').trim();
  const phone = fields.get('phone').trim();
  const topic = fields.get('topic');
  const message = fields.get('message').trim();
  const emailLabel = form.querySelector('label[for="contact-email"]').textContent;
  const phoneLabel = document.documentElement.lang === 'sv' ? 'Telefonnummer' : 'Phone number';
  const lines = [emailLabel + ': ' + email];

  if (phone) {
    lines.push(phoneLabel + ': ' + phone);
  }

  lines.push('', message);
  const subject = encodeURIComponent('Mind+ · ' + topic);
  const body = encodeURIComponent(lines.join('\r\n'));
  window.location.href = form.getAttribute('action') + '?subject=' + subject + '&body=' + body;
});
