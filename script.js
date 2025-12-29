// ===== Helpers =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== Mobile nav =====
const navToggle = $("#navToggle");
const navLinks = $("#navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu on link click
  $$(".navlink").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("show");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ===== Footer year =====
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Skills animation on scroll =====
const skillsWrap = $("#skillsWrap");

if (skillsWrap) {
  const fills = skillsWrap.querySelectorAll(".fill");
  const labels = skillsWrap.querySelectorAll("[data-pct-label]");
  let skillsAnimated = false;

  function animateSkills() {
    if (skillsAnimated) return;
    skillsAnimated = true;

    fills.forEach((fill, idx) => {
      const target = Number(fill.dataset.pct) || 0;

      // Animate bar width
      setTimeout(() => {
        fill.style.width = target + "%";
      }, idx * 150);

      // Animate percentage number
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        if (labels[idx]) {
          labels[idx].textContent = current + "%";
        }
      }, 18);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) animateSkills();
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(skillsWrap);
}

// ===== Contact form validation =====
const form = $("#contactForm");
const nameInput = $("#name");
const emailInput = $("#email");
const messageInput = $("#message");

const nameErr = $("#nameErr");
const emailErr = $("#emailErr");
const msgErr = $("#msgErr");
const successMsg = $("#successMsg");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function setError(el, msg) {
  if (el) el.textContent = msg;
}

function clearError(el) {
  if (el) el.textContent = "";
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;

    if (!nameInput.value.trim()) {
      setError(nameErr, "Name is required");
      valid = false;
    } else {
      clearError(nameErr);
    }

    if (!isValidEmail(emailInput.value)) {
      setError(emailErr, "Enter a valid email");
      valid = false;
    } else {
      clearError(emailErr);
    }

    if (!messageInput.value.trim()) {
      setError(msgErr, "Message cannot be empty");
      valid = false;
    } else {
      clearError(msgErr);
    }

    if (valid) {
      successMsg.textContent = "Message sent successfully!";
      form.reset();

      setTimeout(() => {
        successMsg.textContent = "";
      }, 3000);
    }
  });
}
