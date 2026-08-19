const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  const setMenuState = (open) => {
    siteNav.classList.toggle('show', open);
    menuToggle.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  const toggleMenu = (event) => {
    event.preventDefault();
    setMenuState(!siteNav.classList.contains('show'));
  };

  const closeMenu = () => setMenuState(false);

  if (window.PointerEvent) {
    menuToggle.addEventListener('pointerup', toggleMenu);
  } else {
    menuToggle.addEventListener('click', toggleMenu);
    menuToggle.addEventListener('touchend', toggleMenu, { passive: false });
  }

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('pointerup', (event) => {
    if (!siteNav.classList.contains('show')) {
      return;
    }

    const target = event.target;
    if (!siteNav.contains(target) && !menuToggle.contains(target)) {
      closeMenu();
    }
  });
}

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// The navigation toggle remains the only client-side interaction.
const contactForm = document.querySelector('.contact-form');
