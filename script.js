document.documentElement.classList.add("js");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
// === Плавная прокрутка ===
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      const header = document.querySelector('header');
      const top = window.scrollY + target.getBoundingClientRect().top - header.offsetHeight - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: motion.matches ? 'instant' : 'smooth' });
    }
  });
});

// === Анимации при прокрутке + фиксированная шапка ===
function updateOnScroll() {
  const header = document.querySelector('header');
  const elements = document.querySelectorAll('section');

  // sticky header
  if (window.scrollY > 100) {
    header.classList.add('sticky');
  } else {
    header.classList.remove('sticky');
  }

  // Появление элементов
  elements.forEach(el => {
    const rect = el.getBoundingClientRect().top;
    if (rect < window.innerHeight / 1.2) el.classList.add('visible');
  });

  // Кнопка наверх
  const toTop = document.getElementById('toTop');
  toTop.style.display = window.scrollY > 500 ? 'block' : 'none';
}
window.addEventListener('scroll', updateOnScroll);
// Запуск сразу при загрузке — иначе контент остаётся невидимым (opacity: 0)
// до первой прокрутки страницы пользователем.
window.addEventListener('DOMContentLoaded', updateOnScroll);

// === Кнопка наверх ===
document.getElementById('toTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: motion.matches ? 'instant' : 'smooth' });
});

// === Управление слайдером ===
const slider = document.querySelector(".hero-slider");
const toggle = document.querySelector(".slider-toggle");
function syncSliderMotion() {
  toggle.disabled = motion.matches;
  if (motion.matches) slider.classList.remove("paused");
  const paused = slider.classList.contains("paused");
  toggle.setAttribute("aria-pressed", String(paused));
  toggle.setAttribute("aria-label", paused ? "Возобновить слайдер" : "Приостановить слайдер");
  toggle.textContent = paused ? "Продолжить" : "Пауза";
}
toggle.addEventListener("click", () => { slider.classList.toggle("paused"); syncSliderMotion(); });
motion.addEventListener("change", syncSliderMotion);
syncSliderMotion();
