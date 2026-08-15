const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const heroGraphic = document.querySelector('.hero-graphic');
const gridBoxes = document.querySelectorAll('.grid-box');

if (heroGraphic && gridBoxes.length) {
  let active = [...gridBoxes].findIndex((box) => box.classList.contains('filled'));
  if (active === -1) active = 0;
  let timer = null;
  let running = false;

  const randomDelay = () => 2200 + Math.random() * 2400;

  const nextIndex = () => {
    let next = active;
    while (next === active) {
      next = Math.floor(Math.random() * gridBoxes.length);
    }
    return next;
  };

  const step = () => {
    gridBoxes[active].classList.remove('filled');
    active = nextIndex();
    gridBoxes[active].classList.add('filled');
    if (running) timer = setTimeout(step, randomDelay());
  };

  const start = () => {
    if (running) return;
    running = true;
    timer = setTimeout(step, randomDelay());
  };

  const stop = () => {
    running = false;
    clearTimeout(timer);
    timer = null;
  };

  start();
  heroGraphic.addEventListener('mouseenter', stop);
  heroGraphic.addEventListener('mouseleave', start);
}
