// script.js — small general-purpose page behaviours
document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Swap the hamburger icon to a close icon while the mobile menu is open
  const toggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    const icon = toggle.querySelector("i");
    const observer = new MutationObserver(() => {
      if (!icon) return;
      icon.className = navLinks.classList.contains("open")
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";
    });
    observer.observe(navLinks, { attributes: true, attributeFilter: ["class"] });
  }
});
