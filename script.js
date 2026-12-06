// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// 2. Contact Form Email Validation
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const formError = document.getElementById("form-error");

contactForm.addEventListener("submit", (e) => {
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailValue || !emailPattern.test(emailValue)) {
    e.preventDefault();
    formError.textContent = "Please enter a valid email address.";
  } else {
    e.preventDefault();
    formError.style.color = "#22c55e";
    formError.textContent = "Thank you! Your message has been sent.";
    contactForm.reset();
  }
});

// 3. Back to Top Button
const backToTopBtn = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  backToTopBtn.style.display = window.scrollY > 250 ? "block" : "none";
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
