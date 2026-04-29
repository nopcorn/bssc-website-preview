/**
 * BSSC Crypto Theme — Main JS
 */

(function () {
  'use strict';

  /* ---------- Sticky header on scroll ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const announcementBar = document.querySelector('.announcement-bar');
    let announcementHeight = announcementBar ? announcementBar.offsetHeight : 0;

    function onScroll() {
      const scrolled = window.scrollY > announcementHeight;
      header.classList.toggle('is-scrolled', scrolled);

      // Slide header up when scrolled past announcement bar
      if (announcementBar) {
        const offset = Math.min(window.scrollY, announcementHeight);
        header.style.transform = `translateY(-${offset}px)`;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Recalculate on resize
    window.addEventListener('resize', function () {
      announcementHeight = announcementBar ? announcementBar.offsetHeight : 0;
    }, { passive: true });
  }

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav-main');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  /* ---------- Logo marquee — handle clicks on linked logos ---------- */
  document.querySelectorAll('.logo-marquee a.logo-marquee__item').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      window.open(this.href, '_blank', 'noopener');
    });
  });

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Intersection Observer — fade-in on scroll ---------- */
  const fadeTargets = document.querySelectorAll(
    '.pillar-card, .news-card, .testimonial-card, .stat-item, .cta-banner'
  );

  if (fadeTargets.length > 0 && 'IntersectionObserver' in window) {
    // Add initial hidden state via CSS class
    fadeTargets.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    fadeTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Counter animation for stats ---------- */
  const statNumbers = document.querySelectorAll('.stat-item__number');

  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(function (el) {
      statsObserver.observe(el);
    });
  }

  function animateCounter(el) {
    var textContent = el.textContent.trim();
    var match = textContent.match(/^(\d+)/);
    if (!match) return;

    var target = parseInt(match[1], 10);
    var suffix = textContent.slice(match[1].length);
    var duration = 1500;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(target * eased);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }
})();
