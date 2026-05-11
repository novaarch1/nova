/* ============================================
   Nova Portfolio — Main JS
   ============================================ */

'use strict';

/* ---------- Theme toggle ---------- */
(function initTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const root = document.documentElement;

  function getTheme() {
    return root.getAttribute('data-theme') || 'dark';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  // Set correct aria-label on load
  btn.setAttribute('aria-label', getTheme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');

  btn.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';

    // Animate the icon swap with a quick flip
    btn.style.transform = 'rotate(180deg) scale(0.8)';
    setTimeout(() => {
      setTheme(next);
      btn.style.transform = '';
    }, 150);
  });

  // Sync with OS preference changes (when no manual override)
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'light' : 'dark');
    }
  });
})();

/* ---------- Header scroll state ---------- */
(function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---------- Mobile nav toggle ---------- */
(function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();

/* ---------- Scroll-spy (active nav link) ---------- */
(function initScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (!navLinks.length) return;

  const sections = Array.from(navLinks)
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const mid = window.scrollY + window.innerHeight / 3;
    let active = null;
    for (const section of sections) {
      if (section.offsetTop <= mid) active = section;
    }
    navLinks.forEach(a => {
      a.classList.toggle(
        'active',
        active && a.getAttribute('href') === '#' + active.id
      );
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---------- Intersection Observer animations ---------- */
(function initAnimations() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: show all immediately
    document.querySelectorAll('[data-animate]').forEach(el => {
      el.classList.add('in-view');
    });
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));
})();

/* ---------- Hero particles ---------- */
(function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const COUNT = 20;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${20 + Math.random() * 60}%;
      animation-delay: ${Math.random() * 6}s;
      animation-duration: ${4 + Math.random() * 4}s;
      opacity: ${0.2 + Math.random() * 0.5};
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
    `;
    fragment.appendChild(p);
  }

  container.appendChild(fragment);
})();

/* ---------- Typed role effect ---------- */
(function initTyped() {
  const el = document.getElementById('typed-role');
  if (!el) return;

  const roles = [
    'Software Development Engineer II',
    'Backend Systems Engineer',
    'Distributed Systems Builder',
    'Kafka & DynamoDB Enthusiast',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  const TYPING_SPEED = 55;
  const DELETE_SPEED  = 28;
  const PAUSE_AFTER   = 2200;
  const PAUSE_BEFORE  = 350;

  function tick() {
    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, PAUSE_BEFORE);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        if (isPaused) return;
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
          tick();
        }, PAUSE_AFTER);
        return;
      }
      setTimeout(tick, TYPING_SPEED);
    }
  }

  // Start after initial role is shown
  setTimeout(tick, PAUSE_AFTER);
})();

/* ---------- Smooth scroll polyfill fallback ---------- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ---------- Keyboard nav for mobile menu ---------- */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const links = document.getElementById('nav-links');
    const toggle = document.getElementById('nav-toggle');
    if (links && links.classList.contains('open')) {
      links.classList.remove('open');
      toggle && toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle && toggle.focus();
    }
  }
});
