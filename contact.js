/* =============================================
   APEX FITNESS — Contact Page JS
   ============================================= */

const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm()) {
      simulateSubmit();
    }
  });

  // Live validation on blur
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  });
}

function validateField(field) {
  const errorEl = document.getElementById(field.id + 'Error');
  let valid = true;

  field.classList.remove('error');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('show');
  }

  if (field.required && !field.value.trim()) {
    showError(field, errorEl, 'This field is required.');
    valid = false;
  } else if (field.type === 'email' && field.value.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(field.value.trim())) {
      showError(field, errorEl, 'Please enter a valid email address.');
      valid = false;
    }
  }
  return valid;
}

function showError(field, errorEl, message) {
  field.classList.add('error');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('show');
  }
}

function validateForm() {
  const requiredFields = form.querySelectorAll('[required]');
  let allValid = true;
  requiredFields.forEach(field => {
    if (!validateField(field)) allValid = false;
  });
  return allValid;
}

function simulateSubmit() {
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;

  // Simulate network delay
  setTimeout(() => {
    form.reset();
    submitBtn.textContent = 'Send Message →';
    submitBtn.disabled = false;
    successMsg.classList.add('show');
    setTimeout(() => successMsg.classList.remove('show'), 6000);
  }, 1500);
}
