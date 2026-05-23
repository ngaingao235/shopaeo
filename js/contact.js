// ========================================
// contact.js - Xử lý form liên hệ
// Thư viện: SweetAlert2 (validate + thông báo đẹp)
// ========================================

// --- Cấu hình các trường cần validate ---
const fields = [
    {
        id: 'name',
        label: 'Họ và tên',
        validate: (v) => v.length >= 2,
        message: 'Họ và tên phải có ít nhất 2 ký tự.',
    },
    {
        id: 'phone',
        label: 'Số điện thoại',
        validate: (v) => /^(0[3|5|7|8|9])[0-9]{8}$/.test(v),
        message: 'Số điện thoại không hợp lệ (VD: 0912345678).',
    },
    {
        id: 'email',
        label: 'Email',
        validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message: 'Email không hợp lệ.',
    },
    {
        id: 'message',
        label: 'Lời nhắn',
        validate: (v) => v.length >= 10,
        message: 'Lời nhắn phải có ít nhất 10 ký tự.',
    },
];

// --- Xoá trạng thái lỗi khi người dùng gõ lại ---
fields.forEach(({ id }) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
        el.classList.remove('input-error');
        const errEl = document.getElementById(`error-${id}`);
        if (errEl) errEl.remove();
    });
});

// --- Hàm hiện lỗi inline dưới input ---
function showFieldError(id, message) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('input-error');
    // Tránh duplicate
    const existing = document.getElementById(`error-${id}`);
    if (existing) existing.remove();

    const err = document.createElement('span');
    err.id = `error-${id}`;
    err.className = 'field-error-msg';
    err.textContent = message;
    el.parentNode.appendChild(err);
    el.focus();
}

// --- Hàm reset form ---
function resetForm() {
    fields.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) {
            el.value = '';
            el.classList.remove('input-error');
        }
        const errEl = document.getElementById(`error-${id}`);
        if (errEl) errEl.remove();
    });
    const subject = document.getElementById('subject');
    if (subject) subject.value = '';
}

// --- Hàm gửi form chính ---
function sendMessage() {
    let firstError = null;

    // Validate từng trường
    for (const field of fields) {
        const el = document.getElementById(field.id);
        if (!el) continue;
        const value = el.value.trim();

        if (!field.validate(value)) {
            showFieldError(field.id, field.message);
            if (!firstError) firstError = field.id;
        }
    }

    // Nếu có lỗi → dừng lại, focus trường đầu tiên lỗi
    if (firstError) {
        Swal.fire({
            icon: 'warning',
            title: 'Thông tin chưa hợp lệ',
            text: 'Vui lòng kiểm tra lại các trường được đánh dấu bên dưới.',
            confirmButtonColor: '#f5c518',
            confirmButtonText: 'Kiểm tra lại',
        });
        return;
    }

    // --- Giả lập gửi (loading) ---
    Swal.fire({
        title: 'Đang gửi...',
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
    });

    // Giả lập delay gửi API (thay bằng fetch() thật nếu có backend)
    setTimeout(() => {
        Swal.fire({
            icon: 'success',
            title: 'Gửi thành công!',
            text: 'Chúng tôi sẽ phản hồi bạn trong thời gian sớm nhất.',
            confirmButtonColor: '#f5c518',
            confirmButtonText: 'OK',
            timer: 3000,
            timerProgressBar: true,
        });
        resetForm();
    }, 1200);
}