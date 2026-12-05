/* ==========================================================================
   Main Interactive Logic — Dr. Nashwan Al-Kulaibi Multi-Page Website
   ========================================================================== */

(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll Shadow
     ------------------------------------------------------------------------ */
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const setDrawerOpen = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
    mobileDrawer.hidden = !isOpen;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = el.getAttribute('data-delay');
          if (delay) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add('revealed');
          observer.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('revealed'));
  }

  /* ------------------------------------------------------------------------
     4. Copy WhatsApp Number + Toast Feedback (Contact Page)
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  const copyButtons = Array.from(document.querySelectorAll('[data-copy]'));
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  };

  const copyText = async (value) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await copyText(value);
        showToast(`تم نسخ رقم الواتساب: ${value}`);
      } catch {
        showToast(`رقم الواتساب: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Dynamic Year across Footers
     ------------------------------------------------------------------------ */
  const yearText = String(new Date().getFullYear());
  document.querySelectorAll('.current-year').forEach((el) => {
    el.textContent = yearText;
  });
})();
