
const products = [
    { id: 1, name: "کارت گرافیک ایسوس ROG Strix",   category: "کارت گرافیک", price: 180000000, oldPrice: 195000000, rating: 4.8, img: "pc_shop_image/01-graphics-card.webp"},
    { id: 2, name: "کیبورد مکانیکی گیمینگ",           category: "کیبورد",       price: 20000000,  oldPrice: 24000000,  rating: 4.5, img: "pc_shop_image/02-mechanical-keyboard.webp" },
    { id: 3, name: "رم کورسیر Vengeance RGB",        category: "رم",           price: 60000000,                          rating: 4.7, img: "pc_shop_image/04-rgb-ram.webp" },
    { id: 4, name: "موس گیمینگ لاجیتک",              category: "موس",          price: 10000000,  oldPrice: 12500000,  rating: 4.6, img: "pc_shop_image/03-gaming-mouse.webp" },
    { id: 5, name: "هدست گیمینگ بی‌سیم",             category: "هدست",         price: 14000000,                          rating: 4.3, img: "pc_shop_image/05-gaming-headset.webp" },
    { id: 6, name: "حافظه‌ی SSD ۱ ترابایت NVMe",      category: "حافظه",        price: 25000000,  oldPrice: 28000000,  rating: 4.9, img: "pc_shop_image/06-nvme-ssd.webp" },
    { id: 7, name: "مانیتور گیمینگ ۲۷ اینچ ۱۴۴ هرتز", category: "مانیتور",      price: 95000000,                          rating: 4.4, img: "pc_shop_image/d85c03ac-e656-4e5c-8c24-de18b5a851f2.webp" },
    { id: 8, name: "کیس گیمینگ شیشه‌ای",             category: "کیس",          price: 18000000,  oldPrice: 21000000,  rating: 4.2, img: "pc_shop_image/07-gaming-pc-case.webp" }
];

/* ---------- وضعیت برنامه ---------- */
let category = "همه";   // دسته‌ی انتخاب‌شده
let query = "";          // متن جستجو
let sort = "default";    // نوع مرتب‌سازی
let cart = {};           // سبد خرید به شکل { شناسه‌ی محصول: تعداد }

/* ---------- ابزارهای کمکی ---------- */
const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toLocaleString("fa-IR");   // قیمت با رقم فارسی و جداکننده

/* ---------- ذخیره‌ی سبد خرید (با رفرش پاک نشه) ---------- */
function loadCart() {
    try { cart = JSON.parse(localStorage.getItem("pcshop-cart")) || {}; } catch (e) { cart = {}; }
}
function saveCart() {
    try { localStorage.setItem("pcshop-cart", JSON.stringify(cart)); } catch (e) {}
}

/* ---------- دسته‌بندی‌ها ---------- */
function renderCats() {
    const names = ["همه", ...new Set(products.map(p => p.category))];
    $("cats").innerHTML = names.map(n =>
        `<button class="chip ${n === category ? "active" : ""}" data-cat="${n}">${n}</button>`
    ).join("");
}

/* ---------- لیست محصولات (فیلتر + مرتب‌سازی) ---------- */
function visibleProducts() {
    let list = products.filter(p =>
        (category === "همه" || p.category === category) &&
        p.name.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "cheap") list.sort((a, b) => a.price - b.price);
    if (sort === "expensive") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
}

function renderProducts() {
    const list = visibleProducts();
    $("title").textContent = category === "همه" ? "همه‌ی محصولات" : category;
    $("count").textContent = fmt(list.length) + " کالا";
    $("empty").hidden = list.length > 0;

    $("grid").innerHTML = list.map(p => {
        const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
        return `
        <article class="card">
            <div class="thumb" data-label="${p.category}">
                ${off ? `<span class="off">${fmt(off)}٪</span>` : ""}
                <img src="${p.img}" alt="${p.name}" loading="lazy">
            </div>
            <div class="info">
                <h3>${p.name}</h3>
                <div class="rate">★ ${p.rating.toLocaleString("fa-IR")}</div>
                <div class="price">
                    ${p.oldPrice ? `<s>${fmt(p.oldPrice)}</s>` : ""}
                    <b>${fmt(p.price)} <small>تومان</small></b>
                </div>
                <button class="btn full add" data-id="${p.id}">افزودن به سبد</button>
            </div>
        </article>`;
    }).join("");

    /* اگه عکسی لود نشد، به‌جاش یه کادر ساده نشون بده */
    document.querySelectorAll(".thumb img").forEach(img => {
        img.addEventListener("error", () => img.parentElement.classList.add("noimg"));
    });
}

/* ---------- سبد خرید ---------- */
function cartCount() {
    return Object.values(cart).reduce((a, b) => a + b, 0);
}

function renderCart() {
    const ids = Object.keys(cart);
    $("cart-count").textContent = fmt(cartCount());

    if (!ids.length) {
        $("cart-items").innerHTML = `<p class="empty">سبد خرید خالیه.</p>`;
        $("total").textContent = "۰";
        return;
    }

    let total = 0;
    $("cart-items").innerHTML = ids.map(id => {
        const p = products.find(x => x.id == id);
        const qty = cart[id];
        total += p.price * qty;
        return `
        <div class="row">
            <div class="row-info">
                <h4>${p.name}</h4>
                <span>${fmt(p.price)} تومان</span>
            </div>
            <div class="qty">
                <button data-act="inc" data-id="${id}">+</button>
                <b>${fmt(qty)}</b>
                <button data-act="dec" data-id="${id}">−</button>
            </div>
        </div>`;
    }).join("");
    $("total").textContent = fmt(total) + " تومان";
}

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart(); renderCart();
    toast("به سبد خرید اضافه شد");
}

function changeQty(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];   // تعداد صفر شد = حذف از سبد
    saveCart(); renderCart();
}

function openCart(open) {
    $("drawer").classList.toggle("open", open);
    $("overlay").hidden = !open;
    $("drawer").setAttribute("aria-hidden", String(!open));
}

/* ---------- پیام کوتاه پایین صفحه ---------- */
let toastTimer;
function toast(text) {
    $("toast").textContent = text;
    $("toast").classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("show"), 1800);
}

/* ---------- رویدادها ---------- */
$("cats").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    category = btn.dataset.cat;
    renderCats(); renderProducts();
});

$("search").addEventListener("input", (e) => { query = e.target.value.trim(); renderProducts(); });
$("sort").addEventListener("change", (e) => { sort = e.target.value; renderProducts(); });

$("grid").addEventListener("click", (e) => {
    const btn = e.target.closest(".add");
    if (btn) addToCart(btn.dataset.id);
});

$("cart-items").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    changeQty(btn.dataset.id, btn.dataset.act === "inc" ? 1 : -1);
});

$("cart-btn").addEventListener("click", () => openCart(true));
$("close-cart").addEventListener("click", () => openCart(false));
$("overlay").addEventListener("click", () => openCart(false));
$("checkout").addEventListener("click", () => {
    toast(cartCount() ? "این یک نمونه‌ی نمایشی است" : "سبد خرید خالیه");
});

/* ---------- شروع ---------- */
loadCart();
renderCats();
renderProducts();
renderCart();