// Page behaviour for the static demo.
(function () {

      const warrantyForm = document.getElementById('warranty-form');
      const warrantyFeedback = document.getElementById('warranty-feedback');
      if (warrantyForm && warrantyFeedback) {
        warrantyForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const code = (document.getElementById('warranty-code') || {}).value || '';
          warrantyFeedback.classList.remove('hidden');
          warrantyFeedback.textContent = 'Phiếu bảo hành điện tử ' + (code ? code.trim() + ' ' : '') + 'đã được ghi nhận. Hệ thống sẽ gửi xác nhận qua Zalo trong ít phút.';
          warrantyForm.reset();
        });
      }

    
    })();
