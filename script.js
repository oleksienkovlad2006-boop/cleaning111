// Basic interactive bits — replace placeholders when you connect a real backend
document.getElementById('year').textContent = new Date().getFullYear();

function sendLead(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const contact = document.getElementById('contactField').value.trim();
  const service = document.getElementById('serviceField').value.trim();
  const message = document.getElementById('message').value.trim();

  const formMessage = document.getElementById('formMessage');
  formMessage.textContent = 'Sending...';

  // Simple mailto fallback (opens user's email client)
  const subject = encodeURIComponent(`New cleaning quote request from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nContact: ${contact}\nService: ${service}\nMessage:\n${message}`);
  const mailto = `mailto:*email*?subject=${subject}&body=${body}`;

  // Try to open mailto (best for quick start). Users can later replace with real API.
  window.location.href = mailto;

  formMessage.textContent = 'If your email client did not open, please contact *phone* or *email*';
  return false;
}
