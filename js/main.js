// ========================================
// main-cart.js - Nút thêm vào giỏ hàng ở trang chủ
// Thư viện: SweetAlert2
// ========================================

function addToCart(name, price) {
    // Hiện toast nhỏ góc trên phải
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    Toast.fire({
        icon: 'success',
        title: `Đã thêm <strong>${name}</strong> vào giỏ hàng!`,
        html: `<span style="font-size:13px;color:#555;">Giá: <b style="color:#d0021b">${price}</b></span>
               <br><a href="cart.html" style="font-size:12px;color:#111;font-weight:600;text-decoration:underline;">Xem giỏ hàng →</a>`,
    });

    // Đổi icon nút thành dấu check tạm thời
    const btns = document.querySelectorAll('.btn-add-cart');
    btns.forEach(btn => {
        if (btn.getAttribute('onclick').includes(name)) {
            btn.classList.add('added');
            btn.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                btn.classList.remove('added');
                btn.innerHTML = '<i class="fas fa-shopping-cart"></i>';
            }, 2000);
        }
    });
}