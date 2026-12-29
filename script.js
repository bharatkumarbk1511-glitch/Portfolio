/**
 * Bharat Kumar Portfolio — Interactive Enhancements
 * Vanilla JS: Responsive Popover Nav, Scroll Progress Fallback,
 * Scrollspy, Scroll Reveal, Subtle 3D Card Tilt & Copy Email.
 */

(() => {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Conditional Popover Polyfill (for older browsers)
     ------------------------------------------------------------------------ */
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(
      () => {
        // Fallback: menu remains accessible as a standard list if offline
      }
    );
  }

  /* ------------------------------------------------------------------------
     2. Responsive Site Navigation (Inline vs. Popover)
     ------------------------------------------------------------------------ */
  const initResponsiveNav = () => {
    const header = document.getElementById('site-header');
    const inner = header?.querySelector('.header-inner');
    const menu = document.getElementById('site-menu');
    if (!header || !inner || !menu) return;

    let lastMeasuredWidth = 0;

    const updateNavLayout = () => {
      const wasWide = header.classList.contains('is-wide');
      const currentWidth = header.clientWidth;

      // Avoid layout thrashing while collapsed unless header grew
      if (!wasWide && currentWidth <= lastMeasuredWidth) return;

      const wasOpen = !wasWide && menu.matches(':popover-open');

      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth;

      if (fitsInline) {
        lastMeasuredWidth = 0;
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        lastMeasuredWidth = currentWidth;
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if popover cannot be reopened immediately
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    // Close mobile popover when a navigation link is clicked
    menu.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (link && !header.classList.contains('is-wide') && typeof menu.hidePopover === 'function') {
        try {
          menu.hidePopover();
        } catch {
          // Ignore if already closed
        }
      }
    });

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateNavLayout);
      observer.observe(header);
      observer.observe(menu);
    } else {
      window.addEventListener('resize', updateNavLayout, { passive: true });
    }

    updateNavLayout();
  };

  /* ------------------------------------------------------------------------
     3. Scroll Progress Indicator Fallback
     ------------------------------------------------------------------------ */
  const initScrollProgressFallback = () => {
    const progressEl = document.getElementById('scroll-progress');
    if (!progressEl) return;

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline', 'scroll()');

    if (supportsScrollTimeline || prefersReducedMotion()) return;

    let ticking = false;

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateProgress();
  };

  /* ------------------------------------------------------------------------
     4. Scrollspy (Active Section Link Highlighting)
     ------------------------------------------------------------------------ */
  const initScrollspy = () => {
    const navLinks = Array.from(document.querySelectorAll('.site-menu .nav-link[href^="#"]'));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href')?.slice(1);
        const section = id ? document.getElementById(id) : null;
        return section ? { link, section } : null;
      })
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const setActiveLink = (activeLink) => {
      for (const { link } of sections) {
        if (link === activeLink) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const match = sections.find((item) => item.section === visible[0].target);
          if (match) setActiveLink(match.link);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.4, 0.7],
      }
    );

    for (const { section } of sections) {
      observer.observe(section);
    }
  };

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const initScrollReveal = () => {
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!revealEls.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el, index) => {
      // Subtle stagger for elements in the same viewport group
      const delay = Math.min((index % 4) * 70, 210);
      el.style.transitionDelay = `${delay}ms`;
      observer.observe(el);
    });
  };

  /* ------------------------------------------------------------------------
     6. Subtle 3D Tilt on Project Cards
     ------------------------------------------------------------------------ */
  const initCardTilt = () => {
    const canHover = window.matchMedia('(hover: hover)').matches;
    if (!canHover || prefersReducedMotion()) return;

    const cards = document.querySelectorAll('[data-tilt]');
    const maxTilt = 4.5; // degrees — subtle and editorial

    cards.forEach((card) => {
      let frameId = null;

      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        const rotateY = (x * maxTilt * 2).toFixed(2);
        const rotateX = (-y * maxTilt * 2).toFixed(2);

        if (frameId) cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(() => {
          card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
      });

      card.addEventListener('pointerleave', () => {
        if (frameId) cancelAnimationFrame(frameId);
        card.style.transform = '';
      });
    });
  };

  /* ------------------------------------------------------------------------
     7. Copy Email to Clipboard
     ------------------------------------------------------------------------ */
  const initCopyEmail = () => {
    const copyBtn = document.getElementById('copy-email-btn');
    const copyLabel = document.getElementById('copy-email-label');
    const copyStatus = document.getElementById('copy-status');
    if (!copyBtn || !copyLabel) return;

    const email = copyBtn.dataset.email || 'bharatkumarbk1511@gmail.com';
    let resetTimer = null;

    const showCopiedState = () => {
      copyBtn.classList.add('copied');
      copyLabel.textContent = 'Copied!';
      if (copyStatus) {
        copyStatus.textContent = 'Email address copied to clipboard.';
      }

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('copied');
        copyLabel.textContent = 'Copy';
        if (copyStatus) copyStatus.textContent = '';
      }, 2200);
    };

    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          tempInput.remove();
        }
        showCopiedState();
      } catch {
        if (copyStatus) {
          copyStatus.textContent = `Please copy manually: ${email}`;
        }
      }
    });
  };

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initResponsiveNav();
    initScrollProgressFallback();
    initScrollspy();
    initScrollReveal();
    initCardTilt();
    initCopyEmail();
  });
})();
