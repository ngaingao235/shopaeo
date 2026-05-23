// ================================================
// products.js — Lọc, sắp xếp, giỏ hàng trang sản phẩm
// Thư viện: SweetAlert2
// ================================================

let activeCat   = 'all';
let activePrice = 'all';
let activeSize  = 'all';

// ===== LỌC =====
function filterProducts() {
    const keyword = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const items   = document.querySelectorAll('.sp-item');
    let shown = 0;

    items.forEach(item => {
        const cat      = item.dataset.cat;
        const price    = parseInt(item.dataset.price);
        const name     = item.dataset.name.toLowerCase();
        const sizes    = [...item.querySelectorAll('.sp-sizes span')].map(s => s.textContent);

        // Danh mục
        const catOk = activeCat === 'all' || cat === activeCat;

        // Giá
        let priceOk = true;
        if (activePrice !== 'all') {
            const [min, max] = activePrice.split('-').map(Number);
            priceOk = price >= min && price <= max;
        }

        // Size
        const sizeOk = activeSize === 'all' || sizes.includes(activeSize);

        // Tìm kiếm
        const searchOk = !keyword || name.includes(keyword);

        const visible = catOk && priceOk && sizeOk && searchOk;
        item.classList.toggle('hidden', !visible);
        if (visible) shown++;
    });

    // Cập nhật đếm
    document.getElementById('productCount').textContent = `Hiển thị ${shown} sản phẩm`;

    // Trống
    const noResults = document.getElementById('noResults');
    noResults.style.display = shown === 0 ? 'block' : 'none';
}

// ===== SỰ KIỆN LỌC DANH MỤC =====
document.querySelectorAll('[data-cat]').forEach(el => {
    el.addEventListener('click', function () {
        activeCat = this.dataset.cat;
        document.querySelectorAll('[data-cat]').forEach(e => e.classList.remove('active'));
        this.classList.add('active');
        filterProducts();
    });
});

// ===== SỰ KIỆN LỌC GIÁ =====
document.querySelectorAll('[data-price]').forEach(el => {
    el.addEventListener('click', function () {
        activePrice = this.dataset.price;
        document.querySelectorAll('[data-price]').forEach(e => e.classList.remove('active'));
        this.classList.add('active');
        filterProducts();
    });
});

// ===== SỰ KIỆN LỌC SIZE =====
document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        activeSize = this.dataset.size;
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterProducts();
    });
});

// ===== RESET BỘ LỌC =====
function resetFilter() {
    activeCat   = 'all';
    activePrice = 'all';
    activeSize  = 'all';

    document.querySelectorAll('[data-cat]').forEach(e => e.classList.toggle('active', e.dataset.cat === 'all'));
    document.querySelectorAll('[data-price]').forEach(e => e.classList.toggle('active', e.dataset.price === 'all'));
    document.querySelectorAll('.size-btn').forEach(b => b.classList.toggle('active', b.dataset.size === 'all'));
    if (document.getElementById('searchInput')) document.getElementById('searchInput').value = '';
    filterProducts();
}

// ===== SẮP XẾP =====
function sortProducts() {
    const val  = document.getElementById('sortSelect').value;
    const grid = document.getElementById('spGrid');
    const items = [...grid.querySelectorAll('.sp-item')];

    items.sort((a, b) => {
        if (val === 'price-asc')  return parseInt(a.dataset.price) - parseInt(b.dataset.price);
        if (val === 'price-desc') return parseInt(b.dataset.price) - parseInt(a.dataset.price);
        if (val === 'name-az')    return a.dataset.name.localeCompare(b.dataset.name, 'vi');
        if (val === 'discount')   return parseInt(b.dataset.discount) - parseInt(a.dataset.discount);
        return 0;
    });

    items.forEach(item => grid.appendChild(item));
}

// ===== CHẾ ĐỘ XEM =====
function setView(cols) {
    const grid = document.getElementById('spGrid');
    grid.className = `sp-grid col-${cols}`;
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// ===== SIDEBAR MOBILE =====
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

// ===== THÊM VÀO GIỎ HÀNG =====
function addToCartSP(name, price) {
    const Toast = Swal.mixin({
        toast: true, position: 'top-end',
        showConfirmButton: false, timer: 2500, timerProgressBar: true,
    });
    Toast.fire({
        icon: 'success',
        title: `Đã thêm <strong>${name}</strong> vào giỏ!`,
        html: `<span style="font-size:12px;color:#555">Giá: <b style="color:#d0021b">${price}</b></span>
               <br><a href="cart.html" style="font-size:12px;color:#0d9488;font-weight:600">Xem giỏ hàng →</a>`,
    });

    // Hiệu ứng nút
    const btns = document.querySelectorAll('.sp-add-cart');
    btns.forEach(btn => {
        if (btn.closest('.sp-item')?.dataset.name === name) {
            btn.classList.add('added');
            btn.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                btn.classList.remove('added');
                btn.innerHTML = '<i class="fas fa-shopping-cart"></i>';
            }, 2000);
        }
    });
}

// ===== YÊU THÍCH =====
document.querySelectorAll('.sp-wish').forEach(btn => {
    btn.addEventListener('click', function () {
        this.classList.toggle('liked');
        const icon = this.querySelector('i');
        if (this.classList.contains('liked')) {
            icon.className = 'fas fa-heart';
            icon.style.color = '#e53935';
        } else {
            icon.className = 'far fa-heart';
            icon.style.color = '';
        }
    });
});

// ===== XEM NHANH (QUICK VIEW) =====
function quickView(btn) {
    const item  = btn.closest('.sp-item');
    const name  = item.dataset.name;
    const price = item.querySelector('.sp-price').textContent;
    const img   = item.querySelector('img').src;
    const sizes = [...item.querySelectorAll('.sp-sizes span')].map(s => s.textContent).join(' / ');
    const disc  = item.dataset.discount > 0 ? `<span style="background:#e53935;color:#fff;font-size:11px;padding:2px 8px;border-radius:4px;margin-left:8px">-${item.dataset.discount}%</span>` : '';

    Swal.fire({
        html: `
        <div style="display:flex;gap:20px;text-align:left;align-items:flex-start">
            <img src="${img}" style="width:160px;height:200px;object-fit:cover;border-radius:8px;flex-shrink:0">
            <div style="flex:1">
                <h3 style="font-size:15px;font-weight:700;color:#111;margin:0 0 10px">${name}${disc}</h3>
                <p style="font-size:22px;font-weight:800;color:#d0021b;margin:0 0 10px">${price}</p>
                <p style="font-size:12px;color:#888;margin:0 0 14px">Size: <strong>${sizes}</strong></p>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">
                    ${sizes.split(' / ').map(s => `<span style="padding:4px 12px;border:1px solid #ddd;border-radius:4px;font-size:12px;cursor:pointer">${s}</span>`).join('')}
                </div>
                <button onclick="addToCartSP('${name}','${price}');Swal.close()"
                    style="width:100%;padding:10px;background:#111;color:#fff;border:none;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer">
                    <i class="fas fa-shopping-cart"></i> Thêm vào giỏ hàng
                </button>
            </div>
        </div>`,
        showConfirmButton: false,
        showCloseButton: true,
        width: 480,
        padding: '20px',
    });
}