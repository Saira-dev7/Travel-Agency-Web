/* =========================================================
   TRAVEL AGENCY WEBSITE - JAVASCRIPT FUNCTIONS
========================================================= */

// Mobile Menu Toggle
function toggleMenu() {
  const navMenu = document.querySelector('nav ul');
  if (navMenu) navMenu.classList.toggle('open');
}

// Dropdown Menu Toggle (Mobile)
function toggleDropdown(event) {
  const dropdown = event.target.closest('li');
  if (!dropdown || !dropdown.classList.contains('dropdown')) return;
  
  const menu = dropdown.querySelector('.dropdown-menu');
  if (!menu) return;
  
  document.querySelectorAll('.dropdown-menu.open').forEach(m => {
    if (m !== menu) m.classList.remove('open');
  });
  
  menu.classList.toggle('open');
}

// Image Slider
let currentSlide = 0;
let slides = [];

function initSlider() {
  slides = document.querySelectorAll('.slider-container img');
  if (slides.length > 0) showSlide(0);
}

function showSlide(n) {
  if (slides.length === 0) return;
  currentSlide = (n + slides.length) % slides.length;
  slides.forEach(slide => slide.style.display = 'none');
  if (slides[currentSlide]) slides[currentSlide].style.display = 'block';
}

function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }

// Form Validation
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  
  const inputs = form.querySelectorAll('input[required], textarea[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (input.value.trim() === '') {
      input.style.borderColor = '#ff6b35';
      isValid = false;
    } else {
      input.style.borderColor = '#dddddd';
    }
  });
  
  const emailInput = form.querySelector('input[type="email"]');
  if (emailInput && emailInput.value !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
      emailInput.style.borderColor = '#ff6b35';
      isValid = false;
    }
  }
  
  return isValid;
}

function submitForm(formId, event) {
  event.preventDefault();
  if (!validateForm(formId)) {
    alert('Please fill all required fields correctly!');
    return;
  }
  alert('Form submitted successfully!');
  document.getElementById(formId).reset();
}

// Search & Filter
function searchPackages() {
  const searchInput = document.getElementById('search-input');
  const filterSelect = document.getElementById('filter-select');
  
  if (!searchInput || !filterSelect) return;
  
  const searchTerm = searchInput.value.toLowerCase();
  const filterValue = filterSelect.value;
  
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const description = card.querySelector('p')?.textContent.toLowerCase() || '';
    
    const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
    const matchesFilter = filterValue === 'all' || card.dataset.category === filterValue;
    
    card.style.display = (matchesSearch && matchesFilter) ? 'flex' : 'none';
  });
}

// Booking Modal
function openBookingForm(packageName) {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    const input = document.getElementById('package-name');
    if (input) input.value = packageName;
    modal.classList.add('active');
  }
}

function closeBookingForm() {
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.remove('active');
}

function submitBooking(event) {
  event.preventDefault();
  const packageName = document.getElementById('package-name').value;
  const name = document.getElementById('booking-name').value;
  const email = document.getElementById('booking-email').value;
  const date = document.getElementById('booking-date').value;
  
  if (!name || !email || !date) {
    alert('Please fill all booking details!');
    return;
  }
  
  alert(`Booking confirmed!\nName: ${name}\nPackage: ${packageName}\nDate: ${date}`);
  closeBookingForm();
}

// Dark Mode
function toggleDarkMode() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Smooth Scroll
function smoothScroll(targetId) {
  const target = document.getElementById(targetId);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}

// Initialization
document.addEventListener('DOMContentLoaded', function() {
  loadTheme();
  initSlider();
  
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', toggleDropdown);
  });
  
  document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    if (nav && !nav.contains(event.target)) {
      const navMenu = document.querySelector('nav ul');
      if (navMenu) navMenu.classList.remove('open');
    }
  });
  
  const searchInput = document.getElementById('search-input');
  const filterSelect = document.getElementById('filter-select');
  if (searchInput) searchInput.addEventListener('input', searchPackages);
  if (filterSelect) filterSelect.addEventListener('change', searchPackages);
  
  window.addEventListener('click', function(event) {
    const modal = document.getElementById('booking-modal');
    if (modal && event.target === modal) closeBookingForm();
  });
});
