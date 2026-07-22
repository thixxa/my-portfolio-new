const yearElement = document.getElementById('year');
const menuButton = document.getElementById('menuButton');
const siteNav = document.getElementById('siteNav');

yearElement.textContent = new Date().getFullYear();

menuButton?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});
