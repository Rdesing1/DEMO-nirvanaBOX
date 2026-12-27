// Menu movil
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });



// Parallax del hero
const fondo = document.querySelector('.hero-bg');

if (fondo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    fondo.style.translate = `0 ${window.scrollY * 0.4}px`;
  }, { passive: true });
}