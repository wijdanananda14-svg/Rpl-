document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            const startTime = form.querySelector('[name="start_time"]');
            const endTime = form.querySelector('[name="end_time"]');
            if (startTime?.value && endTime?.value && startTime.value >= endTime.value) {
                event.preventDefault();
                window.alert('Jam selesai harus lebih besar dari jam mulai.');
                return;
            }

            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Memproses...';
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.status-form select[name="method"]').forEach((select) => {
        const box = select.closest('form')?.querySelector('.qris-box');
        if (!box) {
            return;
        }
        const confirmation = box.querySelector('[name="qris_confirmed"]');
        const submitButton = select.closest('form')?.querySelector('button[type="submit"]');
        const toggle = () => {
            box.hidden = select.value !== 'QRIS';
            if (confirmation) {
                confirmation.required = select.value === 'QRIS';
                if (select.value !== 'QRIS') {
                    confirmation.checked = false;
                }
            }
            if (submitButton) {
                submitButton.textContent = select.value === 'QRIS' ? 'Konfirmasi QRIS' : 'Bayar';
            }
        };
        select.addEventListener('change', toggle);
        toggle();
    });
});