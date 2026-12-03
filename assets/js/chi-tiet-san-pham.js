// Page behaviour for the static demo.
(function () {
      // Visual stage state (Volume + Color)
      const visualBucketWrap = document.getElementById('visual-bucket-wrap');
      const visualBucketLid = document.getElementById('visual-bucket-lid');
      const visualBucketBody = document.getElementById('visual-bucket-body');
      const visualBucketText = document.getElementById('visual-bucket-text');
      const visualColorChip = document.getElementById('visual-color-chip');
      const visualColorCode = document.getElementById('visual-color-code');
      const mainCaption = document.getElementById('main-image-caption');

      const PRODUCTS = window.VANSON_PRODUCTS || [];
      const product = (function () {
        const requested = (new URLSearchParams(window.location.search).get('product') || '').trim().toUpperCase();
        return PRODUCTS.find(function (item) { return item.code.toUpperCase() === requested; }) || PRODUCTS[0];
      })();

      function setText(selector, value) {
        const el = selector.charAt(0) === '['
          ? document.querySelector(selector)
          : document.getElementById(selector);
        if (el && value != null) el.textContent = value;
      }

      function volumeOptions(item) {
        const packs = (item.packs || []).join(' ');
        const options = [];
        if (/\b1L\b|\b1kg\b/i.test(packs)) {
          options.push({ key: '1L', label: 'Lon 1 Lít', short: 'Lon 1L', scale: '0.72' });
        }
        if (/\b5L\b|\b5kg\b/i.test(packs)) {
          options.push({ key: '5L', label: 'Lon 5 Lít', short: 'Lon 5L', scale: '0.9' });
        }
        if (/\b40kg\b/i.test(packs)) {
          options.push({ key: '40kg', label: 'Bao 40kg', short: 'Bao 40kg', scale: '1.1' });
        } else if (/\b18L\b|\b20kg\b|\b15kg\b/i.test(packs)) {
          const fifteen = /\b15kg\b/i.test(packs);
          options.push({
            key: '18L',
            label: fifteen ? 'Thùng 15kg' : 'Thùng 18 Lít',
            short: fifteen ? 'Thùng 15kg' : 'Thùng 18L',
            scale: '1.1'
          });
        }
        return options.length ? options : [{ key: '18L', label: 'Thùng 18 Lít', short: 'Thùng 18L', scale: '1.1' }];
      }

      function coverageRange(value) {
        const match = (value || '').match(/(\d+(?:[.,]\d+)?)\s*[–-]\s*(\d+(?:[.,]\d+)?)/);
        if (!match) return null;
        return [
          parseFloat(match[1].replace(',', '.')),
          parseFloat(match[2].replace(',', '.'))
        ];
      }

      function volumeNoteFor(item, option) {
        const range = coverageRange(item.coverage);
        const liters = (option.label.match(/(\d+(?:[.,]\d+)?)\s*L/i) || [])[1];
        const factor = liters ? parseFloat(liters.replace(',', '.')) / 2 : 1;
        if (!range) return option.label + ' · ' + item.coverage;
        const low = Math.round(range[0] * factor);
        const high = Math.round(range[1] * factor);
        return option.label + ' · Phủ khoảng ' + low + '–' + high + ' m² (2 lớp)';
      }

      function derivedSpecs(item) {
        const isHeat = /Chống Nóng/.test(item.name);
        const exterior = /Ngoại thất|Chống thấm/.test(item.line) || isHeat;
        const auxiliary = /Phụ trợ thi công/.test(item.line);
        const gloss = /Siêu bóng/.test(item.finish)
          ? '≥ 60 GU (Satin bóng ngọc trai)'
          : /Bóng mờ/.test(item.finish)
            ? '18–30 GU (Bóng mờ)'
            : auxiliary
              ? 'Không đo (sản phẩm phụ trợ)'
              : '< 3 GU (Mờ sang trọng không phản quang)';
        return {
          dry: exterior ? '45 phút (ở 30°C)' : auxiliary ? '20–30 phút' : '30 phút (ở 30°C)',
          recoat: exterior ? 'Tối thiểu 3 giờ' : 'Tối thiểu 2 giờ',
          gloss: gloss,
          voc: auxiliary || isHeat || /Chống thấm|Sơn lót/.test(item.line)
            ? '< 5 g/L (Thân thiện môi trường)'
            : '< 1 g/L (Chuẩn Zero VOC)',
          standard: isHeat
            ? 'QCVN 16:2023/BXD · ASTM E1980'
            : /Chống thấm/.test(item.line)
              ? 'TCVN 8652:2012 · ASTM D7234'
              : /Ngoại thất/.test(item.line)
                ? 'QCVN 16:2023/BXD · ISO 11341'
                : 'QCVN 16:2023/BXD · Green Label Singapore'
        };
      }

      function systemFor(item) {
        const name = item.name;
        if (/Chống Nóng/.test(name)) {
          return {
            heading: 'Hệ thống chống nóng đề nghị cho mái và sân thượng',
            layers: [
              { title: 'Vệ sinh & xử lý mái', desc: 'Làm sạch bụi bẩn, rêu mốc và lớp sơn cũ bong tróc. Góc mái và vết nứt cần được xử lý trước khi thi công ' + name + '.', note: 'Bề mặt khô, không đọng nước' },
              { title: 'Lớp lót chống kiềm', desc: 'Sơn lót kháng kiềm chuyên dụng giúp tăng độ bám dính trên mái bê tông và tôn đã xử lý.', note: 'Định mức: 10–12 m²/L' },
              { title: '2 lớp ' + name, desc: name + ' (' + item.code + ') dùng hạt gốm phản xạ hồng ngoại, giảm hấp thụ nhiệt cho bề mặt ' + item.texture + '.', note: item.coverage + ' · phản xạ tới 88%' }
            ]
          };
        }
        if (item.line === 'Ngoại thất') {
          return {
            heading: 'Hệ thống sơn đề nghị cho mặt tiền ngoại thất',
            layers: [
              { title: 'Vệ sinh & xử lý rêu mốc', desc: 'Dùng VS-RM11 làm sạch rêu mốc, bụi bẩn và lớp sơn cũ bong tróc trước khi thi công ' + name + '.', note: 'Độ ẩm nền < 16%' },
              { title: 'Lớp lót ngoại thất', desc: 'Sơn lót kháng kiềm chuyên dụng giúp khóa bề mặt xi măng, tăng bám dính và giữ màu bền lâu.', note: 'Định mức: 10–12 m²/L' },
              { title: '2 lớp ' + name, desc: name + ' (' + item.code + ') tạo màng chống UV, chống rêu mốc với bề mặt ' + item.texture + '.', note: 'Định mức: ' + item.coverage + ' / lớp' }
            ]
          };
        }
        if (item.line === 'Sơn lót') {
          return {
            heading: 'Vai trò của ' + name + ' trong hệ thống sơn',
            layers: [
              { title: 'Nền phẳng & sạch', desc: 'Thi công 2 lớp bột trét VS-BT10, sau đó chà nhám và làm sạch bụi để lớp lót bám đều.', note: 'Độ dày: 1.0–1.5 mm / lớp' },
              { title: '1 lớp ' + name, desc: name + ' (' + item.code + ') khóa kiềm hóa từ xi măng, ngăn phấn hóa và tạo cầu nối cho sơn phủ.', note: 'Không pha loãng quá 10%' },
              { title: '2 lớp sơn phủ', desc: 'Chọn màu từ bảng màu Vân Sơn và thi công đúng định mức của dòng phủ tương ứng.', note: 'Cách lớp tối thiểu 2 giờ' }
            ]
          };
        }
        if (item.line === 'Chống thấm') {
          return {
            heading: 'Hệ thống chống thấm đề nghị với ' + name,
            layers: [
              { title: 'Xử lý vết nứt & góc', desc: 'Vệ sinh sạch sẽ, xử lý vết nứt và gia cố góc tường bằng lưới hoặc keo chuyên dụng.', note: 'Bề mặt phải khô, không đọng nước' },
              { title: 'Lớp chống thấm ' + name, desc: name + ' (' + item.code + ') được trộn hoặc thi công theo đúng tỷ lệ nhà sản xuất, quét đều tay.', note: item.coverage },
              { title: 'Lớp bảo vệ', desc: 'Sau khi màng chống thấm ổn định, thi công lớp bảo vệ hoặc sơn phủ phù hợp để tăng tuổi thọ công trình.', note: 'Thử nước 24 giờ trước khi phủ' }
            ]
          };
        }
        if (item.line === 'Sơn hiệu ứng') {
          return {
            heading: 'Hệ thống trang trí đề nghị cho ' + name,
            layers: [
              { title: 'Nền phẳng & lót màu', desc: 'Chuẩn bị nền mịn bằng VS-BT10 và sơn lót màu phù hợp để hiệu ứng lên đều.', note: 'Nền phải đồng nhất màu' },
              { title: 'Lớp hiệu ứng ' + name, desc: name + ' (' + item.code + ') tạo bề mặt ' + item.texture + ' bằng bay, rulo hoặc kỹ thuật thủ công.', note: 'Thi công liên tục một mặt' },
              { title: 'Phủ bảo vệ VS-PB12', desc: 'Dùng VS-PB12 để khóa bề mặt, chống bám bẩn mà vẫn giữ chiều sâu của hiệu ứng.', note: 'Phủ sau khi hiệu ứng khô hoàn toàn' }
            ]
          };
        }
        if (item.line === 'Phụ trợ thi công') {
          return {
            heading: 'Quy trình phối hợp đề nghị với ' + name,
            layers: [
              { title: 'Chuẩn bị bề mặt', desc: name + ' (' + item.code + ') được dùng ngay sau khi bề mặt đã sạch, khô và ổn định.', note: item.coverage },
              { title: 'Xử lý chuyên biệt', desc: item.intro, note: item.texture },
              { title: 'Sơn phủ hoàn thiện', desc: 'Sau khi xử lý bằng ' + name + ', thi công hệ sơn phủ Vân Sơn tương ứng để hoàn thiện công trình.', note: 'Ứng dụng: ' + item.application }
            ]
          };
        }
        return {
          heading: 'Hệ thống sơn đề nghị cho nội thất với ' + name,
          layers: [
            { title: '2 lớp Bột Trét Tường', desc: 'VS-BT10 lấp đầy lỗ rỗ hồ vữa, tạo bề mặt phẳng mịn trước khi lót.', note: 'Độ dày: 1.0–1.5 mm / lớp' },
            { title: '1 lớp Sơn Lót Kháng Kiềm', desc: 'VS-SL04 khóa kiềm hóa từ xi măng, tăng độ bám dính và giúp màu lên chuẩn.', note: 'Định mức: 10–12 m²/L' },
            { title: '2 lớp ' + name, desc: name + ' (' + item.code + ') mang lại bề mặt ' + item.texture + ', dễ lau chùi và đồng màu.', note: 'Định mức: ' + item.coverage + ' / lớp' }
          ]
        };
      }

      function guideFor(item) {
        if (/Chống Nóng/.test(item.name)) {
          return [
            { title: 'Khảo sát & vệ sinh mái', text: 'Kiểm tra độ dốc và các điểm đọng nước, làm sạch bụi bẩn, rêu mốc trước khi thi công ' + item.code + '.' },
            { title: 'Xử lý mối nối', text: 'Gia cố mối nối tôn, vết nứt bê tông và các vị trí xuyên mái bằng vật liệu phù hợp.' },
            { title: 'Sơn lót & 2 lớp phủ', text: 'Sơn lót kháng kiềm rồi thi công 2 lớp ' + item.name + ', lăn đều tay theo một chiều để hạt gốm phân bố đồng đều.' },
            { title: 'Kiểm tra & bảo dưỡng', text: 'Sau 24 giờ kiểm tra độ phủ; định kỳ rửa nhẹ bề mặt để giữ hiệu suất phản xạ nhiệt.' }
          ];
        }
        if (item.line === 'Chống thấm') {
          return [
            { title: 'Làm sạch bề mặt', text: 'Loại bỏ bụi, rêu mốc và lớp cũ bong tróc. Góc tường và vết nứt cần gia cố trước khi thi công ' + item.code + '.' },
            { title: 'Pha đúng tỷ lệ', text: item.intro + ' Tuân thủ tỷ lệ pha và thời gian chờ của nhà sản xuất.' },
            { title: 'Quét 2 lớp chéo', text: 'Quét lớp đầu theo chiều ngang, lớp sau theo chiều dọc để màng phủ kín, không chỗ hở.' },
            { title: 'Thử nước & bảo vệ', text: 'Ngâm thử nước tối thiểu 24 giờ trước khi thi công lớp bảo vệ hoặc sơn phủ.' }
          ];
        }
        if (item.line === 'Sơn hiệu ứng') {
          return [
            { title: 'Chuẩn bị nền', text: 'Nền phải phẳng, khô và được lót màu đồng nhất để vân hiệu ứng không bị gãy.' },
            { title: 'Thử mẫu trước', text: 'Thử kỹ thuật trên bề mặt nhỏ để chọn độ dày hạt và hướng vân phù hợp ' + item.texture + '.' },
            { title: 'Thi công một mặt', text: 'Thi công liên tục theo từng mảng, tránh dừng giữa chừng để không để lại vết nối.' },
            { title: 'Phủ bảo vệ', text: 'Sau khi khô hoàn toàn, dùng VS-PB12 để khóa màu và tăng khả năng lau chùi.' }
          ];
        }
        if (item.line === 'Phụ trợ thi công') {
          return [
            { title: 'Kiểm tra bề mặt', text: item.application },
            { title: 'Pha & khuấy đều', text: 'Khuấy kỹ trước khi dùng, pha loãng đúng hướng dẫn và sử dụng trong thời gian cho phép.' },
            { title: 'Thi công đúng định mức', text: item.intro + ' Định mức tham khảo: ' + item.coverage + '.' },
            { title: 'Vệ sinh dụng cụ', text: 'Rửa sạch dụng cụ ngay sau khi thi công để vật liệu không bám cứng.' }
          ];
        }
        return [
          { title: 'Chuẩn bị bề mặt', text: 'Tường mới để khô 21–28 ngày, độ ẩm dưới 16%, sạch bụi bột trét và rêu mốc.' },
          { title: 'Pha loãng & khuấy đều', text: 'Khuấy kỹ ' + item.code + ' trước khi dùng. Pha tối đa 5–10% nước sạch cho lớp đầu nếu cần.' },
          { title: 'Thi công 2 lớp', text: 'Dùng rulo sợi ngắn hoặc máy phun Airless, lăn đều tay theo một chiều. ' + item.texture + '.' },
          { title: 'Bảo dưỡng & vệ sinh', text: 'Rửa dụng cụ bằng nước ngay sau khi thi công; màng sơn đạt độ cứng tối ưu sau 7 ngày.' }
        ];
      }

      function productLineLabel(item) {
        return /Chống Nóng/.test(item.name) ? 'Chống nóng mái' : item.line;
      }

      function paletteSubtitleFor(item) {
        const line = productLineLabel(item);
        if (/Ngoại thất|Chống nóng/i.test(line)) {
          return 'Mã màu xám là màu chuyên dụng cho Sơn hiệu ứng, không pha được trên hệ ' + line + '. Chọn mã còn lại để cập nhật màu sản phẩm.';
        }
        if (item.line === 'Sơn hiệu ứng') {
          return 'Mã màu xám là màu chuyên dụng cho dòng Ngoại thất, không pha được trên hệ Sơn hiệu ứng. Chọn mã còn lại để cập nhật màu sản phẩm.';
        }
        return 'Mã màu xám là màu chuyên dụng cho dòng Ngoại thất hoặc Sơn hiệu ứng, không pha được trên hệ ' + line + '. Chọn mã còn lại để cập nhật màu sản phẩm.';
      }

      function hydrateProductDetail() {
        if (!product) return;
        document.title = product.name + ' — Vân Sơn Atelier';
        setText('detail-breadcrumb', product.name);
        setText('detail-code', product.code);
        const displayLine = productLineLabel(product);
        setText('detail-eyebrow', displayLine + ' · ' + product.finish);
        setText('detail-title', product.name + ' — Vân Sơn Atelier');
        setText('detail-intro', product.intro + ' Ứng dụng: ' + product.application + ' Bề mặt: ' + product.texture + '.');
        setText('detail-coverage', product.coverage);
        setText('detail-dry', derivedSpecs(product).dry.replace(' (ở 30°C)', ''));
        setText('detail-gloss', derivedSpecs(product).gloss.split(' (')[0]);

        const specs = derivedSpecs(product);
        const coverageSpec = /m²/.test(product.coverage)
          ? product.coverage + ' / lớp (tùy bề mặt)'
          : /TCVN|ISO|QCVN/.test(product.coverage)
            ? 'Đạt chuẩn ' + product.coverage
            : /Phản xạ/.test(product.coverage)
              ? product.coverage + ' bức xạ mặt trời'
              : product.coverage + ' (theo khuyến nghị kỹ thuật)';
        setText('spec-coverage', coverageSpec);
        setText('spec-dry', specs.dry);
        setText('spec-recoat', specs.recoat);
        setText('spec-gloss', specs.gloss);
        setText('spec-voc', specs.voc);
        setText('spec-standard', specs.standard);

        const mainImage = document.getElementById('main-product-image');
        if (mainImage) {
          mainImage.src = product.image;
          mainImage.alt = product.alt;
        }
        setText('palette-product-code', 'Thư viện sắc màu · ' + product.code);
        setText('palette-modal-title', 'Chọn màu cho ' + product.name);
        setText('palette-modal-subtitle', paletteSubtitleFor(product));

        const options = volumeOptions(product);
        volumeBtns.forEach(function (btn) {
          const option = options.find(function (item) { return item.key === btn.dataset.volume; });
          if (!option) {
            btn.hidden = true;
            return;
          }
          btn.hidden = false;
          btn.dataset.volumeLabel = option.label;
          btn.dataset.scale = option.scale;
          btn.dataset.note = volumeNoteFor(product, option);
          const labelEl = btn.querySelector('span');
          if (labelEl) labelEl.textContent = option.key === '40kg' ? '40 kg' : option.label.replace(/^(Lon|Thùng) /, '');
        });

        const preferred = options.find(function (item) { return item.key === '18L' || item.key === '40kg'; }) || options[0];
        const preferredBtn = volumeBtns.find(function (btn) { return btn.dataset.volume === preferred.key; });
        volumeBtns.forEach(function (btn) {
          btn.classList.remove('border-primary', 'bg-primary', 'text-on-primary');
          btn.classList.add('border-outline-variant', 'bg-surface', 'text-on-surface');
        });
        if (preferredBtn) {
          preferredBtn.classList.remove('border-outline-variant', 'bg-surface', 'text-on-surface');
          preferredBtn.classList.add('border-primary', 'bg-primary', 'text-on-primary');
        }
        const note = volumeNoteFor(product, preferred);
        currentVolume = {
          code: preferred.key,
          label: preferred.label,
          short: note.replace(/\s*\(2 lớp\)/, ''),
          scale: preferred.scale
        };
        setText('volume-coverage-note', note);
        setText('main-image-caption', currentVolume.short + ' · Màu ' + currentColor.short);

        const system = systemFor(product);
        setText('system-heading', system.heading);
        system.layers.forEach(function (layer, index) {
          setText('[data-system-title="' + index + '"]', layer.title);
          setText('[data-system-desc="' + index + '"]', layer.desc);
          setText('[data-system-note="' + index + '"]', layer.note);
        });

        const guide = guideFor(product);
        guide.forEach(function (step, index) {
          setText('[data-guide-title="' + index + '"]', step.title);
          setText('[data-guide-text="' + index + '"]', step.text);
        });
      }

      const BUCKET_SCALES = { '1L': '0.72', '5L': '0.9', '18L': '1.1', '40kg': '1.1' };
      let currentVolume = { code: '18L', label: 'Thùng 18 Lít', short: 'Thùng 18L · Phủ khoảng 105–125 m²', scale: '1.1' };
      let currentColor = { short: 'Trắng Lụa', code: 'VS OW 1001', hex: '#F4F1EA' };

      function getContrastInk(hex) {
        const clean = (hex || '#FBFBF8').replace('#', '');
        const r = parseInt(clean.slice(0, 2), 16) / 255;
        const g = parseInt(clean.slice(2, 4), 16) / 255;
        const b = parseInt(clean.slice(4, 6), 16) / 255;
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        return lum < 0.22 ? '#FBFBF8' : '#16241F';
      }

      function syncProductVisual() {
        const inkColor = getContrastInk(currentColor.hex);
        if (visualBucketWrap) visualBucketWrap.style.transform = 'scale(' + currentVolume.scale + ')';
        if (visualBucketLid) visualBucketLid.setAttribute('fill', currentColor.hex);
        if (visualBucketBody) visualBucketBody.setAttribute('fill', currentColor.hex);
        if (visualBucketText) {
          visualBucketText.textContent = currentVolume.code;
          visualBucketText.setAttribute('fill', inkColor);
        }
        if (visualColorChip) visualColorChip.style.backgroundColor = currentColor.hex;
        if (visualColorCode) visualColorCode.textContent = currentColor.code;
        if (mainCaption) {
          mainCaption.textContent = currentVolume.short + ' · Màu ' + currentColor.short;
        }
      }

      // Volume selector
      const volumeBtns = Array.from(document.querySelectorAll('.volume-btn'));
      const volumeNote = document.getElementById('volume-coverage-note');
      hydrateProductDetail();
      volumeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (volumeNote && btn.dataset.note) volumeNote.textContent = btn.dataset.note;
          const volCode = btn.dataset.volume || '18L';
          currentVolume = {
            code: volCode,
            label: btn.dataset.volumeLabel || volCode,
            short: (btn.dataset.note || '').replace(/\s*\(2 lớp\)/, ''),
            scale: BUCKET_SCALES[volCode] || '1'
          };
          volumeBtns.forEach(function (b) {
            b.classList.remove('border-primary', 'bg-primary', 'text-on-primary');
            b.classList.add('border-outline-variant', 'bg-surface', 'text-on-surface');
          });
          btn.classList.remove('border-outline-variant', 'bg-surface', 'text-on-surface');
          btn.classList.add('border-primary', 'bg-primary', 'text-on-primary');
          syncProductVisual();
        });
      });

      // Color swatch picker
      const colorBtns = Array.from(document.querySelectorAll('.color-pick-btn'));
      const colorLabel = document.getElementById('selected-color-label');
      colorBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (colorLabel && btn.dataset.colorName) colorLabel.textContent = btn.dataset.colorName;
          currentColor = {
            short: btn.dataset.colorShort || 'Trắng Lụa',
            code: btn.dataset.colorCode || 'VS OW 1001',
            hex: btn.dataset.colorHex || '#F4F1EA'
          };
          colorBtns.forEach(function (b) {
            b.classList.remove('border-primary');
            b.classList.add('border-outline-variant');
          });
          btn.classList.remove('border-outline-variant');
          btn.classList.add('border-primary');
          syncProductVisual();
        });
      });

      syncProductVisual();

      // Palette Modal (danh sách màu kèm trạng thái phù hợp / không phù hợp)
      const PALETTE_LIBRARY = [
        { code: 'VS OW 1001', name: 'Trắng Lụa', group: 'white-neutral', hex: '#F4F1EA', compatible: true },
        { code: 'NP OW 1002P', name: 'Trắng Ngà Vôi', group: 'white-neutral', hex: '#F4EFE6', compatible: true },
        { code: 'VS-0108', name: 'Sứ Lụa Mờ', group: 'white-neutral', hex: '#ECE7DE', compatible: true },
        { code: 'VS-0115', name: 'Cát Vôi Sa Mạc', group: 'white-neutral', hex: '#E2DACD', compatible: true },
        { code: 'VS NN 2040', name: 'Cát Đá Vôi', group: 'cream', hex: '#DED5C6', compatible: true },
        { code: 'VS-0204', name: 'Kem Bơ Thảo Điền', group: 'cream', hex: '#EFE5CE', compatible: true },
        { code: 'VS-0212', name: 'Lúa Mạch Nắng', group: 'cream', hex: '#E5D4B3', compatible: true },
        { code: 'VS-0220', name: 'Vàng Hổ Phách', group: 'cream', hex: '#D9BF8F', compatible: true },
        { code: 'VS GN 3102', name: 'Rêu Ô Liu', group: 'sage', hex: '#8A917D', compatible: true },
        { code: 'VS-0418', name: 'Xanh Rêu Cổ', group: 'sage', hex: '#7D8471', compatible: true },
        { code: 'VS-0425', name: 'Lá Ô Liu Nhạt', group: 'sage', hex: '#A2A898', compatible: true },
        { code: 'VS-0432', name: 'Xanh Bạc Hà Nhạt', group: 'sage', hex: '#B6C0B2', compatible: true },
        { code: 'VS GY 4018', name: 'Xám Bê Tông', group: 'grey', hex: '#9C9993', compatible: true },
        { code: 'NP N 1995P', name: 'Xám Đá Cuội', group: 'grey', hex: '#B4B0A8', compatible: true },
        { code: 'VS-0614', name: 'Xi Măng Khói', group: 'grey', hex: '#7E7B75', only: 'effect', reason: 'Chỉ dùng cho Sơn hiệu ứng' },
        { code: 'VS-0905', name: 'Than Gỗ Trầm', group: 'grey', hex: '#2E2D2A', only: 'exterior', reason: 'Chỉ dùng cho Ngoại thất' },
        { code: 'VS-0722', name: 'Đất Nung Hội An', group: 'terracotta', hex: '#B47B62', compatible: true },
        { code: 'VS-0730', name: 'Gạch Nung Chiều', group: 'terracotta', hex: '#9A5B44', only: 'exterior', reason: 'Chỉ dùng cho Ngoại thất' },
        { code: 'VS-0745', name: 'Nâu Cà Phê Rang', group: 'terracotta', hex: '#7B4E3B', only: 'effect', reason: 'Chỉ dùng cho Sơn hiệu ứng' }
      ];

      function colorStatus(item) {
        if (!product) return { ok: false, reason: 'Không xác định được sản phẩm' };
        if (item.only === 'exterior' && !/Ngoại thất|Chống nóng/i.test(productLineLabel(product))) {
          return { ok: false, reason: item.reason || 'Chỉ dùng cho Ngoại thất' };
        }
        if (item.only === 'effect' && product.line !== 'Sơn hiệu ứng') {
          return { ok: false, reason: item.reason || 'Chỉ dùng cho Sơn hiệu ứng' };
        }
        return { ok: item.compatible !== false, reason: item.reason || 'Không phù hợp với sản phẩm này' };
      }

      const openPaletteBtn = document.getElementById('open-palette-modal-btn');
      const closePaletteBtn = document.getElementById('close-palette-modal-btn');
      const paletteModal = document.getElementById('palette-modal');
      const modalGrid = document.getElementById('modal-color-grid');
      const modalEmpty = document.getElementById('modal-color-empty');
      const modalSearch = document.getElementById('modal-color-search');
      const modalGroupBtns = Array.from(document.querySelectorAll('.modal-group-btn'));
      let modalActiveGroup = 'all';

      function applySelectedColor(item) {
        if (colorLabel) colorLabel.textContent = item.name + ' · ' + item.code;
        currentColor = {
          short: item.name,
          code: item.code,
          hex: item.hex
        };
        colorBtns.forEach(function (b) {
          if (b.dataset.colorCode === item.code) {
            b.classList.remove('border-outline-variant');
            b.classList.add('border-primary');
          } else {
            b.classList.remove('border-primary');
            b.classList.add('border-outline-variant');
          }
        });
        syncProductVisual();
      }

      function normalizeModalStr(s) {
        return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
      }

      function renderPaletteModal() {
        if (!modalGrid) return;
        const q = normalizeModalStr(modalSearch ? modalSearch.value.trim() : '');
        const filtered = PALETTE_LIBRARY.filter(function (c) {
          const okGroup = modalActiveGroup === 'all' || c.group === modalActiveGroup;
          const okSearch = !q || normalizeModalStr(c.name + ' ' + c.code).includes(q);
          return okGroup && okSearch;
        });

        modalGrid.innerHTML = '';
        if (modalEmpty) {
          if (filtered.length === 0) modalEmpty.classList.remove('hidden');
          else modalEmpty.classList.add('hidden');
        }

        filtered.forEach(function (item) {
          const status = colorStatus(item);
          const cardBtn = document.createElement('button');
          cardBtn.type = 'button';
          const isSelected = status.ok && item.code === currentColor.code;

          if (!status.ok) {
            cardBtn.disabled = true;
            cardBtn.setAttribute('aria-disabled', 'true');
            cardBtn.className = 'text-left border border-outline-variant bg-surface-container p-gutter-sm opacity-55 grayscale cursor-not-allowed flex flex-col gap-gutter-xs';
          } else {
            cardBtn.className = isSelected
              ? 'text-left border-2 border-primary bg-surface-container-low p-gutter-sm cursor-pointer flex flex-col gap-gutter-xs transition-colors duration-state-change'
              : 'text-left border border-outline-variant bg-surface hover:border-primary p-gutter-sm cursor-pointer flex flex-col gap-gutter-xs transition-colors duration-state-change';
          }

          const swatchBox = document.createElement('div');
          swatchBox.className = 'w-full aspect-[4/3] border border-outline-variant relative';
          swatchBox.style.backgroundColor = status.ok ? item.hex : '#B8B7B4';

          if (!status.ok) {
            const badge = document.createElement('span');
            badge.className = 'absolute bottom-1.5 left-1.5 right-1.5 bg-surface/95 text-on-surface-variant px-1.5 py-0.5 text-[11px] font-label uppercase tracking-wider text-center border border-outline-variant';
            badge.textContent = status.reason || 'Không phù hợp';
            swatchBox.appendChild(badge);
          } else if (isSelected) {
            const check = document.createElement('span');
            check.className = 'material-symbols-outlined absolute top-1.5 right-1.5 bg-primary text-on-primary text-title-md p-0.5';
            check.textContent = 'check';
            swatchBox.appendChild(check);
          }

          const titleEl = document.createElement('span');
          titleEl.className = 'font-title text-title-md text-on-surface truncate w-full';
          titleEl.textContent = item.name;

          const codeEl = document.createElement('span');
          codeEl.className = 'font-mono text-mono-sm text-antique-gold-text tabular-nums';
          codeEl.textContent = item.code;

          cardBtn.appendChild(swatchBox);
          cardBtn.appendChild(titleEl);
          cardBtn.appendChild(codeEl);

          if (status.ok) {
            cardBtn.addEventListener('click', function () {
              applySelectedColor(item);
              closeModal();
            });
          }

          modalGrid.appendChild(cardBtn);
        });
      }

      function openModal() {
        if (!paletteModal) return;
        renderPaletteModal();
        paletteModal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
      }

      function closeModal() {
        if (!paletteModal) return;
        paletteModal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
      }

      if (openPaletteBtn) openPaletteBtn.addEventListener('click', openModal);
      if (closePaletteBtn) closePaletteBtn.addEventListener('click', closeModal);
      if (paletteModal) {
        paletteModal.addEventListener('click', function (e) {
          if (e.target === paletteModal) closeModal();
        });
      }
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && paletteModal && !paletteModal.classList.contains('hidden')) {
          closeModal();
        }
      });

      modalGroupBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          modalActiveGroup = btn.dataset.modalGroup || 'all';
          modalGroupBtns.forEach(function (b) {
            b.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
            b.classList.add('bg-surface', 'text-on-surface', 'border-outline-variant');
          });
          btn.classList.remove('bg-surface', 'text-on-surface', 'border-outline-variant');
          btn.classList.add('bg-primary', 'text-on-primary', 'border-primary');
          renderPaletteModal();
        });
      });

      if (modalSearch) {
        modalSearch.addEventListener('input', renderPaletteModal);
      }

      // Action button feedback
      const zaloBtn = document.getElementById('zalo-quote-btn');
      const actionFeedback = document.getElementById('action-feedback');
      if (zaloBtn && actionFeedback) {
        zaloBtn.addEventListener('click', function () {
          actionFeedback.classList.remove('hidden');
          actionFeedback.textContent = 'Đang mở kết nối Zalo OA Vân Sơn Atelier cho ' + product.name + ' với cấu hình: ' + currentVolume.label + ', màu ' + currentColor.short + ' (' + currentColor.code + ') — Hotline 1900 6889.';
        });
      }

      // Technical tabs
      const tabBtns = Array.from(document.querySelectorAll('.detail-tab-btn'));
      const tabPanels = Array.from(document.querySelectorAll('.detail-tab-panel'));
      tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const targetId = btn.dataset.tabTarget;
          tabBtns.forEach(function (b) {
            b.setAttribute('aria-selected', 'false');
            b.classList.remove('border-primary', 'text-on-surface');
            b.classList.add('border-transparent', 'text-on-surface-variant');
          });
          btn.setAttribute('aria-selected', 'true');
          btn.classList.remove('border-transparent', 'text-on-surface-variant');
          btn.classList.add('border-primary', 'text-on-surface');

          tabPanels.forEach(function (panel) {
            if (panel.id === targetId) panel.classList.remove('hidden');
            else panel.classList.add('hidden');
          });
        });
      });

      // Mobile menu & footer dealer form

    
    })();
