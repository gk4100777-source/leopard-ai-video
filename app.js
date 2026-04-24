const themeSelect = document.getElementById('themeSelect');
const signupForm = document.getElementById('signupForm');
const statusEl = document.getElementById('status');

themeSelect?.addEventListener('change', (event) => {
  const nextTheme = event.target.value;
  document.body.setAttribute('data-theme', nextTheme);
});

signupForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value;

  statusEl.textContent = `Welcome ${name}! Signup complete for ${email}. Starting your ${subject} adaptive quiz...`;
  signupForm.reset();
  themeSelect.value = 'rajasthan';
  document.body.setAttribute('data-theme', 'rajasthan');
});
