const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  const toggleMenu = (event) => {
    event.preventDefault();
    siteNav.classList.toggle('show');
    menuToggle.classList.toggle('open');
  };

  if (window.PointerEvent) {
    menuToggle.addEventListener('pointerup', toggleMenu);
  } else {
    menuToggle.addEventListener('click', toggleMenu);
    menuToggle.addEventListener('touchend', toggleMenu, { passive: false });
  }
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
