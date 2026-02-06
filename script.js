// SECTION: Smooth scroll & active nav
const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    const headerOffset = 72;
    const rect = target.getBoundingClientRect();
    const offsetTop = window.pageYOffset + rect.top - headerOffset;

    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});

// SECTION: Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
    });
  });
}

// SECTION: Active section highlighting
const sections = document.querySelectorAll('section[id]');

const onScroll = () => {
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    const id = section.getAttribute('id');
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const link = document.querySelector(`.nav-list a[href="#${id}"]`);

    if (!link) return;

    if (scrollPos >= top && scrollPos < top + height) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
};

window.addEventListener('scroll', onScroll);

// SECTION: Footer year
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
