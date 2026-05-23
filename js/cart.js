// ========================================
// cart.js - Xử lý giỏ hàng
// Thư viện: SweetAlert2
// ========================================

// Dữ liệu giỏ hàng mẫu (thay bằng localStorage/API thật nếu có)
let cartItems = [
    {
        id: 1,
        name: 'Áo khoác nam có mũ',
        variant: 'Màu: Đen | Size: L',
        image: 'images/898.jpg',
        price: 500000,
        qty: 1,
    },
    {
        id: 2,
        name: 'Áo khoác nữ có mũ',
        variant: 'Màu: Trắng | Size: M',
        image: 'images/709.webp',
        price: 890000,
        qty: 2,
    },
    {
        id: 3,
        name: 'Áo khoác nữ không mũ',
        variant: 'Màu: Be | Size: S',
        image: 'images/578.webp',
        price: 699000,
        qty: 1,
    },
];

// Mã giảm giá hợp lệ
const COUPONS = {
    'SALE10': 0.10,
    'SALE20': 0.20,
    'FREESHIP': 0,
};

let discountRate = 0;

// ===== FORMAT TIỀN =====
function formatPrice(n) {
    return n.toLocaleString('vi-VN') + 'đ';
}

// ===== RENDER GIỎ HÀNG =====
function renderCart() {
    const tbody     = document.getElementById('cartBody');
    const wrapper   = document.getElementById('cartWrapper');
    const emptyBox  = document.getElementById('cartEmpty');

    if (cartItems.length === 0) {
        wrapper.style.display  = 'none';
        emptyBox.style.display = 'block';
        return;
    }

    wrapper.style.display  = 'grid';
    emptyBox.style.display = 'none';

    tbody.innerHTML = cartItems.map(item => `
        <tr id="row-${item.id}">
            <td>
                <div class="product-cell">
                    <img src="${item.image}" alt="${item.name}"
                         onerror="this.src='https://via.placeholder.com/72x72?text=?'">
                    <div class="product-cell-info">
                        <div class="product-title">${item.name}</div>
                        <div class="product-variant">${item.variant}</div>
                    </div>
                </div>
            </td>
            <td><div class="price-val">${formatPrice(item.price)}</div></td>
            <td>
                <div class="qty-control">
                    <button onclick="changeQty(${item.id}, -1)">−</button>
                    <input type="number" value="${item.qty}" min="1" max="99"
                           onchange="setQty(${item.id}, this.value)">
                    <button onclick="changeQty(${item.id}, +1)">+</button>
                </div>
            </td>
            <td><div class="total-val">${formatPrice(item.price * item.qty)}</div></td>
            <td>
                <button class="btn-remove" onclick="removeItem(${item.id})" title="Xoá">
                    <i class="fas fa-times"></i>
                </button>
            </td>
        </tr>
    `).join('');

    updateSummary();
}

// ===== THAY ĐỔI SỐ LƯỢNG =====
function changeQty(id, delta) {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    renderCart();
}

function setQty(id, val) {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;
    const n = parseInt(val);
    item.qty = isNaN(n) || n < 1 ? 1 : n;
    renderCart();
}

// ===== XOÁ SẢN PHẨM =====
function removeItem(id) {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;
    Swal.fire({
        icon: 'question',
        title: 'Xoá sản phẩm?',
        text: `Bạn có chắc muốn xoá "${item.name}" khỏi giỏ hàng?`,
        showCancelButton: true,
        confirmButtonText: 'Xoá',
        cancelButtonText: 'Huỷ',
        confirmButtonColor: '#e53935',
        cancelButtonColor: '#888',
    }).then(result => {
        if (result.isConfirmed) {
            cartItems = cartItems.filter(i => i.id !== id);
            renderCart();
        }
    });
}

// ===== XOÁ TẤT CẢ =====
function clearCart() {
    if (cartItems.length === 0) return;
    Swal.fire({
        icon: 'warning',
        title: 'Xoá tất cả?',
        text: 'Toàn bộ sản phẩm trong giỏ hàng sẽ bị xoá.',
        showCancelButton: true,
        confirmButtonText: 'Xoá tất cả',
        cancelButtonText: 'Huỷ',
        confirmButtonColor: '#e53935',
        cancelButtonColor: '#888',
    }).then(result => {
        if (result.isConfirmed) {
            cartItems = [];
            discountRate = 0;
            renderCart();
        }
    });
}

// ===== MÃ GIẢM GIÁ =====
function applyCoupon() {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    if (!code) {
        Swal.fire({ icon: 'warning', title: 'Chưa nhập mã', text: 'Vui lòng nhập mã giảm giá.',
            confirmButtonColor: '#111' });
        return;
    }

    if (COUPONS[code] !== undefined) {
        discountRate = COUPONS[code];
        Swal.fire({
            icon: 'success',
            title: 'Áp dụng thành công!',
            text: discountRate > 0
                ? `Mã "${code}" giảm ${discountRate * 100}% tổng đơn hàng.`
                : `Mã "${code}" miễn phí vận chuyển.`,
            confirmButtonColor: '#111',
            timer: 2000,
            timerProgressBar: true,
        });
        updateSummary();
    } else {
        discountRate = 0;
        Swal.fire({ icon: 'error', title: 'Mã không hợp lệ',
            text: 'Mã giảm giá không tồn tại hoặc đã hết hạn.', confirmButtonColor: '#111' });
    }
}

// ===== CẬP NHẬT TỔNG ====-
function updateSummary() {
    const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = Math.round(subtotal * discountRate);
    const grand    = subtotal - discount;

    document.getElementById('subtotal').textContent  = formatPrice(subtotal);
    document.getElementById('grandTotal').textContent = formatPrice(grand);

    const discountRow = document.getElementById('discountRow');
    const discountAmt = document.getElementById('discountAmt');
    if (discount > 0) {
        discountRow.style.display = 'flex';
        discountAmt.textContent   = '-' + formatPrice(discount);
    } else {
        discountRow.style.display = 'none';
    }
}

// ===== ĐẶT HÀNG =====
function checkout() {
    if (cartItems.length === 0) return;
    const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = Math.round(subtotal * discountRate);
    const grand    = subtotal - discount;

    Swal.fire({
        icon: 'success',
        title: 'Đặt hàng thành công! 🎉',
        html: `Tổng thanh toán: <strong style="color:#d0021b">${formatPrice(grand)}</strong><br>
               Chúng tôi sẽ liên hệ xác nhận đơn hàng sớm nhất.`,
        confirmButtonColor: '#111',
        confirmButtonText: 'Về trang chủ',
    }).then(() => {
        window.location.href = 'index.html';
    });
}

// ===== KHỞI ĐỘNG =====
renderCart();