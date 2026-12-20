
/* =========================================
   ROHINI PORTFOLIO — ADVANCED JAVASCRIPT
========================================= */

document.documentElement.classList.add("js");

// DOM ELEMENTS
const menuButton = document.querySelector("#menu-btn");
const navLinks = document.querySelector("#nav-links");
const themeButton = document.querySelector("#theme-btn");
const form = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");


// =========================================
// 1. MOBILE NAVIGATION
// =========================================

function closeMenu() {
  if (!menuButton || !navLinks) return;

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
}

if (menuButton && navLinks) {

  menuButton.addEventListener("click", () => {

    const isOpen =
      menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu"
    );

    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}


// =========================================
// 2. DARK / LIGHT THEME
// =========================================

function updateTheme(theme) {

  document.documentElement.dataset.theme = theme;

  if (themeButton) {
    const isLight = theme === "light";

    themeButton.textContent = isLight ? "☾" : "☼";

    themeButton.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
  }
}

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
  console.warn("Theme preference could not be loaded.");
}

updateTheme(savedTheme);

if (themeButton) {

  themeButton.addEventListener("click", () => {

    const currentTheme =
      document.documentElement.dataset.theme;

    const newTheme =
      currentTheme === "light" ? "dark" : "light";

    updateTheme(newTheme);

    try {
      localStorage.setItem("portfolio-theme", newTheme);
    } catch (error) {
      console.warn("Theme preference could not be saved.");
    }
  });
}


// =========================================
// 3. PROJECT FILTER SYSTEM
// =========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const filter = button.dataset.filter;

    filterButtons.forEach(item => {

      const active = item === button;

      item.classList.toggle("active", active);

      item.setAttribute(
        "aria-pressed",
        String(active)
      );
    });

    projectCards.forEach(card => {

      const category = card.dataset.category;

      const shouldShow =
        filter === "all" || category === filter;

      card.hidden = !shouldShow;

    });

  });

});


// =========================================
// 4. SCROLL REVEAL ANIMATIONS
// =========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("is-visible");
  });

}


// =========================================
// 5. CONTACT FORM VALIDATION
// =========================================

if (form) {

  form.addEventListener("submit", event => {

    event.preventDefault();

    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();

    if (!name || !email || !message) {

      formMessage.textContent =
        "Please fill in all the fields.";

      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

      formMessage.textContent =
        "Please enter a valid email address.";

      return;
    }

    const recipient = "hello@example.com";

    const subject =
      `Portfolio message from ${name}`;

    const body =
      `Hello Rohini,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;

    const mailtoLink =
      `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formMessage.textContent =
      "Opening your email application...";

    window.location.href = mailtoLink;

  });

}


// =========================================
// 6. DYNAMIC FOOTER YEAR
// =========================================

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// =========================================
// 7. CLOSE MENU WHEN CLICKING OUTSIDE
// =========================================

document.addEventListener("click", event => {

  if (
    menuButton &&
    navLinks &&
    !menuButton.contains(event.target) &&
    !navLinks.contains(event.target)
  ) {
    closeMenu();
  }

});


// =========================================
// 8. CONSOLE WELCOME MESSAGE
// =========================================

console.log(
  "%c Welcome to Rohini's Portfolio! ",
  "background:#a78bfa;color:#090910;font-size:16px;font-weight:bold;padding:10px;"
);

console.log("Designed and developed with creativity.");
