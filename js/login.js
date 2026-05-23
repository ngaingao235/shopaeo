// ========================================
// login.js - Xử lý đăng nhập & đăng ký
// Thư viện: SweetAlert2
// ========================================

// Tài khoản demo (thay bằng fetch API thật nếu có backend)
const DEMO_ACCOUNT = {
    email: 'demo@shop.com',
    password: '123456',
};

// ===== CHUYỂN TAB =====
function switchTab(tab) {
    const formLogin    = document.getElementById('formLogin');
    const formRegister = document.getElementById('formRegister');
    const tabLogin     = document.getElementById('tabLogin');
    const tabRegister  = document.getElementById('tabRegister');

    if (tab === 'login') {
        formLogin.classList.add('active');
        formRegister.classList.remove('active');
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
    } else {
        formRegister.classList.add('active');
        formLogin.classList.remove('active');
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
    }
    clearAllErrors();
}

// ===== HIỆN / ẨN MẬT KHẨU =====
function togglePassword(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon  = document.getElementById(iconId);
    if (!input || !icon) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}

// ===== ĐỘ MẠNH MẬT KHẨU =====
function checkStrength(value) {
    const bar   = document.getElementById('pwBar');
    const label = document.getElementById('pwLabel');
    if (!bar || !label) return;

    let strength = 0;
    if (value.length >= 6)               strength++;
    if (value.length >= 10)              strength++;
    if (/[A-Z]/.test(value))             strength++;
    if (/[0-9]/.test(value))             strength++;
    if (/[^A-Za-z0-9]/.test(value))      strength++;

    const levels = [
        { pct: '0%',   color: 'transparent', text: '' },
        { pct: '25%',  color: '#e53935',     text: 'Rất yếu' },
        { pct: '50%',  color: '#fb8c00',     text: 'Yếu' },
        { pct: '70%',  color: '#fdd835',     text: 'Trung bình' },
        { pct: '85%',  color: '#43a047',     text: 'Mạnh' },
        { pct: '100%', color: '#1b5e20',     text: 'Rất mạnh' },
    ];

    const lvl = levels[Math.min(strength, 5)];
    bar.style.width      = lvl.pct;
    bar.style.background = lvl.color;
    label.textContent    = lvl.text;
    label.style.color    = lvl.color;
}

// ===== LỖI INLINE =====
function showError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.closest('.input-icon').classList.add('has-error');
    document.getElementById('err-' + id)?.remove();
    const span = document.createElement('span');
    span.id        = 'err-' + id;
    span.className = 'field-error-msg';
    span.textContent = msg;
    el.closest('.form-group').appendChild(span);
}

function clearError(id) {
    document.getElementById(id)?.closest('.input-icon')?.classList.remove('has-error');
    document.getElementById('err-' + id)?.remove();
}

function clearAllErrors() {
    document.querySelectorAll('.field-error-msg').forEach(e => e.remove());
    document.querySelectorAll('.has-error').forEach(e => e.classList.remove('has-error'));
}

// Xoá lỗi khi gõ lại
['loginEmail','loginPassword','regName','regPhone','regEmail','regPassword','regConfirm']
    .forEach(id => {
        document.getElementById(id)?.addEventListener('input', () => clearError(id));
    });

// ===== ĐĂNG NHẬP =====
function handleLogin() {
    clearAllErrors();
    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    let valid = true;

    if (!email) {
        showError('loginEmail', 'Vui lòng nhập email.'); valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('loginEmail', 'Email không hợp lệ.'); valid = false;
    }
    if (!password) {
        showError('loginPassword', 'Vui lòng nhập mật khẩu.'); valid = false;
    }
    if (!valid) return;

    Swal.fire({ title: 'Đang xử lý...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    setTimeout(() => {
        if (email === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password) {
            Swal.fire({
                icon: 'success',
                title: 'Đăng nhập thành công!',
                text: 'Chào mừng bạn quay trở lại 👋',
                confirmButtonColor: '#f5c518',
                confirmButtonText: 'Vào trang chủ',
                timer: 2500,
                timerProgressBar: true,
            }).then(() => { window.location.href = 'index.html'; });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Đăng nhập thất bại',
                text: 'Email hoặc mật khẩu không đúng. Vui lòng thử lại.',
                confirmButtonColor: '#f5c518',
                confirmButtonText: 'Thử lại',
            });
        }
    }, 1000);
}

// ===== ĐĂNG KÝ =====
function handleRegister() {
    clearAllErrors();
    const name     = document.getElementById('regName').value.trim();
    const phone    = document.getElementById('regPhone').value.trim();
    const email    = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm  = document.getElementById('regConfirm').value;
    const agreed   = document.getElementById('agreeTerms').checked;
    let valid = true;

    if (name.length < 2)
        { showError('regName', 'Họ tên phải có ít nhất 2 ký tự.'); valid = false; }
    if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(phone))
        { showError('regPhone', 'Số điện thoại không hợp lệ (VD: 0912345678).'); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        { showError('regEmail', 'Email không hợp lệ.'); valid = false; }
    if (password.length < 6)
        { showError('regPassword', 'Mật khẩu phải có ít nhất 6 ký tự.'); valid = false; }
    if (confirm !== password)
        { showError('regConfirm', 'Mật khẩu xác nhận không khớp.'); valid = false; }

    if (!agreed) {
        Swal.fire({ icon: 'warning', title: 'Chưa đồng ý điều khoản',
            text: 'Vui lòng đồng ý với điều khoản sử dụng để tiếp tục.',
            confirmButtonColor: '#f5c518' });
        return;
    }
    if (!valid) return;

    Swal.fire({ title: 'Đang tạo tài khoản...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    setTimeout(() => {
        Swal.fire({
            icon: 'success',
            title: 'Đăng ký thành công!',
            html: `Tài khoản <strong>${email}</strong> đã được tạo.<br>Vui lòng đăng nhập để tiếp tục.`,
            confirmButtonColor: '#f5c518',
            confirmButtonText: 'Đăng nhập ngay',
        }).then(() => {
            switchTab('login');
            document.getElementById('loginEmail').value = email;
        });
    }, 1200);
}

// ===== QUÊN MẬT KHẨU =====
function forgotPassword() {
    Swal.fire({
        title: 'Quên mật khẩu?',
        html: `<input type="email" id="forgotEmail" class="swal2-input" placeholder="Nhập email của bạn...">`,
        confirmButtonText: 'Gửi email khôi phục',
        confirmButtonColor: '#f5c518',
        showCancelButton: true,
        cancelButtonText: 'Huỷ',
        preConfirm: () => {
            const val = document.getElementById('forgotEmail').value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                Swal.showValidationMessage('Vui lòng nhập email hợp lệ');
                return false;
            }
            return val;
        },
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                icon: 'success', title: 'Đã gửi!',
                text: `Email khôi phục đã được gửi tới ${result.value}.`,
                confirmButtonColor: '#f5c518',
                timer: 3000, timerProgressBar: true,
            });
        }
    });
}

// ===== ĐĂNG NHẬP MẠNG XÃ HỘI =====
function socialLogin(provider) {
    Swal.fire({
        icon: 'info', title: `Đăng nhập với ${provider}`,
        text: `Tính năng đăng nhập qua ${provider} đang được phát triển.`,
        confirmButtonColor: '#f5c518',
    });
}