// script.js
// Keeps the footer year current and fades sections in as they scroll into view.
// The site works the same with JavaScript off.

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const sections = document.querySelectorAll('main section');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  sections.forEach((section, i) => {
    if (i === 0) return; // first section is already on screen
    section.classList.add('reveal');
    observer.observe(section);
  });
});
