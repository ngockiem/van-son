/**
 * Shared UI behaviour for all Vân Sơn Atelier demo pages.
 * Extracted from the original per-page inline scripts.
 */
(function () {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOpenIcon = mobileBtn?.querySelector('[data-menu-icon-open]');
  const menuCloseIcon = mobileBtn?.querySelector('[data-menu-icon-close]');

  if (mobileBtn && mobileMenu) {
    function setMobileMenu(open) {
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileBtn.setAttribute('aria-label', open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
      document.body.classList.toggle('menu-open', open);

      if (menuOpenIcon) {
        menuOpenIcon.classList.toggle('opacity-0', open);
        menuOpenIcon.classList.toggle('-rotate-90', open);
        menuOpenIcon.classList.toggle('scale-75', open);
      }
      if (menuCloseIcon) {
        menuCloseIcon.classList.toggle('opacity-0', !open);
        menuCloseIcon.classList.toggle('-rotate-90', !open);
        menuCloseIcon.classList.toggle('scale-75', !open);
        menuCloseIcon.classList.toggle('rotate-0', open);
        menuCloseIcon.classList.toggle('scale-100', open);
      }
    }

    mobileBtn.addEventListener('click', function () {
      setMobileMenu(!mobileMenu.classList.contains('is-open'));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMobileMenu(false);
        mobileBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && mobileMenu.classList.contains('is-open')) {
        setMobileMenu(false);
      }
    });
  }

  // Header: nằm dưới thanh thông báo ở đầu trang, chuyển sang fixed khi
  // thanh thông báo cuộn khỏi màn hình; spacer giữ nguyên chiều cao.
  const siteHeader = document.getElementById('site-header');
  const headerSpacer = document.getElementById('header-spacer');
  const demoNotice = document.getElementById('demo-notice');

  if (siteHeader && headerSpacer) {
    let headerHeight = 0;
    let noticeHeight = 0;
    let isFixed = false;

    function measure() {
      headerHeight = siteHeader.offsetHeight || 0;
      noticeHeight = demoNotice ? demoNotice.offsetHeight || 0 : 0;
      document.documentElement.style.setProperty('--site-header-h', headerHeight + 'px');
      if (isFixed) headerSpacer.style.height = headerHeight + 'px';
    }

    function syncHeader() {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const shouldFix = y >= noticeHeight && headerHeight > 0;
      if (shouldFix === isFixed) return;

      isFixed = shouldFix;
      siteHeader.classList.toggle('is-fixed', isFixed);
      headerSpacer.classList.toggle('hidden', !isFixed);
      headerSpacer.style.height = isFixed ? headerHeight + 'px' : '0px';
    }

    measure();
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
    window.addEventListener('resize', function () {
      measure();
      syncHeader();
    }, { passive: true });

    // Font/logo có thể đổi chiều cao sau khi tải xong.
    window.addEventListener('load', function () {
      measure();
      syncHeader();
    });
  }

  // Đồng bộ trạng thái aria-expanded cho dropdown "Về Vân Sơn".
  document.querySelectorAll('.nav-dropdown-trigger').forEach(function (trigger) {
    const triggerLink = trigger.querySelector('a[aria-haspopup]');
    if (!triggerLink) return;
    function setExpanded(value) {
      triggerLink.setAttribute('aria-expanded', value ? 'true' : 'false');
    }
    trigger.addEventListener('mouseenter', function () { setExpanded(true); });
    trigger.addEventListener('mouseleave', function () { setExpanded(false); });
    trigger.addEventListener('focusin', function () { setExpanded(true); });
    trigger.addEventListener('focusout', function (event) {
      if (!trigger.contains(event.relatedTarget)) setExpanded(false);
    });
  });

  const dealerForm = document.getElementById('dealer-form');
  const dealerInput = document.getElementById('dealer-email');
  const dealerFeedback = document.getElementById('dealer-feedback');

  if (dealerForm && dealerInput && dealerFeedback) {
    dealerForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const value = dealerInput.value.trim();
      dealerFeedback.classList.remove('hidden');

      if (!value) {
        dealerFeedback.textContent = 'Vui lòng nhập email hoặc số điện thoại liên hệ.';
      } else {
        dealerFeedback.textContent = 'Cảm ơn quý đối tác. Bộ phận phát triển đại lý sẽ liên hệ trong 24 giờ.';
        dealerInput.value = '';
      }
    });
  }

  const backToTopBtn = document.getElementById('back-to-top-btn');

  if (backToTopBtn) {
    function syncBackToTop() {
      const isPageTall = document.documentElement.scrollHeight > window.innerHeight * 1.45;
      const isScrolledEnough = window.scrollY > 320;
      backToTopBtn.classList.toggle('is-visible', isPageTall && isScrolledEnough);
    }

    function scrollToTopSmooth() {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const start = window.scrollY || document.documentElement.scrollTop || 0;
      if (reduce || start <= 0) {
        window.scrollTo(0, 0);
        return;
      }

      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';

      const duration = Math.min(900, Math.max(480, start * 0.4));
      const startTime = performance.now();
      let cancelled = false;
      let frame = 0;

      function cleanup() {
        window.removeEventListener('wheel', cancel);
        window.removeEventListener('touchstart', cancel);
        window.removeEventListener('keydown', cancel);
      }

      function cancel() {
        cancelled = true;
        cancelAnimationFrame(frame);
        cleanup();
        root.style.scrollBehavior = previousBehavior;
      }

      function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function step(now) {
        if (cancelled) return;
        const progress = Math.min((now - startTime) / duration, 1);
        window.scrollTo(0, Math.round(start * (1 - easeOutCubic(progress))));
        if (progress < 1) {
          frame = requestAnimationFrame(step);
        } else {
          cleanup();
          root.style.scrollBehavior = previousBehavior;
        }
      }

      window.addEventListener('wheel', cancel, { passive: true });
      window.addEventListener('touchstart', cancel, { passive: true });
      window.addEventListener('keydown', cancel);
      frame = requestAnimationFrame(step);
    }

    window.addEventListener('scroll', syncBackToTop, { passive: true });
    window.addEventListener('resize', syncBackToTop, { passive: true });
    backToTopBtn.addEventListener('click', scrollToTopSmooth);
    syncBackToTop();
  }
})();
