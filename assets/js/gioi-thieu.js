// Page behaviour for the static demo.
(function () {

      const storySlides = Array.from(document.querySelectorAll('#story-slideshow .story-slide'));
      const storyLocation = document.getElementById('story-slide-location');
      const storyTag = document.getElementById('story-slide-tag');
      if (storySlides.length > 1) {
        let currentSlideIndex = 0;
        setInterval(function () {
          const prevSlide = storySlides[currentSlideIndex];
          currentSlideIndex = (currentSlideIndex + 1) % storySlides.length;
          const nextSlide = storySlides[currentSlideIndex];

          if (prevSlide) prevSlide.classList.remove('is-active');
          if (nextSlide) nextSlide.classList.add('is-active');

          if (storyLocation && storyTag && nextSlide) {
            storyLocation.classList.add('opacity-0');
            storyTag.classList.add('opacity-0');
            setTimeout(function () {
              storyLocation.textContent = nextSlide.getAttribute('data-location') || '';
              storyTag.textContent = nextSlide.getAttribute('data-tag') || '';
              storyLocation.classList.remove('opacity-0');
              storyTag.classList.remove('opacity-0');
            }, 350);
          }
        }, 4800);
      }

      const needOptions = Array.from(document.querySelectorAll('.need-option'));
      const submitLabel = document.getElementById('partnership-submit-label');
      const SUBMIT_LABELS = {
        'Tư vấn sơn nhà ở': 'Gửi yêu cầu tư vấn',
        'Nhận mẫu màu KTS': 'Đăng ký nhận mẫu màu',
        'Đăng ký mở đại lý': 'Gửi yêu cầu mở đại lý'
      };

      function syncNeedStyles() {
        let activeVal = 'Tư vấn sơn nhà ở';
        needOptions.forEach(function (label) {
          const input = label.querySelector('input[type="radio"]');
          const icon = label.querySelector('.material-symbols-outlined');
          const active = input && input.checked;
          if (active) {
            activeVal = input.value;
            label.classList.remove('border-outline-variant', 'bg-surface', 'bg-surface-container-low/60', 'text-on-surface', 'hover:border-primary');
            label.classList.add('border-primary', 'bg-primary', 'text-on-primary');
            if (icon) {
              icon.classList.remove('text-antique-gold-text');
              icon.classList.add('text-accent');
            }
          } else {
            label.classList.remove('border-primary', 'bg-primary', 'text-on-primary');
            label.classList.add('border-outline-variant', 'bg-surface-container-low/60', 'text-on-surface', 'hover:border-primary');
            if (icon) {
              icon.classList.remove('text-accent');
              icon.classList.add('text-antique-gold-text');
            }
          }
        });
        if (submitLabel) {
          submitLabel.textContent = SUBMIT_LABELS[activeVal] || 'Gửi yêu cầu hợp tác';
        }
      }

      needOptions.forEach(function (label) {
        const input = label.querySelector('input[type="radio"]');
        if (input) {
          input.addEventListener('change', syncNeedStyles);
        }
      });
      syncNeedStyles();

      const ktsBtn = document.getElementById('btn-kts-fandeck');
      const contactSection = document.getElementById('lien-he-hop-tac');
      if (ktsBtn && contactSection) {
        ktsBtn.addEventListener('click', function () {
          const ktsRadio = document.querySelector('input[name="needType"][value="Nhận mẫu màu KTS"]');
          if (ktsRadio) {
            ktsRadio.checked = true;
            syncNeedStyles();
          }
          contactSection.scrollIntoView({ behavior: 'smooth' });
        });
      }

      const partnershipForm = document.getElementById('partnership-form');
      const partnershipFeedback = document.getElementById('partnership-feedback');
      if (partnershipForm && partnershipFeedback) {
        partnershipForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const selected = document.querySelector('input[name="needType"]:checked');
          const needVal = selected ? selected.value : 'Tư vấn sơn nhà ở';
          const nameInput = document.getElementById('partner-name');
          const nameVal = nameInput ? nameInput.value.trim() : '';
          partnershipFeedback.classList.remove('hidden');
          partnershipFeedback.textContent = 'Đã tiếp nhận yêu cầu "' + needVal + '"' + (nameVal ? ' từ ' + nameVal : '') + '. Bộ phận chuyên trách Vân Sơn Atelier sẽ liên hệ trong 24 giờ.';
          partnershipForm.reset();
          syncNeedStyles();
        });
      }

    
    })();
