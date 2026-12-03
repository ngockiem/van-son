// Page behaviour for the static demo.
(function () {
      let currentArea = 'interior';
      let currentCondition = 'new';

      const areaBtns = Array.from(document.querySelectorAll('.area-btn'));
      const conditionBtns = Array.from(document.querySelectorAll('.condition-btn'));

      const inputLength = document.getElementById('input-length');
      const inputWidth = document.getElementById('input-width');
      const inputHeight = document.getElementById('input-height');
      const includeCeiling = document.getElementById('include-ceiling');
      const inputDoors = document.getElementById('input-doors');
      const inputWindows = document.getElementById('input-windows');
      const deductSummary = document.getElementById('deduct-summary');
      const resetBtn = document.getElementById('reset-calc-btn');

      const resArea = document.getElementById('res-area');
      const resWallArea = document.getElementById('res-wall-area');
      const resCeilingArea = document.getElementById('res-ceiling-area');
      const resDeductArea = document.getElementById('res-deduct-area');
      const resPrimerLiters = document.getElementById('res-primer-liters');
      const resTopcoatLiters = document.getElementById('res-topcoat-liters');
      const resPrimerName = document.getElementById('res-primer-name');
      const resPrimerPacks = document.getElementById('res-primer-packs');
      const resTopcoatName = document.getElementById('res-topcoat-name');
      const resTopcoatPacks = document.getElementById('res-topcoat-packs');

      const viewResultsBtn = document.getElementById('view-results-btn');
      const resultsSection = document.getElementById('ket-qua-de-xuat');
      const recSubtitle = document.getElementById('rec-subtitle');
      const recCard2Link = document.getElementById('rec-card-2-link');
      const recCard3Link = document.getElementById('rec-card-3-link');

      function productHref(code) {
        return 'chi-tiet-san-pham.html?product=' + code;
      }

      function recommendPacks(litersNeeded) {
        if (litersNeeded <= 0) return '0 lon';
        let rem = Math.ceil(litersNeeded);
        let b18 = Math.floor(rem / 18);
        rem = rem % 18;

        if (rem >= 14) {
          b18 += 1;
          rem = 0;
        }

        let b5 = Math.floor(rem / 5);
        rem = rem % 5;

        if (rem >= 4) {
          b5 += 1;
          rem = 0;
        }

        const b1 = rem;
        const parts = [];
        if (b18 > 0) parts.push(b18 + ' thùng 18L');
        if (b5 > 0) parts.push(b5 + ' lon 5L');
        if (b1 > 0) parts.push(b1 + ' lon 1L');
        return parts.join(' + ') || '1 lon 1L';
      }

      function updateSelectionUI(buttons, activeVal, attrName, checkClass) {
        buttons.forEach(function (btn) {
          const isSelected = btn.dataset[attrName] === activeVal;
          btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          const checkIcon = btn.querySelector('.' + checkClass);
          const subText = btn.querySelector('.option-sub');
          const optIcon = btn.querySelector('.option-icon');
          if (isSelected) {
            btn.classList.remove('border-outline-variant', 'bg-surface', 'text-on-surface', 'hover:border-primary');
            btn.classList.add('border-primary', 'bg-primary', 'text-on-primary');
            if (checkIcon) checkIcon.classList.remove('hidden');
            if (subText) {
              subText.classList.remove('text-on-surface-variant');
              subText.classList.add('opacity-80');
            }
            if (optIcon) {
              optIcon.classList.remove('text-antique-gold-text');
            }
          } else {
            btn.classList.remove('border-primary', 'bg-primary', 'text-on-primary');
            btn.classList.add('border-outline-variant', 'bg-surface', 'text-on-surface', 'hover:border-primary');
            if (checkIcon) checkIcon.classList.add('hidden');
            if (subText) {
              subText.classList.remove('opacity-80');
              subText.classList.add('text-on-surface-variant');
            }
            if (optIcon) {
              optIcon.classList.add('text-antique-gold-text');
            }
          }
        });
      }

      function updateRecommendations(netArea, primerLiters, topcoatLiters, primerPacks, topcoatPacks, L, W, H) {
        const areaText = currentArea === 'interior' ? 'Trong nhà' : 'Ngoài trời';
        const condText = currentCondition === 'new' ? 'Tường mới' : 'Sơn lại tường cũ';

        if (recSubtitle) {
          recSubtitle.textContent =
            'Đề xuất hệ sơn và vật tư phụ trợ phù hợp cho không gian ' + areaText + ' · ' + condText + ' (' + netArea.toFixed(1) + ' m²).';
        }

        const specAreaType = document.getElementById('spec-area-type');
        const specCondition = document.getElementById('spec-condition');
        const specDimensions = document.getElementById('spec-dimensions');
        const specNetArea = document.getElementById('spec-net-area');
        const specPrimerTotal = document.getElementById('spec-primer-total');
        const specTopcoatTotal = document.getElementById('spec-topcoat-total');

        if (specAreaType) specAreaType.textContent = areaText;
        if (specCondition) specCondition.textContent = condText;
        if (specDimensions) specDimensions.textContent = L.toFixed(1) + ' × ' + W.toFixed(1) + ' × ' + H.toFixed(1) + ' m';
        if (specNetArea) specNetArea.textContent = netArea.toFixed(1) + ' m²';
        if (specPrimerTotal) specPrimerTotal.textContent = primerLiters.toFixed(1) + ' lít';
        if (specTopcoatTotal) specTopcoatTotal.textContent = topcoatLiters.toFixed(1) + ' lít';

        const c1Qty = document.getElementById('rec-card-1-qty');
        const c1Desc = document.getElementById('rec-card-1-desc');
        if (c1Qty) c1Qty.textContent = primerPacks;
        if (c1Desc) {
          c1Desc.textContent = currentCondition === 'new'
            ? 'Kháng kiềm vượt trội cho tường mới, tăng độ bám lớp phủ.'
            : 'Khóa nền cũ và tăng độ bám dính cho lớp sơn mới đồng đều.';
        }

        const c2Img = document.getElementById('rec-card-2-img');
        const c2Title = document.getElementById('rec-card-2-title');
        const c2Desc = document.getElementById('rec-card-2-desc');
        const c2Qty = document.getElementById('rec-card-2-qty');
        if (currentArea === 'interior') {
          if (c2Img) c2Img.src = 'assets/images/warranty-interior-matte.webp';
          if (c2Title) c2Title.textContent = 'Vân Sơn Siêu Lì Nội Thất';
          if (c2Desc) c2Desc.textContent = 'Mặt sơn mờ mịn như nhung, nhẹ mùi và che lấp khuyết điểm.';
          if (recCard2Link) recCard2Link.href = productHref('VS-NT01');
        } else {
          if (c2Img) c2Img.src = 'assets/images/warranty-exterior-coat.webp';
          if (c2Title) c2Title.textContent = 'Vân Sơn Bền Thời Tiết';
          if (c2Desc) c2Desc.textContent = 'Chống tia UV, chống bám bụi và bền màu dưới nắng mưa nhiệt đới.';
          if (recCard2Link) recCard2Link.href = productHref('VS-NG02');
        }
        if (c2Qty) c2Qty.textContent = topcoatPacks;

        const c3Img = document.getElementById('rec-card-3-img');
        const c3Tag = document.getElementById('rec-card-3-tag');
        const c3Title = document.getElementById('rec-card-3-title');
        const c3Desc = document.getElementById('rec-card-3-desc');
        const c3Qty = document.getElementById('rec-card-3-qty');
        if (currentArea === 'interior') {
          if (c3Img) c3Img.src = 'assets/images/product-pearl-gloss.webp';
          if (c3Tag) c3Tag.textContent = 'Tùy chọn bóng mờ';
          if (c3Title) c3Title.textContent = 'Vân Sơn Bóng Ngọc Trai';
          if (c3Desc) c3Desc.textContent = 'Ánh ngọc trai dịu nhẹ, lau chùi vết bẩn vượt trội cho phòng khách.';
          if (c3Qty) c3Qty.textContent = topcoatPacks;
          if (recCard3Link) recCard3Link.href = productHref('VS-NT03');
        } else {
          if (c3Img) c3Img.src = 'assets/images/warranty-chong-tham-dan-hoi.webp';
          if (c3Tag) c3Tag.textContent = 'Chống thấm tường đứng';
          if (c3Title) c3Title.textContent = 'Chống Thấm Đàn Hồi Pro';
          if (c3Desc) c3Desc.textContent = 'Che phủ vết nứt chân chim, ngăn thấm ngược cho mặt tiền.';
          if (c3Qty) c3Qty.textContent = recommendPacks(netArea / 9);
          if (recCard3Link) recCard3Link.href = productHref('VS-CT05');
        }

        const auxPuttyQty = document.getElementById('aux-putty-qty');
        const auxCleanerQty = document.getElementById('aux-cleaner-qty');
        const auxClearQty = document.getElementById('aux-clear-qty');
        if (auxPuttyQty) auxPuttyQty.textContent = 'Đề xuất: ' + Math.max(1, Math.ceil((netArea * 0.9) / 40)) + ' bao 40kg';
        if (auxCleanerQty) auxCleanerQty.textContent = 'Đề xuất: ' + Math.max(1, Math.ceil(netArea / 60)) + ' can 5L';
        if (auxClearQty) auxClearQty.textContent = 'Đề xuất: ' + recommendPacks(netArea / 14);
      }

      function calculate() {
        const L = Math.max(0, parseFloat(inputLength.value) || 0);
        const W = Math.max(0, parseFloat(inputWidth.value) || 0);
        const H = Math.max(0, parseFloat(inputHeight.value) || 0);
        const doors = Math.max(0, parseInt(inputDoors.value, 10) || 0);
        const windows = Math.max(0, parseInt(inputWindows.value, 10) || 0);

        const wallArea = 2 * (L + W) * H;
        const ceilingArea = (includeCeiling.checked && currentArea === 'interior') ? (L * W) : 0;
        const deductArea = doors * 1.9 + windows * 1.4;
        const netArea = Math.max(0, wallArea + ceilingArea - deductArea);

        if (deductSummary) {
          deductSummary.textContent = 'Tổng trừ: ' + deductArea.toFixed(1) + ' m²';
        }

        const topcoatCoverage = currentArea === 'interior' ? 12 : 10;
        const primerCoverage = currentCondition === 'new' ? 11.5 : 13.5;

        const primerLiters = netArea > 0 ? (netArea / primerCoverage) * 1.05 : 0;
        const topcoatLiters = netArea > 0 ? ((netArea * 2) / topcoatCoverage) * 1.05 : 0;

        resArea.textContent = netArea.toFixed(1);
        if (resWallArea) resWallArea.textContent = wallArea.toFixed(1) + ' m²';
        if (resCeilingArea) resCeilingArea.textContent = ceilingArea.toFixed(1) + ' m²';
        if (resDeductArea) resDeductArea.textContent = '-' + deductArea.toFixed(1) + ' m²';

        resPrimerLiters.textContent = primerLiters.toFixed(1);
        resTopcoatLiters.textContent = topcoatLiters.toFixed(1);

        resPrimerName.textContent = currentCondition === 'new' ? 'Sơn lót kháng kiềm' : 'Sơn lót tăng độ bám';
        resTopcoatName.textContent = currentArea === 'interior' ? 'Sơn phủ nội thất' : 'Sơn phủ ngoại thất';

        const primerPacks = recommendPacks(primerLiters);
        const topcoatPacks = recommendPacks(topcoatLiters);
        resPrimerPacks.textContent = primerPacks;
        resTopcoatPacks.textContent = topcoatPacks;

        updateRecommendations(netArea, primerLiters, topcoatLiters, primerPacks, topcoatPacks, L, W, H);
      }

      areaBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentArea = btn.dataset.area;
          updateSelectionUI(areaBtns, currentArea, 'area', 'area-check');
          if (currentArea === 'exterior' && includeCeiling) {
            includeCeiling.checked = false;
          } else if (currentArea === 'interior' && includeCeiling) {
            includeCeiling.checked = true;
          }
          calculate();
        });
      });

      conditionBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentCondition = btn.dataset.condition;
          updateSelectionUI(conditionBtns, currentCondition, 'condition', 'condition-check');
          calculate();
        });
      });

      [inputLength, inputWidth, inputHeight, inputDoors, inputWindows].forEach(function (el) {
        if (el) el.addEventListener('input', calculate);
      });

      if (includeCeiling) {
        includeCeiling.addEventListener('change', calculate);
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          currentArea = 'interior';
          currentCondition = 'new';
          updateSelectionUI(areaBtns, currentArea, 'area', 'area-check');
          updateSelectionUI(conditionBtns, currentCondition, 'condition', 'condition-check');
          inputLength.value = '5.5';
          inputWidth.value = '4.2';
          inputHeight.value = '3.2';
          includeCeiling.checked = true;
          inputDoors.value = '1';
          inputWindows.value = '2';
          calculate();
        });
      }

      if (viewResultsBtn && resultsSection) {
        viewResultsBtn.addEventListener('click', function () {
          calculate();
          resultsSection.classList.remove('hidden');
          resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      const exportPdfBtn = document.getElementById('export-pdf-btn');
      const pdfFeedback = document.getElementById('pdf-feedback');
      if (exportPdfBtn && pdfFeedback) {
        exportPdfBtn.addEventListener('click', function () {
          pdfFeedback.classList.remove('hidden');
          pdfFeedback.textContent =
            'Đã chuẩn bị bản PDF dự toán (' + resArea.textContent + ' m²). Quý khách có thể lưu lại và gửi qua Zalo OA cho Vân Sơn.';
        });
      }

      calculate();


    
    })();
