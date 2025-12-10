// validation/login.js
const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const pass = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  emailError.textContent = '';
  passError.textContent = '';

  if (!email.value.includes('@') || email.value.trim().length < 5) {
    emailError.textContent = 'Please enter a valid email.';
    ok = false;
  }
  if (pass.value.length < 6) {
    passError.textContent = 'Password must be at least 6 characters.';
    ok = false;
  }
  if (ok) {
    alert('Form is valid (demo). You would submit to server here.');
    form.reset();
  }
});
