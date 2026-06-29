// animation.js — animate stat numbers and skill bars once visible
document.addEventListener("DOMContentLoaded", () => {
  const stats = document.querySelectorAll(".stat h3");
  const bars = document.querySelectorAll(".progress-bar");

  const animateStat = (el) => {
    const raw = el.textContent.trim();
    const match = raw.match(/\d+/);
    if (!match) return;
    const target = parseInt(match[0], 10);
    const suffix = raw.replace(match[0], "");
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = `${current}${suffix}`;
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
  };

  const fillBar = (el) => {
    el.style.setProperty("--fill", el.dataset.fill || "0%");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.matches(".stat h3")) animateStat(entry.target);
        if (entry.target.matches(".progress-bar")) fillBar(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  stats.forEach((el) => observer.observe(el));
  bars.forEach((el) => observer.observe(el));
});
