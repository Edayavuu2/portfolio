// darkmode.js — light/dark theme toggle, remembers the choice
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const stored = localStorage.getItem("theme");

  const apply = (theme) => {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (toggle) toggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      root.removeAttribute("data-theme");
      if (toggle) toggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  };

  apply(stored || "light");

  if (toggle) {
    toggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      localStorage.setItem("theme", next);
      apply(next);
    });
  }
});
