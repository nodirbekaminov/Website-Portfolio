'use strict';

const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function setMenu(open) {
  hamburger.classList.toggle('active', open);
  navbar.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
hamburger.addEventListener('click', () => setMenu(!navbar.classList.contains('open')));
document.querySelectorAll('.navbar a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', event => {
  if (!navbar.contains(event.target) && !hamburger.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navbar.classList.contains('open')) {
    setMenu(false);
    hamburger.focus();
  }
});
window.matchMedia('(min-width: 769px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

const sections = [...document.querySelectorAll('section[id]')];
const navLinks = document.querySelectorAll('.navbar a');
const backTop = document.getElementById('backTop');
function updateScroll() {
  let current = sections[0].id;
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });
  navLinks.forEach(link => {
    const active = link.hash === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  backTop.classList.toggle('show', window.scrollY > 400);
  backTop.tabIndex = window.scrollY > 400 ? 0 : -1;
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 20);
}
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' }));

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => {
    observer.observe(element);
    element.classList.add('reveal-ready');
  });
}

const roles = ['Full Stack Developer', 'MERN Stack Developer', 'React Specialist', 'Node.js Developer'];
const typedEl = document.querySelector('.typed-text');
let role = 0;
let character = roles[0].length;
let deleting = true;
function typeRole() {
  if (reducedMotion.matches) { typedEl.textContent = roles[0]; return; }
  character += deleting ? -1 : 1;
  typedEl.textContent = roles[role].slice(0, character);
  let delay = deleting ? 40 : 85;
  if (character === 0) { deleting = false; role = (role + 1) % roles.length; delay = 300; }
  else if (character === roles[role].length && !deleting) { deleting = true; delay = 2000; }
  window.setTimeout(typeRole, delay);
}
window.setTimeout(typeRole, 2000);

const filterButtons = document.querySelectorAll('.portfolio-filter button');
const cards = document.querySelectorAll('.portfolio-card');
filterButtons.forEach(button => {
  button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  button.addEventListener('click', () => {
    filterButtons.forEach(item => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    cards.forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.cat !== button.dataset.filter;
      if (!card.hidden) card.classList.add('visible');
    });
  });
});

const dialog = document.getElementById('projectDialog');
document.querySelectorAll('.project-preview').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const card = link.closest('.portfolio-card');
  document.getElementById('projectTitle').textContent = card.querySelector('h3').textContent;
  document.getElementById('projectDescription').textContent = card.querySelector('.card-body > p:last-child').textContent;
  dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
} });

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
  window.location.href = `mailto:nodiraminov0101@gmail.com?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
  document.getElementById('formStatus').textContent = 'Continue in your email app to send. If it did not open, email nodiraminov0101@gmail.com directly.';
});
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.footer-sci a, .home-sci a').forEach(link => {
  link.setAttribute('aria-label', link.title || new URL(link.href).hostname);
});
