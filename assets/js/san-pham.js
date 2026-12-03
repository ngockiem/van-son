// Page behaviour for the static demo.
(function () {
      const ITEMS_PER_PAGE = 6;
      let currentPage = 1;

      const TINTABLE_LINES = ['Nội thất', 'Ngoại thất', 'Sơn hiệu ứng'];
      const COLOR_CATALOG = {
        'NP OW 1002P': { name: 'Trắng Ngà Vôi', groupLabel: 'Trắng & Trung tính', hex: '#F4EFE6', lrv: '82%' },
        'VS-0108': { name: 'Sứ Lụa Mờ', groupLabel: 'Trắng & Trung tính', hex: '#ECE7DE', lrv: '78%' },
        'VS-0115': { name: 'Cát Vôi Sa Mạc', groupLabel: 'Trắng & Trung tính', hex: '#E2DACD', lrv: '69%' },
        'VS-0204': { name: 'Kem Bơ Thảo Điền', groupLabel: 'Vàng kem', hex: '#EFE5CE', lrv: '76%' },
        'VS-0212': { name: 'Lúa Mạch Nắng', groupLabel: 'Vàng kem', hex: '#E5D4B3', lrv: '64%' },
        'VS-0418': { name: 'Xanh Rêu Cổ', groupLabel: 'Xanh rêu', hex: '#7D8471', lrv: '24%' },
        'VS-0425': { name: 'Lá Ô Liu Nhạt', groupLabel: 'Xanh rêu', hex: '#A2A898', lrv: '40%' },
        'NP N 1995P': { name: 'Xám Đá Cuội', groupLabel: 'Xám hiện đại', hex: '#B4B0A8', lrv: '44%' },
        'VS-0614': { name: 'Xi Măng Khói', groupLabel: 'Xám hiện đại', hex: '#7E7B75', lrv: '21%' },
        'VS-0905': { name: 'Than Gỗ Trầm', groupLabel: 'Xám hiện đại', hex: '#2E2D2A', lrv: '5%' },
        'VS-0722': { name: 'Đất Nung Hội An', groupLabel: 'Đất nung', hex: '#B47B62', lrv: '26%' },
        'VS-0730': { name: 'Gạch Nung Chiều', groupLabel: 'Đất nung', hex: '#9A5B44', lrv: '16%' },
        'VS-0220': { name: 'Vàng Hổ Phách', groupLabel: 'Vàng kem', hex: '#D9BF8F', lrv: '54%' },
        'VS-0432': { name: 'Xanh Bạc Hà Nhạt', groupLabel: 'Xanh rêu', hex: '#B6C0B2', lrv: '52%' },
        'VS-0745': { name: 'Nâu Cà Phê Rang', groupLabel: 'Đất nung', hex: '#7B4E3B', lrv: '12%' }
      };

      const checks = Array.from(document.querySelectorAll('.filter-check'));
      const cards = Array.from(document.querySelectorAll('.product-card'));
      const searchInput = document.getElementById('product-search');
      const productCount = document.getElementById('product-count');
      const emptyProducts = document.getElementById('empty-products');
      const resetBtn = document.getElementById('reset-filters-btn');
      const paginationBar = document.getElementById('pagination-bar');
      const paginationInfo = document.getElementById('pagination-info');
      const pageNumbersEl = document.getElementById('page-numbers');
      const prevBtn = document.getElementById('prev-page-btn');
      const nextBtn = document.getElementById('next-page-btn');

      const colorBanner = document.getElementById('selected-color-banner');
      const colorSwatchEl = document.getElementById('selected-color-swatch');
      const colorGroupEl = document.getElementById('selected-color-group');
      const colorNameEl = document.getElementById('selected-color-name');
      const colorMetaEl = document.getElementById('selected-color-meta');
      const tintableToggle = document.getElementById('tintable-only-toggle');
      const clearColorBtn = document.getElementById('clear-color-btn');

      let activeColorCode = null;

      function lookupColor(rawCode) {
        if (!rawCode) return null;
        const normalized = rawCode.trim().toUpperCase();
        const exactKey = Object.keys(COLOR_CATALOG).find(function (k) {
          return k.toUpperCase() === normalized;
        });
        if (exactKey) {
          return Object.assign({ code: exactKey }, COLOR_CATALOG[exactKey]);
        }
        return {
          code: rawCode.trim(),
          name: 'Mã màu thư viện chỉ định',
          groupLabel: 'Thư viện 1.200+ màu',
          hex: '#E5E2E1',
          lrv: null
        };
      }

      function applySelectedColorFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const rawColor = params.get('color');
        if (!rawColor || !rawColor.trim()) {
          activeColorCode = null;
          if (colorBanner) colorBanner.classList.add('hidden');
          if (tintableToggle) tintableToggle.checked = false;
          return;
        }

        const info = lookupColor(rawColor);
        activeColorCode = info.code;

        if (colorBanner) {
          if (colorSwatchEl) colorSwatchEl.style.backgroundColor = info.hex;
          if (colorGroupEl) colorGroupEl.textContent = 'Đang chọn màu · ' + info.groupLabel;
          if (colorNameEl) colorNameEl.textContent = info.name;
          if (colorMetaEl) {
            colorMetaEl.textContent = info.lrv ? (info.code + ' · LRV ' + info.lrv) : info.code;
          }
          colorBanner.classList.remove('hidden');
        }

        if (tintableToggle) {
          tintableToggle.checked = true;
        }
      }

      function normalizeText(str) {
        return (str || '')
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/đ/g, 'd');
      }

      function renderCatalog(resetPage) {
        if (resetPage) currentPage = 1;

        const query = normalizeText(searchInput ? searchInput.value.trim() : '');
        const selectedLines = checks.filter(c => c.checked && c.dataset.filterType === 'line').map(c => c.value);
        const selectedFinishes = checks.filter(c => c.checked && c.dataset.filterType === 'finish').map(c => c.value);
        const selectedFeatures = checks.filter(c => c.checked && c.dataset.filterType === 'feature').map(c => c.value);
        const selectedPacks = checks.filter(c => c.checked && c.dataset.filterType === 'pack').map(c => c.value);
        const onlyTintable = Boolean(activeColorCode && tintableToggle && tintableToggle.checked);

        const matched = cards.filter(function (card) {
          const line = card.dataset.line || '';
          const finish = card.dataset.finish || '';
          const features = (card.dataset.features || '').split(',');
          const packs = (card.dataset.packs || '').split(',');
          const searchBlob = normalizeText((card.dataset.search || '') + ' ' + card.textContent);

          const okTintable = !onlyTintable || TINTABLE_LINES.includes(line);
          const okSearch = !query || searchBlob.includes(query);
          const okLine = !selectedLines.length || selectedLines.includes(line);
          const okFinish = !selectedFinishes.length || selectedFinishes.includes(finish);
          const okFeature = !selectedFeatures.length || selectedFeatures.every(f => features.includes(f));
          const okPack = !selectedPacks.length || selectedPacks.some(p => packs.includes(p));

          return okTintable && okSearch && okLine && okFinish && okFeature && okPack;
        });

        const totalMatched = matched.length;
        const totalPages = Math.max(1, Math.ceil(totalMatched / ITEMS_PER_PAGE));
        if (currentPage > totalPages) currentPage = totalPages;

        const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIdx = startIdx + ITEMS_PER_PAGE;
        const pageSet = new Set(matched.slice(startIdx, endIdx));

        cards.forEach(function (card) {
          if (pageSet.has(card)) card.classList.remove('hidden');
          else card.classList.add('hidden');
        });

        if (productCount) {
          if (totalMatched === 0) {
            productCount.textContent = 'Hiển thị 0 dòng sản phẩm';
          } else {
            const fromNum = startIdx + 1;
            const toNum = Math.min(endIdx, totalMatched);
            productCount.textContent = 'Hiển thị ' + fromNum + '–' + toNum + ' / ' + totalMatched + ' dòng sản phẩm';
          }
        }

        if (emptyProducts) {
          if (totalMatched === 0) emptyProducts.classList.remove('hidden');
          else emptyProducts.classList.add('hidden');
        }

        if (paginationBar) {
          if (totalMatched === 0) {
            paginationBar.classList.add('hidden');
          } else {
            paginationBar.classList.remove('hidden');
            if (paginationInfo) {
              paginationInfo.textContent = 'Trang ' + currentPage + ' / ' + totalPages;
            }
            if (prevBtn) prevBtn.disabled = currentPage <= 1;
            if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

            if (pageNumbersEl) {
              pageNumbersEl.innerHTML = '';
              for (let p = 1; p <= totalPages; p++) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.dataset.page = String(p);
                btn.className = p === currentPage
                  ? 'page-num-btn w-10 h-10 inline-flex items-center justify-center border border-primary bg-primary text-on-primary transition-colors duration-state-change'
                  : 'page-num-btn w-10 h-10 inline-flex items-center justify-center border border-outline-variant bg-surface text-on-surface hover:border-primary transition-colors duration-state-change';
                const span = document.createElement('span');
                span.setAttribute('data-design-text-token', 'mono-sm');
                span.className = 'font-mono text-mono-sm tabular-nums';
                span.textContent = String(p);
                btn.appendChild(span);
                btn.addEventListener('click', function () {
                  currentPage = p;
                  renderCatalog(false);
                });
                pageNumbersEl.appendChild(btn);
              }
            }
          }
        }
      }

      checks.forEach(function (c) {
        c.addEventListener('change', function () { renderCatalog(true); });
      });

      if (tintableToggle) {
        tintableToggle.addEventListener('change', function () {
          renderCatalog(true);
        });
      }

      if (clearColorBtn) {
        clearColorBtn.addEventListener('click', function () {
          activeColorCode = null;
          if (tintableToggle) tintableToggle.checked = false;
          if (colorBanner) colorBanner.classList.add('hidden');
          const url = new URL(window.location.href);
          url.searchParams.delete('color');
          window.history.replaceState({}, '', url.pathname + url.search + url.hash);
          renderCatalog(true);
        });
      }

      if (searchInput) {
        searchInput.addEventListener('input', function () { renderCatalog(true); });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          if (currentPage > 1) {
            currentPage--;
            renderCatalog(false);
          }
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          currentPage++;
          renderCatalog(false);
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          checks.forEach(function (c) { c.checked = false; });
          if (searchInput) searchInput.value = '';
          renderCatalog(true);
        });
      }

      document.querySelectorAll('.product-detail-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const card = btn.closest('.product-card');
          const searchStr = card ? (card.dataset.search || '') : '';
          const codeMatch = searchStr.match(/VS-[A-Z0-9]+/i);
          const nextParams = new URLSearchParams();
          if (codeMatch) nextParams.set('product', codeMatch[0]);
          const qs = nextParams.toString();
          window.location.href = 'chi-tiet-san-pham.html' + (qs ? ('?' + qs) : '');
        });
      });

      function applyLineFromUrl() {
        const LINE_MAP = {
          'noi-that': 'Nội thất',
          'ngoai-that': 'Ngoại thất',
          'hieu-ung': 'Sơn hiệu ứng',
          'chong-tham': 'Chống thấm'
        };
        const raw = new URLSearchParams(window.location.search).get('line');
        const value = raw ? LINE_MAP[raw.toLowerCase()] : null;
        if (!value) return;
        checks.forEach(function (checkbox) {
          if (checkbox.dataset.filterType === 'line' && checkbox.value === value) {
            checkbox.checked = true;
          }
        });
      }

      applyLineFromUrl();
      applySelectedColorFromUrl();
      renderCatalog(true);


    
    })();
