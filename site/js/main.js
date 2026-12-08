// 0815 Brands GmbH – kleines Script ohne Bibliotheken:
// Handy-Menü, Header-Linie, Jahreszahl
document.documentElement.classList.remove('no-js');

document.addEventListener('DOMContentLoaded', function () {
  /* ---------- Menü ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var offen = nav.classList.toggle('offen');
      menuBtn.setAttribute('aria-expanded', offen ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', offen ? 'Menü schließen' : 'Menü öffnen');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('offen');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Menü öffnen');
      }
    });
  }

  /* ---------- Header-Linie beim Scrollen ---------- */
  var header = document.querySelector('.header');
  var onScroll = function () { if (header) header.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Jahreszahl ---------- */
  document.querySelectorAll('.jahr').forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
