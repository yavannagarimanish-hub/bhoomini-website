(() => {
  'use strict';

  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  // Mobile navigation toggle
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Highlight active section in desktop nav on scroll
  const observedSections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && observedSections.length && navLinks.length) {
    const linkMap = new Map();
    navLinks.forEach((link) => {
      const hash = link.getAttribute('href');
      if (hash && hash.startsWith('#')) {
        linkMap.set(hash.slice(1), link);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeLink = linkMap.get(entry.target.id);
          navLinks.forEach((link) => link.classList.remove('is-active'));
          if (activeLink) {
            activeLink.classList.add('is-active');
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  // Copy email helper in Contact section
  if (copyBtn && copyFeedback) {
    let feedbackTimer;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'yavannagarimanish@gmail.com';
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      copyFeedback.textContent = copied
        ? `Copied ${email} to clipboard.`
        : `Email: ${email}`;

      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        copyFeedback.textContent = '';
      }, 4000);
    });
  }
})();
