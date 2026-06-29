// scroll.js — show/hide and trigger the back-to-top button
document.addEventListener("DOMContentLoaded", () => {
  const topBtn = document.getElementById("topBtn");
  if (!topBtn) return;

  window.addEventListener(
    "scroll",
    () => {
      topBtn.classList.toggle("show", window.scrollY > 400);
    },
    { passive: true }
  );

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
