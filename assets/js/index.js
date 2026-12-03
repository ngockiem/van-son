// Page behaviour for the static demo.
(function () {
      const heroSection = document.querySelector('.hero-section');
      const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
      const heroDots = Array.from(document.querySelectorAll('.hero-dot'));
      const progressBar = document.getElementById('hero-progress-bar');
      const prevBtn = document.getElementById('hero-prev');
      const nextBtn = document.getElementById('hero-next');
      let currentSlide = 0;
      let heroTimer = null;
      let exitCleanupTimer = null;
      let isPaused = false;
      const SLIDE_INTERVAL = 5000;

      function resetProgressBar() {
        if (!progressBar) return;
        progressBar.classList.remove('hero-progress-fill');
        void progressBar.offsetWidth;
        progressBar.classList.add('hero-progress-fill');
      }

      function goToSlide(index) {
        if (!heroSlides.length) return;
        const target = (index + heroSlides.length) % heroSlides.length;
        if (target === currentSlide && heroSlides[target].classList.contains('is-active')) {
          resetProgressBar();
          return;
        }

        if (exitCleanupTimer) {
          clearTimeout(exitCleanupTimer);
          exitCleanupTimer = null;
        }

        const prevIndex = currentSlide;

        heroSlides.forEach(function (slide, i) {
          if (i === target) {
            slide.classList.remove('is-exiting', 'is-active');
            slide.removeAttribute('aria-hidden');
            void slide.offsetWidth;
            slide.classList.add('is-active');
          } else if (i === prevIndex) {
            slide.classList.remove('is-active');
            slide.classList.add('is-exiting');
            slide.setAttribute('aria-hidden', 'true');
          } else {
            slide.classList.remove('is-active', 'is-exiting');
            slide.setAttribute('aria-hidden', 'true');
          }
        });

        exitCleanupTimer = setTimeout(function () {
          heroSlides.forEach(function (slide, i) {
            if (i !== target) {
              slide.classList.remove('is-exiting');
            }
          });
        }, 1650);

        heroDots.forEach(function (dot, i) {
          if (i === target) {
            dot.classList.remove('text-outline-variant', 'border-transparent');
            dot.classList.add('text-on-primary', 'border-accent');
            dot.setAttribute('aria-selected', 'true');
          } else {
            dot.classList.remove('text-on-primary', 'border-accent');
            dot.classList.add('text-outline-variant', 'border-transparent');
            dot.setAttribute('aria-selected', 'false');
          }
        });

        currentSlide = target;
        resetProgressBar();
      }

      function startAutoPlay() {
        if (heroTimer) clearInterval(heroTimer);
        if (isPaused) return;
        heroTimer = setInterval(function () {
          goToSlide(currentSlide + 1);
        }, SLIDE_INTERVAL);
      }

      if (heroSlides.length > 1) {
        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            goToSlide(currentSlide - 1);
            startAutoPlay();
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            goToSlide(currentSlide + 1);
            startAutoPlay();
          });
        }
        heroDots.forEach(function (dot) {
          dot.addEventListener('click', function () {
            const idx = parseInt(dot.getAttribute('data-slide-to'), 10);
            if (!isNaN(idx)) {
              goToSlide(idx);
              startAutoPlay();
            }
          });
        });
        if (heroSection) {
          heroSection.addEventListener('mouseenter', function () {
            isPaused = true;
            heroSection.classList.add('is-paused');
            if (heroTimer) clearInterval(heroTimer);
          });
          heroSection.addEventListener('mouseleave', function () {
            isPaused = false;
            heroSection.classList.remove('is-paused');
            startAutoPlay();
          });
        }
        startAutoPlay();
      }


      const swatchTrack = document.getElementById('swatch-track');
      const swatchViewport = swatchTrack ? swatchTrack.closest('.swatch-viewport') : null;
      const swatchPrev = document.getElementById('swatch-prev');
      const swatchNext = document.getElementById('swatch-next');

      if (swatchTrack && swatchTrack.children.length > 0) {
        const originalItems = Array.from(swatchTrack.children);
        const totalSwatches = originalItems.length;
        const cloneCount = Math.min(4, totalSwatches);

        for (let i = 0; i < cloneCount; i++) {
          const clone = originalItems[i].cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelectorAll('a, button, [tabindex]').forEach(function (el) {
            el.setAttribute('tabindex', '-1');
          });
          swatchTrack.appendChild(clone);
        }

        let swatchIndex = 0;
        let swatchTimer = null;
        let swatchPaused = false;
        let swatchSnapTimer = null;
        const SWATCH_INTERVAL = 3200;

        function getStepWidth() {
          const firstSlot = swatchTrack.children[0];
          return firstSlot ? firstSlot.getBoundingClientRect().width : 0;
        }

        function applySwatchTransform(idx, instant) {
          const stepW = getStepWidth();
          if (instant) {
            swatchTrack.classList.add('is-instant');
          } else {
            swatchTrack.classList.remove('is-instant');
          }
          swatchTrack.style.transform = 'translate3d(' + (-idx * stepW) + 'px, 0, 0)';
          if (instant) {
            void swatchTrack.offsetWidth;
            swatchTrack.classList.remove('is-instant');
          }
        }

        function stepSwatch(delta) {
          if (swatchSnapTimer) {
            clearTimeout(swatchSnapTimer);
            swatchSnapTimer = null;
          }
          if (delta > 0) {
            swatchIndex += 1;
            applySwatchTransform(swatchIndex, false);
            if (swatchIndex >= totalSwatches) {
              swatchSnapTimer = setTimeout(function () {
                swatchIndex = 0;
                applySwatchTransform(0, true);
              }, 880);
            }
          } else if (delta < 0) {
            if (swatchIndex <= 0) {
              swatchIndex = totalSwatches;
              applySwatchTransform(swatchIndex, true);
            }
            swatchIndex -= 1;
            applySwatchTransform(swatchIndex, false);
          }
        }

        function startSwatchAuto() {
          if (swatchTimer) clearInterval(swatchTimer);
          if (swatchPaused) return;
          swatchTimer = setInterval(function () {
            stepSwatch(1);
          }, SWATCH_INTERVAL);
        }

        if (swatchNext) {
          swatchNext.addEventListener('click', function () {
            stepSwatch(1);
            startSwatchAuto();
          });
        }
        if (swatchPrev) {
          swatchPrev.addEventListener('click', function () {
            stepSwatch(-1);
            startSwatchAuto();
          });
        }

        if (swatchViewport) {
          swatchViewport.addEventListener('mouseenter', function () {
            swatchPaused = true;
            if (swatchTimer) clearInterval(swatchTimer);
          });
          swatchViewport.addEventListener('mouseleave', function () {
            swatchPaused = false;
            startSwatchAuto();
          });
          swatchViewport.addEventListener('focusin', function () {
            swatchPaused = true;
            if (swatchTimer) clearInterval(swatchTimer);
          });
          swatchViewport.addEventListener('focusout', function () {
            swatchPaused = false;
            startSwatchAuto();
          });
        }

        window.addEventListener('resize', function () {
          applySwatchTransform(swatchIndex, true);
        });

        applySwatchTransform(0, true);
        startSwatchAuto();
      }

      document.querySelectorAll('.prod-line-slider').forEach(function (slider, sIdx) {
        const track = slider.querySelector('.prod-line-track');
        const viewport = slider.querySelector('.prod-line-viewport');
        const prevBtn = slider.querySelector('.prod-slide-prev');
        const nextBtn = slider.querySelector('.prod-slide-next');
        if (!track || track.children.length === 0) return;

        const originals = Array.from(track.children);
        const total = originals.length;
        const cloneCount = Math.min(3, total);
        for (let i = 0; i < cloneCount; i++) {
          const clone = originals[i].cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelectorAll('a, button, [tabindex]').forEach(function (el) {
            el.setAttribute('tabindex', '-1');
          });
          track.appendChild(clone);
        }

        let idx = 0;
        let snapTimer = null;
        let autoTimer = null;
        let paused = false;

        function stepWidth() {
          const first = track.children[0];
          return first ? first.getBoundingClientRect().width : 0;
        }

        function apply(i, instant) {
          const w = stepWidth();
          if (instant) track.classList.add('is-instant');
          else track.classList.remove('is-instant');
          track.style.transform = 'translate3d(' + (-i * w) + 'px, 0, 0)';
          if (instant) {
            void track.offsetWidth;
            track.classList.remove('is-instant');
          }
        }

        function step(delta) {
          if (snapTimer) {
            clearTimeout(snapTimer);
            snapTimer = null;
          }
          if (delta > 0) {
            idx += 1;
            apply(idx, false);
            if (idx >= total) {
              snapTimer = setTimeout(function () {
                idx = 0;
                apply(0, true);
              }, 730);
            }
          } else {
            if (idx <= 0) {
              idx = total;
              apply(idx, true);
            }
            idx -= 1;
            apply(idx, false);
          }
        }

        function startAuto() {
          if (autoTimer) clearInterval(autoTimer);
          if (paused) return;
          autoTimer = setInterval(function () {
            step(1);
          }, 4000 + sIdx * 350);
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            step(1);
            startAuto();
          });
        }
        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            step(-1);
            startAuto();
          });
        }
        if (viewport) {
          viewport.addEventListener('mouseenter', function () {
            paused = true;
            if (autoTimer) clearInterval(autoTimer);
          });
          viewport.addEventListener('mouseleave', function () {
            paused = false;
            startAuto();
          });
        }

        window.addEventListener('resize', function () {
          apply(idx, true);
        });

        apply(0, true);
        startAuto();
      });
    
    })();
