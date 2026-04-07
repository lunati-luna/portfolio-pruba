/* ============================================
   MENÚ MOBILE — hamburguesa
   ============================================ */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Cerrar menú al hacer click en un link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* ============================================
   FADE-IN AL HACER SCROLL
   Agrega la clase .fade-in a cualquier elemento
   del HTML que quieras animar al entrar en pantalla
   ============================================ */
const fadeEls = document.querySelectorAll('.fade-in');

if (fadeEls.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Se anima solo una vez
        }
      });
    },
    { threshold: 0.15 }
  );

  fadeEls.forEach(el => observer.observe(el));
}

/* ============================================
   NAV ACTIVO — resalta el link de la sección visible
   ============================================ */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--text)'
            : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));

/* ============================================
   AÑO DINÁMICO EN EL FOOTER
   ============================================ */
const footerYear = document.querySelector('footer p');
if (footerYear) {
  footerYear.textContent = footerYear.textContent.replace(
    /\d{4}/,
    new Date().getFullYear()
  );
}
