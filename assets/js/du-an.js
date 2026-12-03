// Page behaviour for the static demo.
(function () {
      const filterBtns = Array.from(document.querySelectorAll('.project-filter-btn'));
      const projectCards = Array.from(document.querySelectorAll('.project-card'));
      const projectCount = document.getElementById('project-count');

      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const cat = btn.dataset.filter;

          filterBtns.forEach(function (b) {
            const active = b === btn;
            b.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active) {
              b.classList.remove('bg-surface', 'text-on-surface', 'border-outline-variant', 'hover:border-primary');
              b.classList.add('bg-primary', 'text-on-primary', 'border-primary');
            } else {
              b.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
              b.classList.add('bg-surface', 'text-on-surface', 'border-outline-variant', 'hover:border-primary');
            }
          });

          let visibleCount = 0;
          projectCards.forEach(function (card) {
            const match = cat === 'Tất cả' || card.dataset.category === cat;
            if (match) {
              card.classList.remove('hidden');
              visibleCount++;
            } else {
              card.classList.add('hidden');
            }
          });

          if (projectCount) {
            projectCount.textContent = visibleCount + ' công trình tiêu biểu';
          }
        });
      });

      const modal = document.getElementById('project-modal');
      const closeModalBtn = document.getElementById('close-project-modal');
      const modalImg = document.getElementById('modal-project-img');
      const modalCat = document.getElementById('modal-project-cat');
      const modalTitle = document.getElementById('modal-project-title');
      const modalArch = document.getElementById('modal-project-arch');
      const modalSummary = document.getElementById('modal-project-summary');
      const modalWall = document.getElementById('modal-project-wall');
      const modalCeiling = document.getElementById('modal-project-ceiling');
      const modalProd1Img = document.getElementById('modal-prod-1-img');
      const modalProd2Img = document.getElementById('modal-prod-2-img');
      const modalSw1Img = document.getElementById('modal-swatch-1-img');
      const modalSw2Img = document.getElementById('modal-swatch-2-img');
      const modalSw3Img = document.getElementById('modal-swatch-3-img');
      const modalSw1Code = document.getElementById('modal-swatch-1-code');
      const modalSw2Code = document.getElementById('modal-swatch-2-code');
      const modalSw3Code = document.getElementById('modal-swatch-3-code');

      const projectMeta = {
        'Biệt thự Thảo Điền · TP.HCM': {
          p1: 'assets/images/warranty-interior-matte.webp',
          p2: 'assets/images/project-modal-primer.webp',
          sw: ['assets/images/swatch-np-ow-1002p.webp', 'assets/images/swatch-vs-0108.webp', 'assets/images/swatch-vs-0905.webp'],
          codes: ['NP OW 1002P', 'VS-0108', 'VS-0905']
        },
        'Atelier Gallery & Showroom · Quận 1': {
          p1: 'assets/images/warranty-limewash.webp',
          p2: 'assets/images/warranty-interior-matte.webp',
          sw: ['assets/images/swatch-vs-0614.webp', 'assets/images/swatch-np-ow-1002p.webp', 'assets/images/swatch-vs-0905.webp'],
          codes: ['VS-0614', 'NP OW 1002P', 'VS-0905']
        },
        'Penthouse Thủ Thiêm · TP.HCM': {
          p1: 'assets/images/product-pearl-gloss.webp',
          p2: 'assets/images/warranty-interior-matte.webp',
          sw: ['assets/images/swatch-vs-0212.webp', 'assets/images/swatch-vs-0108.webp', 'assets/images/swatch-np-ow-1002p.webp'],
          codes: ['VS-0418', 'VS-0204', 'NP OW 1002P']
        },
        'Sailing Cliff Resort · Phú Quốc': {
          p1: 'assets/images/warranty-exterior-coat.webp',
          p2: 'assets/images/warranty-chong-tham-dan-hoi.webp',
          sw: ['assets/images/swatch-vs-0108.webp', 'assets/images/swatch-np-ow-1002p.webp', 'assets/images/swatch-vs-0722.webp'],
          codes: ['VS-0115', 'VS-0108', 'VS-0722']
        },
        'Villa Vườn An Phú · Hà Nội': {
          p1: 'assets/images/warranty-interior-matte.webp',
          p2: 'assets/images/project-modal-primer.webp',
          sw: ['assets/images/swatch-vs-0108.webp', 'assets/images/swatch-np-ow-1002p.webp', 'assets/images/swatch-vs-0212.webp'],
          codes: ['VS-0212', 'NP OW 1002P', 'VS-0425']
        },
        'Sky Residence Tây Hồ · Hà Nội': {
          p1: 'assets/images/warranty-limewash.webp',
          p2: 'assets/images/warranty-interior-matte.webp',
          sw: ['assets/images/swatch-vs-0722.webp', 'assets/images/swatch-np-ow-1002p.webp', 'assets/images/swatch-vs-0614.webp'],
          codes: ['VS-0722', 'NP OW 1002P', 'VS-0614']
        }
      };

      let mainImageMeta = { code: 'CÔNG TRÌNH', name: 'Ảnh phối cảnh' };
      let isSwappingModalImg = false;

      /** Show a shimmer frame while a modal image is still decoding. */
      function beginModalImageLoad(img) {
        if (!img) return;
        const frame = img.closest('.modal-image-frame');
        if (!frame) return;

        if (!img.dataset.skeletonBound) {
          img.dataset.skeletonBound = '1';
          const finish = function () {
            frame.classList.remove('is-loading');
            frame.classList.add('is-loaded');
          };
          img.addEventListener('load', finish);
          img.addEventListener('error', finish);
        }

        frame.classList.remove('is-loaded');
        frame.classList.add('is-loading');
      }

      function settleModalImageIfReady(img) {
        const frame = img?.closest('.modal-image-frame');
        if (frame && img.complete && img.naturalWidth > 0) {
          frame.classList.remove('is-loading');
          frame.classList.add('is-loaded');
        }
      }

      const swatchSlots = [
        {
          btn: document.querySelector('[data-swatch-slot="0"]'),
          img: modalSw1Img,
          codeEl: modalSw1Code,
          nameEl: document.getElementById('modal-swatch-1-name'),
          defaultName: 'Tường chính'
        },
        {
          btn: document.querySelector('[data-swatch-slot="1"]'),
          img: modalSw2Img,
          codeEl: modalSw2Code,
          nameEl: document.getElementById('modal-swatch-2-name'),
          defaultName: 'Hệ trần'
        },
        {
          btn: document.querySelector('[data-swatch-slot="2"]'),
          img: modalSw3Img,
          codeEl: modalSw3Code,
          nameEl: document.getElementById('modal-swatch-3-name'),
          defaultName: 'Điểm nhấn'
        }
      ];

      swatchSlots.forEach(function (slot) {
        if (!slot.btn || !slot.img || !modalImg) return;
        slot.btn.addEventListener('click', function () {
          if (isSwappingModalImg) return;
          isSwappingModalImg = true;

          modalImg.classList.add('is-leaving-up');
          slot.img.classList.add('is-leaving-down');

          setTimeout(function () {
            const prevMainSrc = modalImg.getAttribute('src') || '';
            const prevMainAlt = modalImg.getAttribute('alt') || '';
            const prevMainMeta = { code: mainImageMeta.code, name: mainImageMeta.name };

            const nextMainSrc = slot.img.getAttribute('src') || '';
            const nextMainAlt = slot.img.getAttribute('alt') || '';
            const nextMainMeta = {
              code: slot.codeEl ? slot.codeEl.textContent : '',
              name: slot.nameEl ? slot.nameEl.textContent : ''
            };

            modalImg.classList.remove('is-leaving-up');
            slot.img.classList.remove('is-leaving-down');
            modalImg.classList.add('is-entering-from-bottom');
            slot.img.classList.add('is-entering-from-top');

            beginModalImageLoad(modalImg);
            beginModalImageLoad(slot.img);

            modalImg.src = nextMainSrc;
            modalImg.alt = nextMainAlt;
            mainImageMeta = nextMainMeta;

            slot.img.src = prevMainSrc;
            slot.img.alt = prevMainAlt;
            settleModalImageIfReady(modalImg);
            settleModalImageIfReady(slot.img);
            if (slot.codeEl) slot.codeEl.textContent = prevMainMeta.code;
            if (slot.nameEl) slot.nameEl.textContent = prevMainMeta.name;

            void modalImg.offsetWidth;
            void slot.img.offsetWidth;

            requestAnimationFrame(function () {
              modalImg.classList.remove('is-entering-from-bottom');
              slot.img.classList.remove('is-entering-from-top');
              setTimeout(function () {
                isSwappingModalImg = false;
              }, 380);
            });
          }, 210);
        });
      });

      projectCards.forEach(function (card) {
        card.addEventListener('click', function () {
          if (!modal) return;
          const cardImg = card.querySelector('img');
          const title = card.dataset.title || '';
          const meta = projectMeta[title] || projectMeta['Biệt thự Thảo Điền · TP.HCM'];

          mainImageMeta = { code: 'CÔNG TRÌNH', name: 'Ảnh phối cảnh' };
          isSwappingModalImg = false;

          if (modalImg && cardImg) {
            beginModalImageLoad(modalImg);
            modalImg.src = cardImg.getAttribute('src') || '';
            modalImg.alt = cardImg.getAttribute('alt') || 'Hình ảnh công trình kiến trúc';
            settleModalImageIfReady(modalImg);
          }
          if (modalCat) modalCat.textContent = card.dataset.category || '';
          if (modalTitle) modalTitle.textContent = title;
          if (modalArch) modalArch.textContent = card.dataset.architect || '';
          if (modalSummary) modalSummary.textContent = card.dataset.summary || '';
          if (modalWall) modalWall.textContent = card.dataset.wall || '';
          if (modalCeiling) modalCeiling.textContent = card.dataset.ceiling || '';
          if (modalProd1Img) {
            beginModalImageLoad(modalProd1Img);
            modalProd1Img.src = meta.p1;
            settleModalImageIfReady(modalProd1Img);
          }
          if (modalProd2Img) {
            beginModalImageLoad(modalProd2Img);
            modalProd2Img.src = meta.p2;
            settleModalImageIfReady(modalProd2Img);
          }
          swatchSlots.forEach(function (slot, idx) {
            if (slot.img) {
              beginModalImageLoad(slot.img);
              slot.img.src = meta.sw[idx] || '';
              settleModalImageIfReady(slot.img);
            }
            if (slot.codeEl) slot.codeEl.textContent = meta.codes[idx] || '';
            if (slot.nameEl) slot.nameEl.textContent = slot.defaultName;
          });
          openProjectModal();
        });
      });

      let modalCloseTimer = null;

      function openProjectModal() {
        if (!modal) return;
        if (modalCloseTimer) {
          clearTimeout(modalCloseTimer);
          modalCloseTimer = null;
        }
        modal.classList.remove('hidden', 'is-closing', 'is-open');
        void modal.offsetWidth;
        requestAnimationFrame(function () {
          modal.classList.add('is-open');
        });
      }

      function closeProjectModal() {
        if (!modal || modal.classList.contains('hidden')) return;
        if (modalCloseTimer) {
          clearTimeout(modalCloseTimer);
        }
        modal.classList.remove('is-open');
        modal.classList.add('is-closing');
        modalCloseTimer = setTimeout(function () {
          modal.classList.add('hidden');
          modal.classList.remove('is-closing');
          modalCloseTimer = null;
        }, 270);
      }

      if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', closeProjectModal);
        modal.addEventListener('click', function (e) {
          if (e.target === modal) closeProjectModal();
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeProjectModal();
          }
        });
      }

      // Deep links from the homepage land on the matching project card.
      function scrollToProjectFromHash() {
        const raw = window.location.hash.replace(/^#/, '');
        if (!raw) return;
        let hash;
        try {
          hash = decodeURIComponent(raw);
        } catch (err) {
          hash = raw;
        }
        const target = document.getElementById(hash);
        if (!target || target.classList.contains('hidden')) return;
        requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      window.addEventListener('load', scrollToProjectFromHash);
      window.addEventListener('hashchange', scrollToProjectFromHash);
      scrollToProjectFromHash();


    
    })();
