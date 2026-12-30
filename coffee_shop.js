
const menu = {
    "قهوه گرم": [
        { name: "اسپرسو",       desc: "دو شات قهوه‌ی غلیظ و خالص",            price: 85000,  img: "coffee_shop_image/espresso.webp" },
        { name: "لاته",          desc: "اسپرسو با شیر بخار‌داده و فوم نرم",      price: 130000, img: "coffee_shop_image/latte.webp" },
        { name: "کاپوچینو",      desc: "یک‌سوم قهوه، یک‌سوم شیر، یک‌سوم فوم",    price: 125000, img: "coffee_shop_image/cappuccino.webp" },
        { name: "موکا",          desc: "اسپرسو، شکلات و شیر",                  price: 145000, img: "coffee_shop_image/moka.webp" },  
    ],
    "قهوه سرد": [
        { name: "آیس لاته",      desc: "لاته‌ی خنک با یخ",                      price: 140000, img: "coffee_shop_image/icelate.webp" },
        { name: "کلد برو",       desc: "قهوه‌ی دم‌شده‌ی سرد، ۱۲ ساعت",         price: 150000, img: "coffee_shop_image/coldbro.webp" },
        { name: "آیس موکا",      desc: "موکای سرد با خامه",                     price: 155000, img: "coffee_shop_image/icemooka.webp" },
    ],
    "شیرینی": [
        { name: "کروسان کره‌ای",  desc: "تازه و ترد، پخت همان روز",              price: 95000,  img: "coffee_shop_image/Butter Croissant.webp" },
        { name: "چیزکیک",        desc: "چیزکیک نیویورکی با سس توت‌فرنگی",       price: 160000, img: "coffee_shop_image/chizcack.webp" },
        { name: "براونی",         desc: "براونی شکلاتی با گردو",                  price: 110000, img: "coffee_shop_image/berani.webp" },
    ],
    "نوشیدنی‌های دیگر": [
        { name: "چای ماسالا",     desc: "چای ادویه‌دار با شیر",                  price: 95000,  img: "coffee_shop_image/Masala Chai.webp" },
        { name: "هات چاکلت",      desc: "شکلات داغ غلیظ",                       price: 120000, img: "coffee_shop_image/v4gjW0t2fKbGXxxnkUSbOWQSfM5JeDyU_7zrMqmlxz0OT_vtxdL6cvKfH5l12IbpRjSzoD8Kv6smG8Cz-fIcZchgEXo-8Nigp4t4MyUjIxfX-pJ1d4mwKfw9VI6K6Wyrmdr5knTarcBCasVTLg_Rq71gUV7bwaovz4pt8mh7b38.webp" },
    ]
};

let active = Object.keys(menu)[0];   // دسته‌ی فعال

/* هر کادر عکس رو زیر نظر می‌گیره:
   عکس لود شد  -> کلاس loaded (عکس با محو شدن نمایان می‌شه)
   عکس لود نشد -> کلاس noimg (به‌جاش کادر ساده نشون داده می‌شه) */
function watchImages(boxes) {
    boxes.forEach(box => {
        const img = box.querySelector("img");
        if (!img) return;
        const ok = () => box.classList.add("loaded");
        const fail = () => box.classList.add("noimg");
        if (img.complete) { img.naturalWidth ? ok() : fail(); }
        else { img.addEventListener("load", ok); img.addEventListener("error", fail); }
    });
}

const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toLocaleString("fa-IR");

/* دکمه‌های دسته‌بندی */
function renderTabs() {
    $("tabs").innerHTML = Object.keys(menu).map(name =>
        `<button class="tab ${name === active ? "active" : ""}" data-tab="${name}">${name}</button>`
    ).join("");
}

/* کارت‌های آیتم‌های دسته‌ی فعال */
function renderItems() {
    $("items").innerHTML = menu[active].map(it => `
        <article class="item">
            <div class="thumb" data-label="${it.name}">
                ${it.img ? `<img src="${it.img}" alt="${it.name}" loading="lazy">` : ""}
            </div>
            <div class="item-body">
                <h3>${it.name}</h3>
                <p>${it.desc}</p>
                <b>${fmt(it.price)} <small>تومان</small></b>
            </div>
        </article>
    `).join("");

    watchImages(document.querySelectorAll(".thumb"));
    document.querySelectorAll(".thumb:not(:has(img))").forEach(t => t.classList.add("noimg"));
}

$("tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tab]");
    if (!btn) return;
    active = btn.dataset.tab;
    renderTabs();
    renderItems();
});

watchImages(document.querySelectorAll(".hero-img"));
renderTabs();
renderItems();  
