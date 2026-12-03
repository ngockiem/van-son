// Page behaviour for the static demo.
(function () {

      const cityDistricts = {
        'TP. Hồ Chí Minh': ['TP. Thủ Đức', 'Quận 7'],
        'Bình Dương': ['TP. Thuận An'],
        'Hà Nội': ['Hoàn Kiếm', 'Cầu Giấy'],
        'Đà Nẵng': ['Hải Châu'],
        'Cần Thơ': ['Ninh Kiều']
      };

      const cityDropdown = document.getElementById('city-dropdown');
      const cityTrigger = document.getElementById('city-trigger');
      const cityMenu = document.getElementById('city-menu');
      const citySelectedLabel = document.getElementById('city-selected-label');
      const cityOptions = Array.from(document.querySelectorAll('.city-option'));

      const districtDropdown = document.getElementById('district-dropdown');
      const districtTrigger = document.getElementById('district-trigger');
      const districtMenu = document.getElementById('district-menu');
      const districtSelectedLabel = document.getElementById('district-selected-label');

      const resetBtn = document.getElementById('reset-filters-btn');
      const dealerCards = Array.from(document.querySelectorAll('.dealer-card'));
      const dealerCount = document.getElementById('dealer-count');
      const dealerEmpty = document.getElementById('dealer-empty');

      const mapStage = document.getElementById('map-stage');
      const mapPins = Array.from(document.querySelectorAll('.map-pin'));
      const mapResetZoom = document.getElementById('map-reset-zoom');
      const mapZoomToggle = document.getElementById('map-zoom-toggle');
      const mapCardCity = document.getElementById('map-card-city');
      const mapCardName = document.getElementById('map-card-name');
      const mapCardAddress = document.getElementById('map-card-address');
      const mapCardHours = document.getElementById('map-card-hours');
      const mapCardGmaps = document.getElementById('map-card-gmaps');

      let activeDealerId = 'hcm-thaodien';
      let isZoomed = false;
      let selectedCity = 'Tất cả';
      let selectedDistrict = 'Tất cả';

      function closeAllMenus() {
        if (cityMenu) cityMenu.classList.add('hidden');
        if (cityTrigger) cityTrigger.setAttribute('aria-expanded', 'false');
        if (districtMenu) districtMenu.classList.add('hidden');
        if (districtTrigger) districtTrigger.setAttribute('aria-expanded', 'false');
      }

      function populateDistricts(city) {
        if (!districtMenu) return;
        const list = city === 'Tất cả'
          ? Object.values(cityDistricts).flat()
          : (cityDistricts[city] || []);
        const allItems = ['Tất cả'].concat(list);
        districtMenu.innerHTML = '';
        allItems.forEach(function (d) {
          const li = document.createElement('li');
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.dataset.value = d;
          const isCurrent = d === selectedDistrict;
          btn.className = 'w-full text-left px-gutter-md py-gutter-sm font-body text-body-md transition-colors duration-state-change hover:bg-primary hover:text-on-primary ' + (isCurrent ? 'bg-surface-container-low text-on-surface' : 'bg-surface text-on-surface');
          btn.textContent = d === 'Tất cả' ? 'Tất cả Quận / Huyện' : d;
          btn.addEventListener('click', function () {
            selectedDistrict = d;
            if (districtSelectedLabel) districtSelectedLabel.textContent = btn.textContent;
            closeAllMenus();
            applyFilters();
          });
          li.appendChild(btn);
          districtMenu.appendChild(li);
        });
      }

      function applyFilters() {
        let visible = 0;
        dealerCards.forEach(function (card) {
          const matchCity = selectedCity === 'Tất cả' || card.dataset.city === selectedCity;
          const matchDist = selectedDistrict === 'Tất cả' || card.dataset.district === selectedDistrict;
          const show = matchCity && matchDist;
          card.classList.toggle('hidden', !show);
          if (show) visible++;
        });

        if (dealerCount) dealerCount.textContent = visible + ' điểm phân phối & kho vận';
        if (dealerEmpty) dealerEmpty.classList.toggle('hidden', visible > 0);
      }

      function focusDealer(id, shouldZoom) {
        const card = dealerCards.find(function (c) { return c.dataset.id === id; });
        if (!card) return;
        activeDealerId = id;

        dealerCards.forEach(function (c) {
          const active = c.dataset.id === id;
          c.classList.toggle('border-primary', active);
          c.classList.toggle('bg-surface-container-low', active);
          c.classList.toggle('border-outline-variant', !active);
          c.classList.toggle('bg-surface', !active);
        });

        mapPins.forEach(function (p) {
          const active = p.dataset.pinId === id;
          const pulse = p.querySelector('.pin-pulse');
          const dot = p.querySelector('.pin-dot');
          const label = p.querySelector('.pin-label');
          p.classList.toggle('z-20', active);
          p.classList.toggle('z-10', !active);
          if (pulse) {
            pulse.classList.toggle('hidden', !active);
          }
          if (dot) {
            dot.classList.toggle('bg-primary', active);
            dot.classList.toggle('border-accent', active);
            dot.classList.toggle('ring-4', active);
            dot.classList.toggle('ring-accent/40', active);
            dot.classList.toggle('scale-125', active);
            dot.classList.toggle('bg-accent', !active);
            dot.classList.toggle('border-surface', !active);
          }
          if (label) {
            const isSecondary = label.dataset.secondaryPin === 'true';
            if (isSecondary) {
              label.classList.toggle('hidden', !active);
            } else {
              label.classList.toggle('bg-primary', active);
              label.classList.toggle('text-on-primary', active);
              label.classList.toggle('border-accent', active);
              label.classList.toggle('bg-surface/95', !active);
              label.classList.toggle('text-on-surface', !active);
              label.classList.toggle('border-primary', !active);
            }
          }
        });

        const mapCardOldAddress = document.getElementById('map-card-old-address');
        if (mapCardCity) mapCardCity.textContent = (card.dataset.city || '').toUpperCase() + ' · ' + (card.dataset.district || '').toUpperCase();
        if (mapCardName) mapCardName.textContent = card.dataset.name || '';
        if (mapCardAddress) mapCardAddress.textContent = card.dataset.address || '';
        if (mapCardOldAddress) mapCardOldAddress.textContent = card.dataset.oldAddress ? ('Địa chỉ cũ: ' + card.dataset.oldAddress) : '';
        if (mapCardHours) mapCardHours.textContent = (card.dataset.hours || '') + ' · ' + (card.dataset.phone || '');
        if (mapCardGmaps) mapCardGmaps.href = card.dataset.gmaps || '#';

        if (mapStage && shouldZoom) {
          const activePin = mapPins.find(function (p) { return p.dataset.pinId === id; });
          const x = activePin ? parseFloat(activePin.style.left) : parseFloat(card.dataset.x || '50');
          const y = activePin ? parseFloat(activePin.style.top) : parseFloat(card.dataset.y || '50');
          const scale = 1.85;
          const maxShift = (scale - 1) * 50 - 2;
          const tx = Math.max(-maxShift, Math.min(maxShift, (50 - x) * scale));
          const ty = Math.max(-maxShift, Math.min(maxShift, (50 - y) * scale));
          mapStage.style.transform = 'translate3d(' + tx.toFixed(2) + '%, ' + ty.toFixed(2) + '%, 0) scale(' + scale + ')';
          isZoomed = true;
          if (mapResetZoom) mapResetZoom.classList.remove('hidden');
        }
      }

      function resetMapZoom() {
        if (!mapStage) return;
        mapStage.style.transform = 'translate3d(0%, 0%, 0) scale(1)';
        isZoomed = false;
        if (mapResetZoom) mapResetZoom.classList.add('hidden');
      }

      if (cityTrigger && cityMenu) {
        cityTrigger.addEventListener('click', function (e) {
          e.stopPropagation();
          const willOpen = cityMenu.classList.contains('hidden');
          closeAllMenus();
          if (willOpen) {
            cityMenu.classList.remove('hidden');
            cityTrigger.setAttribute('aria-expanded', 'true');
          }
        });
      }

      if (districtTrigger && districtMenu) {
        districtTrigger.addEventListener('click', function (e) {
          e.stopPropagation();
          const willOpen = districtMenu.classList.contains('hidden');
          closeAllMenus();
          if (willOpen) {
            districtMenu.classList.remove('hidden');
            districtTrigger.setAttribute('aria-expanded', 'true');
          }
        });
      }

      cityOptions.forEach(function (opt) {
        opt.addEventListener('click', function () {
          selectedCity = opt.dataset.value || 'Tất cả';
          selectedDistrict = 'Tất cả';
          if (citySelectedLabel) citySelectedLabel.textContent = selectedCity === 'Tất cả' ? 'Tất cả Tỉnh / Thành phố' : selectedCity;
          if (districtSelectedLabel) districtSelectedLabel.textContent = 'Tất cả Quận / Huyện';
          cityOptions.forEach(function (o) {
            const isSel = o === opt;
            o.classList.toggle('bg-surface-container-low', isSel);
            o.classList.toggle('bg-surface', !isSel);
          });
          populateDistricts(selectedCity);
          closeAllMenus();
          applyFilters();
        });
      });

      document.addEventListener('click', function (e) {
        if (cityDropdown && !cityDropdown.contains(e.target) && districtDropdown && !districtDropdown.contains(e.target)) {
          closeAllMenus();
        }
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          selectedCity = 'Tất cả';
          selectedDistrict = 'Tất cả';
          if (citySelectedLabel) citySelectedLabel.textContent = 'Tất cả Tỉnh / Thành phố';
          if (districtSelectedLabel) districtSelectedLabel.textContent = 'Tất cả Quận / Huyện';
          populateDistricts('Tất cả');
          closeAllMenus();
          applyFilters();
          resetMapZoom();
        });
      }

      dealerCards.forEach(function (card) {
        card.addEventListener('click', function () {
          focusDealer(card.dataset.id, true);
        });
      });

      mapPins.forEach(function (pin) {
        pin.addEventListener('click', function () {
          focusDealer(pin.dataset.pinId, true);
        });
      });

      if (mapResetZoom) mapResetZoom.addEventListener('click', resetMapZoom);
      if (mapZoomToggle) {
        mapZoomToggle.addEventListener('click', function () {
          if (isZoomed) {
            resetMapZoom();
          } else {
            focusDealer(activeDealerId, true);
          }
        });
      }

      populateDistricts('Tất cả');

    
    })();
