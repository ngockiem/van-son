// Page behaviour for the static demo.
(function () {
      const COLORS = [
        {
          code: 'NP OW 1002P',
          name: 'Trắng Ngà Vôi',
          group: 'white-neutral',
          groupLabel: 'Trắng & Trung tính',
          hex: '#F4EFE6',
          lrv: '82%',
          img: 'assets/images/color-np-ow-1002p.webp',
          spot: { x: '52%', y: '34%', note: 'Vị trí sơn · Mảng tường đầu giường' },
          desc: 'Sắc trắng ngà ấm áp có độ phản xạ ánh sáng cao, giúp không gian phòng khách và phòng ngủ luôn sáng thoáng mà không bị chói gắt.',
          accent: { code: 'VS-0722', hex: '#B47B62' },
          ceiling: { code: 'VS-0101', hex: '#FAF9F6' }
        },
        {
          code: 'VS-0108',
          name: 'Sứ Lụa Mờ',
          group: 'white-neutral',
          groupLabel: 'Trắng & Trung tính',
          hex: '#ECE7DE',
          lrv: '78%',
          img: 'assets/images/color-vs-0108.webp',
          spot: { x: '46%', y: '36%', note: 'Vị trí sơn · Tường chính phòng khách' },
          desc: 'Tông trắng trung tính pha sắc lụa mịn, tôn lên chất liệu gỗ sồi, đá travertine và ánh nắng tự nhiên qua rèm vải.',
          accent: { code: 'VS-0418', hex: '#7D8471' },
          ceiling: { code: 'VS-0101', hex: '#FAF9F6' }
        },
        {
          code: 'VS-0115',
          name: 'Cát Vôi Sa Mạc',
          group: 'white-neutral',
          groupLabel: 'Trắng & Trung tính',
          hex: '#E2DACD',
          lrv: '69%',
          img: 'assets/images/color-vs-0115.webp',
          spot: { x: '48%', y: '34%', note: 'Vị trí sơn · Vách tường phòng sinh hoạt' },
          desc: 'Sắc be khoáng nhẹ nhàng mang lại cảm giác ấm cúng, cân bằng hoàn hảo cho hành lang và phòng sinh hoạt chung.',
          accent: { code: 'VS-0905', hex: '#2E2D2A' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        },
        {
          code: 'VS-0204',
          name: 'Kem Bơ Thảo Điền',
          group: 'cream',
          groupLabel: 'Vàng kem',
          hex: '#EFE5CE',
          lrv: '76%',
          img: 'assets/images/color-vs-0204.webp',
          spot: { x: '50%', y: '34%', note: 'Vị trí sơn · Mảng tường đầu giường' },
          desc: 'Sắc vàng kem dịu nhẹ gợi nhớ ánh nắng buổi sớm, mang lại sự thư thái và sang trọng cổ điển cho biệt thự.',
          accent: { code: 'VS-0730', hex: '#9A5B44' },
          ceiling: { code: 'VS-0101', hex: '#FAF9F6' }
        },
        {
          code: 'VS-0212',
          name: 'Lúa Mạch Nắng',
          group: 'cream',
          groupLabel: 'Vàng kem',
          hex: '#E5D4B3',
          lrv: '64%',
          img: 'assets/images/color-vs-0212.webp',
          spot: { x: '48%', y: '36%', note: 'Vị trí sơn · Tường nền nội thất mây tre' },
          desc: 'Tông kem ấm sâu lắng, kết hợp ăn ý với nội thất mây tre đan và đồng thau chải mờ.',
          accent: { code: 'VS-0418', hex: '#7D8471' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        },
        {
          code: 'VS-0418',
          name: 'Xanh Rêu Cổ',
          group: 'sage',
          groupLabel: 'Xanh rêu',
          hex: '#7D8471',
          lrv: '24%',
          img: 'assets/images/color-vs-0418.webp',
          spot: { x: '46%', y: '35%', note: 'Vị trí sơn · Mảng tường xanh rêu chính' },
          desc: 'Tông xám xanh dịu mắt gợi nhắc tán lá nhiệt đới, tạo chiều sâu tĩnh tại cho phòng ăn và thư phòng.',
          accent: { code: 'VS-0204', hex: '#EFE5CE' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        },
        {
          code: 'VS-0425',
          name: 'Lá Ô Liu Nhạt',
          group: 'sage',
          groupLabel: 'Xanh rêu',
          hex: '#A2A898',
          lrv: '40%',
          img: 'assets/images/color-vs-0425.webp',
          spot: { x: '50%', y: '34%', note: 'Vị trí sơn · Tường phòng ngủ dịu mắt' },
          desc: 'Sắc xanh thảo mộc nhẹ nhàng giúp làm dịu thị giác, phù hợp với không gian phòng ngủ và góc thiền.',
          accent: { code: 'VS-0722', hex: '#B47B62' },
          ceiling: { code: 'VS-0101', hex: '#FAF9F6' }
        },
        {
          code: 'NP N 1995P',
          name: 'Xám Đá Cuội',
          group: 'grey',
          groupLabel: 'Xám hiện đại',
          hex: '#B4B0A8',
          lrv: '44%',
          img: 'assets/images/color-np-n-1995p.webp',
          spot: { x: '48%', y: '34%', note: 'Vị trí sơn · Vách xám kiến trúc tối giản' },
          desc: 'Xám ấm hiện đại không bị lạnh lẽo, tôn vinh đường nét kiến trúc tối giản và hệ cửa kính lớn.',
          accent: { code: 'VS-0905', hex: '#2E2D2A' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        },
        {
          code: 'VS-0614',
          name: 'Xi Măng Khói',
          group: 'grey',
          groupLabel: 'Xám hiện đại',
          hex: '#7E7B75',
          lrv: '21%',
          img: 'assets/images/color-vs-0614.webp',
          spot: { x: '45%', y: '35%', note: 'Vị trí sơn · Mảng tường tivi & làm việc' },
          desc: 'Sắc xám khoáng trung tính có chiều sâu như bê tông mài thủ công, lý tưởng cho mảng tường tivi hoặc phòng làm việc.',
          accent: { code: 'VS-0212', hex: '#E5D4B3' },
          ceiling: { code: 'VS-0108', hex: '#ECE7DE' }
        },
        {
          code: 'VS-0905',
          name: 'Than Gỗ Trầm',
          group: 'grey',
          groupLabel: 'Xám hiện đại',
          hex: '#2E2D2A',
          lrv: '5%',
          img: 'assets/images/color-vs-0905.webp',
          spot: { x: '50%', y: '34%', note: 'Vị trí sơn · Tường điểm nhấn than trầm' },
          desc: 'Đen than pha ánh nâu trầm sâu thẳm, mang lại vẻ quyền uy tinh tế cho không gian trưng bày và thư viện.',
          accent: { code: 'VS-0204', hex: '#EFE5CE' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        },
        {
          code: 'VS-0722',
          name: 'Đất Nung Hội An',
          group: 'terracotta',
          groupLabel: 'Đất nung',
          hex: '#B47B62',
          lrv: '26%',
          img: 'assets/images/color-vs-0722.webp',
          spot: { x: '48%', y: '35%', note: 'Vị trí sơn · Mảng tường đất nung chủ đạo' },
          desc: 'Sắc đất nung trầm ấm mang hơi thở di sản, tạo điểm nhấn giàu cảm xúc cho phòng khách và sảnh đón.',
          accent: { code: 'VS-0425', hex: '#A2A898' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        },
        {
          code: 'VS-0730',
          name: 'Gạch Nung Chiều',
          group: 'terracotta',
          groupLabel: 'Đất nung',
          hex: '#9A5B44',
          lrv: '16%',
          img: 'assets/images/color-vs-0730.webp',
          spot: { x: '46%', y: '36%', note: 'Vị trí sơn · Tường nhấn ánh đèn ấm' },
          desc: 'Sắc đất nung đậm đà ánh nắng hoàng hôn, phù hợp cho tường điểm nhấn kết hợp đèn vàng ấm.',
          accent: { code: 'VS-0115', hex: '#E2DACD' },
          ceiling: { code: 'VS-0108', hex: '#ECE7DE' }
        },
        {
          code: 'VS-0220',
          name: 'Vàng Hổ Phách',
          group: 'cream',
          groupLabel: 'Vàng kem',
          hex: '#D9BF8F',
          lrv: '54%',
          img: 'assets/images/color-vs-0220.webp',
          spot: { x: '50%', y: '34%', note: 'Vị trí sơn · Mảng tường phòng ăn nắng chiều' },
          desc: 'Sắc vàng mật ong ấm áp ánh nắng chiều, mang lại điểm nhấn sang trọng cho phòng ăn và sảnh đón.',
          accent: { code: 'VS-0905', hex: '#2E2D2A' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        },
        {
          code: 'VS-0432',
          name: 'Xanh Bạc Hà Nhạt',
          group: 'sage',
          groupLabel: 'Xanh rêu',
          hex: '#B6C0B2',
          lrv: '52%',
          img: 'assets/images/color-vs-0432.webp',
          spot: { x: '50%', y: '34%', note: 'Vị trí sơn · Tường đầu giường xanh dịu' },
          desc: 'Sắc xanh khoáng nhẹ dịu mắt giúp không gian phòng ngủ và khu vực thư giãn luôn thoáng đãng.',
          accent: { code: 'VS-0722', hex: '#B47B62' },
          ceiling: { code: 'VS-0101', hex: '#FAF9F6' }
        },
        {
          code: 'VS-0745',
          name: 'Nâu Cà Phê Rang',
          group: 'terracotta',
          groupLabel: 'Đất nung',
          hex: '#7B4E3B',
          lrv: '12%',
          img: 'assets/images/color-vs-0745.webp',
          spot: { x: '48%', y: '35%', note: 'Vị trí sơn · Vách nhấn nâu trầm phòng khách' },
          desc: 'Tông nâu đất nung trầm sâu lắng, tạo chiều sâu ấm áp khi phối cùng gỗ óc chó và đèn vàng.',
          accent: { code: 'VS-0204', hex: '#EFE5CE' },
          ceiling: { code: 'NP OW 1002P', hex: '#F4EFE6' }
        }
      ];

      let activeGroup = 'all';
      let searchQuery = '';
      let activeCode = 'NP OW 1002P';

      const swatchItems = Array.from(document.querySelectorAll('.swatch-item'));
      const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
      const searchInput = document.getElementById('color-search');
      const swatchCount = document.getElementById('swatch-count');
      const emptySearch = document.getElementById('empty-search');

      const roomZoomWrap = document.getElementById('room-zoom-wrap');
      const roomLoupe = document.getElementById('room-loupe');
      const roomLoading = document.getElementById('room-loading');
      const roomWallPin = document.getElementById('room-wall-pin');
      const roomPinDot = document.getElementById('room-pin-dot');
      const roomPinNote = document.getElementById('room-pin-note');
      const previewImg = document.getElementById('preview-room-img');
      const previewChip = document.getElementById('preview-chip');
      const wallZoneFill = document.getElementById('wall-zone-fill');
      const wallZoneCode = document.getElementById('wall-zone-code');

      const previewGroup = document.getElementById('preview-group');
      const previewName = document.getElementById('preview-name');
      const previewCode = document.getElementById('preview-code');
      const previewLrv = document.getElementById('preview-lrv');
      const previewDesc = document.getElementById('preview-desc');

      const harmonyCeiling = document.getElementById('harmony-ceiling');
      const harmonyMainWall = document.getElementById('harmony-main-wall');
      const harmonyMainWallCenter = document.getElementById('harmony-main-wall-center');
      const harmonyAccentWall = document.getElementById('harmony-accent-wall');
      const harmonyAccentSide = document.getElementById('harmony-accent-side');

      const pairMainSwatch = document.getElementById('pair-main-swatch');
      const pairMainName = document.getElementById('pair-main-name');
      const pairAccentSwatch = document.getElementById('pair-accent-swatch');
      const pairAccentName = document.getElementById('pair-accent-name');
      const pairCeilingSwatch = document.getElementById('pair-ceiling-swatch');
      const pairCeilingName = document.getElementById('pair-ceiling-name');
      const selectProductBtn = document.getElementById('select-product-btn');
      let roomLoadToken = 0;

      function updatePreview(code) {
        const item = COLORS.find(function (c) { return c.code === code; });
        if (!item) return;
        activeCode = item.code;

        const currentToken = ++roomLoadToken;
        const roomLoupeImg = document.getElementById('room-loupe-img');
        if (roomLoading) roomLoading.classList.remove('hidden');
        previewImg.classList.add('opacity-40');

        const loader = new Image();
        loader.onload = function () {
          if (currentToken !== roomLoadToken) return;
          previewImg.src = item.img;
          previewImg.alt = 'Không gian phòng mẫu ứng dụng sắc sơn ' + item.name;
          if (roomLoupeImg) roomLoupeImg.src = item.img;
          previewImg.classList.remove('opacity-40');
          if (roomLoading) roomLoading.classList.add('hidden');
        };
        loader.onerror = function () {
          if (currentToken !== roomLoadToken) return;
          previewImg.classList.remove('opacity-40');
          if (roomLoading) roomLoading.classList.add('hidden');
        };
        loader.src = item.img;

        if (roomWallPin && item.spot) {
          roomWallPin.style.left = item.spot.x;
          roomWallPin.style.top = item.spot.y;
        }
        if (roomPinDot) {
          roomPinDot.style.backgroundColor = item.hex;
        }
        if (roomPinNote && item.spot) {
          roomPinNote.textContent = item.spot.note;
        }

        previewChip.style.backgroundColor = item.hex;

        if (wallZoneFill) wallZoneFill.setAttribute('fill', item.hex);
        if (wallZoneCode) wallZoneCode.textContent = item.code;

        previewGroup.textContent = item.groupLabel;
        previewName.textContent = item.name;
        previewCode.textContent = item.code;
        previewLrv.textContent = item.lrv;
        previewDesc.textContent = item.desc;

        if (harmonyCeiling) harmonyCeiling.setAttribute('fill', item.ceiling.hex);
        if (harmonyMainWall) harmonyMainWall.setAttribute('fill', item.hex);
        if (harmonyMainWallCenter) harmonyMainWallCenter.setAttribute('fill', item.hex);
        if (harmonyAccentWall) harmonyAccentWall.setAttribute('fill', item.accent.hex);
        if (harmonyAccentSide) harmonyAccentSide.setAttribute('fill', item.accent.hex);

        pairMainSwatch.style.backgroundColor = item.hex;
        pairMainName.textContent = item.code;
        pairAccentSwatch.style.backgroundColor = item.accent.hex;
        pairAccentName.textContent = item.accent.code;
        pairCeilingSwatch.style.backgroundColor = item.ceiling.hex;
        pairCeilingName.textContent = item.ceiling.code;

        const encodedColor = encodeURIComponent(item.code);
        if (selectProductBtn) {
          selectProductBtn.setAttribute('href', 'san-pham.html?color=' + encodedColor);
        }

        swatchItems.forEach(function (el) {
          if (el.getAttribute('data-code') === code) {
            el.classList.add('is-active');
          } else {
            el.classList.remove('is-active');
          }
        });
      }

      if (roomZoomWrap && roomLoupe) {
        const ZOOM = 2.5;
        const LOUPE_SIZE = 144;
        const HALF = LOUPE_SIZE / 2;

        roomZoomWrap.addEventListener('mousemove', function (e) {
          const rect = roomZoomWrap.getBoundingClientRect();
          const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
          const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
          const loupeImg = document.getElementById('room-loupe-img');

          roomLoupe.classList.remove('hidden');
          roomLoupe.style.left = (x - HALF) + 'px';
          roomLoupe.style.top = (y - HALF) + 'px';

          if (loupeImg) {
            loupeImg.style.width = (rect.width * ZOOM) + 'px';
            loupeImg.style.height = (rect.height * ZOOM) + 'px';
            loupeImg.style.left = (-(x * ZOOM - HALF)) + 'px';
            loupeImg.style.top = (-(y * ZOOM - HALF)) + 'px';
          }
        });

        roomZoomWrap.addEventListener('mouseleave', function () {
          roomLoupe.classList.add('hidden');
        });
      }

      function applyFilters() {
        const q = searchQuery.trim().toLowerCase();
        let visibleCount = 0;

        swatchItems.forEach(function (el) {
          const code = el.getAttribute('data-code');
          const data = COLORS.find(function (c) { return c.code === code; });
          if (!data) return;

          const matchesGroup = activeGroup === 'all' || data.group === activeGroup;
          const matchesQuery = !q || data.name.toLowerCase().includes(q) || data.code.toLowerCase().includes(q);

          if (matchesGroup && matchesQuery) {
            el.classList.remove('hidden');
            visibleCount++;
          } else {
            el.classList.add('hidden');
          }
        });

        if (swatchCount) {
          swatchCount.textContent = visibleCount + ' mã màu tuyển chọn';
        }
        if (emptySearch) {
          if (visibleCount === 0) emptySearch.classList.remove('hidden');
          else emptySearch.classList.add('hidden');
        }
      }

      swatchItems.forEach(function (el) {
        el.addEventListener('click', function () {
          updatePreview(el.getAttribute('data-code'));
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            updatePreview(el.getAttribute('data-code'));
          }
        });
      });

      filterTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          activeGroup = tab.getAttribute('data-group') || 'all';
          filterTabs.forEach(function (t) {
            const isActive = t === tab;
            t.setAttribute('aria-selected', isActive ? 'true' : 'false');
            if (isActive) {
              t.classList.remove('bg-surface', 'text-on-surface', 'border-outline-variant');
              t.classList.add('bg-primary', 'text-on-primary', 'border-primary');
            } else {
              t.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
              t.classList.add('bg-surface', 'text-on-surface', 'border-outline-variant');
            }
          });
          applyFilters();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', function () {
          searchQuery = searchInput.value;
          applyFilters();
        });
      }


    
    })();
