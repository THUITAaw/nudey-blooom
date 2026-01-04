// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  const savedTheme = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

// Dynamic greeting and date
const greetingEl = document.getElementById('greeting');
const dateEl = document.getElementById('todayDate');
if (greetingEl && dateEl) {
  const now = new Date();
  const hour = now.getHours();
  let greeting = "Welcome";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 18) greeting = "Good afternoon";
  else greeting = "Good evening";
  greetingEl.textContent = `${greeting}, welcome to Nude Bloom!`;
  dateEl.textContent = now.toDateString();
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Shopping cart counter
let cartCount = parseInt(localStorage.getItem('cartCount')) || 0;
const cartCountEl = document.getElementById('cartCount');
if (cartCountEl) cartCountEl.textContent = cartCount;

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart')) {
    cartCount++;
    localStorage.setItem('cartCount', cartCount);
    if (cartCountEl) cartCountEl.textContent = cartCount;
    e.target.textContent = "Added!";
    setTimeout(() => e.target.textContent = "Add to Cart", 1000);
  }
});

// Contact form validation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMsg = document.getElementById('formSuccess');

    if (!name.value.trim()) {
      nameError.textContent = "Name is required.";
      valid = false;
    } else {
      nameError.textContent = "";
    }

    if (!email.value.includes('@')) {
      emailError.textContent = "Enter a valid email.";
      valid = false;
    } else {
      emailError.textContent = "";
    }

    if (message.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      valid = false;
    } else {
      messageError.textContent = "";
    }

    if (valid) {
      successMsg.hidden = false;
      form.reset();
    }
  });
}