/* ===========================
   app.js – Interactions & Animations
   =========================== */

(function () {
  'use strict';

  /* ===== PAGE LOADER ===== */
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('page-loader');
      if (loader) loader.classList.add('hidden');
      // Kick off hero animations after loader
      triggerHeroAnimations();
    }, 1900);
  });

  function triggerHeroAnimations() {
    // Animate hero elements in sequence
    const heroElements = document.querySelectorAll('.hero [data-animate]');
    heroElements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('in-view');
      }, i * 200);
    });
    // Start counter animation
    startCounters();
    // Start typewriter
    startTypewriter();
  }

  /* ===== CUSTOM CURSOR ===== */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateCursorRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateCursorRing);
  }
  animateCursorRing();

  // Hover effect on interactive elements
  const hoverEls = document.querySelectorAll('a, button, [data-hover]');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
  });

  /* ===== NAVBAR SCROLL ===== */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Sticky glass effect
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });

    // Trigger scroll animations
    animateOnScroll();
  });

  /* ===== MOBILE MENU ===== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.classList.remove('open');
    });
  });

  /* ===== THEME TOGGLE ===== */
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;

  // Load saved theme
  const savedTheme = localStorage.getItem('gka-theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('gka-theme', next);
  });

  /* ===== TYPEWRITER EFFECT ===== */
  const roles = [
    'DevOps Engineer',
    'Cloud Architect',
    'Infrastructure Specialist',
    'CI/CD Expert',
    'Kubernetes Master',
    'Automation Engineer',
  ];
  const typedEl = document.getElementById('typed-role');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeTimer;

  function startTypewriter() {
    if (!typedEl) return;
    typeTimer = setTimeout(typeLoop, 500);
  }

  function typeLoop() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typedEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 60 : 100;
    if (!isDeleting && charIndex === currentRole.length) {
      speed = 2200; // pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }
    typeTimer = setTimeout(typeLoop, speed);
  }

  /* ===== COUNTER ANIMATION ===== */
  function startCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      let current = 0;
      const increment = target / 40;
      const step = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(step);
        } else {
          counter.textContent = target;
        }
      };
      step();
    });
  }

  /* ===== SCROLL ANIMATIONS (IntersectionObserver) ===== */
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.getAttribute('data-delay') || 0);
        setTimeout(() => {
          el.classList.add('in-view');
          // Animate skill bars
          if (el.classList.contains('skill-category') || el.closest('.skill-category')) {
            const chips = el.querySelectorAll ? el.querySelectorAll('.skill-chip') : [];
            chips.forEach((chip, i) => {
              setTimeout(() => {
                chip.classList.add('animated');
              }, i * 120);
            });
          }
        }, delay);
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  // Skill chip observer — separate for more control
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const chips = entry.target.querySelectorAll('.skill-chip');
        chips.forEach((chip, i) => {
          setTimeout(() => chip.classList.add('animated'), 200 + i * 100);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  function animateOnScroll() {
    const animEls = document.querySelectorAll('[data-animate]:not(.in-view):not(.hero *)');
    animEls.forEach(el => observer.observe(el));
  }

  // Initial observation
  document.querySelectorAll('[data-animate]:not(.hero *)').forEach(el => observer.observe(el));
  document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

  /* ===== PARALLAX HERO ORBS ===== */
  document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.orb');
    const rx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ry = (e.clientY / window.innerHeight - 0.5) * 2;
    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 12;
      orb.style.transform = `translate(${rx * factor}px, ${ry * factor}px)`;
    });
  });

  /* ===== CONTACT FORM ===== */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = document.getElementById('contact-submit-btn');
      const nameVal = document.getElementById('contact-name').value;
      const emailVal = document.getElementById('contact-email').value;
      const messageVal = document.getElementById('contact-message').value;

      if (!nameVal || !emailVal || !messageVal) return;

      // Simulate sending
      btn.disabled = true;
      btn.querySelector('span').textContent = 'Sending...';

      setTimeout(() => {
        formSuccess.classList.add('show');
        contactForm.reset();
        btn.disabled = false;
        btn.querySelector('span').textContent = 'Send Message';
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1200);
    });
  }

  /* ===== SMOOTH REVEAL FOR TIMELINE ON SCROLL ===== */
  const timelineItems = document.querySelectorAll('.timeline-item');
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.querySelector('[data-animate]').classList.add('in-view');
        }, 150 * Array.from(timelineItems).indexOf(entry.target));
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  timelineItems.forEach(item => timelineObserver.observe(item));

  /* ===== NAV SMOOTH CLOSE ON LINK CLICK ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  /* ===== CARD TILT EFFECT ===== */
  const tiltCards = document.querySelectorAll('.project-card, .cert-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ===== BACK TO TOP ON LOGO CLICK ===== */
  const navLogo = document.querySelector('.nav-logo');
  if (navLogo) {
    navLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  console.log('🚀 Geo K Augustine Portfolio loaded!');
})();
