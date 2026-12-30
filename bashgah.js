const schedule = {
    "شنبه": [
        { time: "07:00", name: "کراس‌فیت صبحگاهی", coach: "مانی صادقی",  level: "متوسط",  spots: 4 },
        { time: "18:00", name: "قدرتی ۱",          coach: "کیان رحیمی", level: "مبتدی",  spots: 7 },
        { time: "19:30", name: "یوگا",             coach: "سارا نیک‌پور", level: "مبتدی",  spots: 0 }
    ],
    "یکشنبه": [
        { time: "08:00", name: "HIIT ۳۰ دقیقه‌ای",  coach: "مانی صادقی",  level: "پیشرفته", spots: 5 },
        { time: "19:00", name: "بدنسازی با وزنه",   coach: "کیان رحیمی", level: "متوسط",   spots: 6 }
    ],
    "دوشنبه": [
        { time: "07:00", name: "کراس‌فیت صبحگاهی", coach: "مانی صادقی",  level: "متوسط",  spots: 2 },
        { time: "18:00", name: "قدرتی ۱",          coach: "کیان رحیمی", level: "مبتدی",  spots: 9 },
        { time: "19:30", name: "یوگا",             coach: "سارا نیک‌پور", level: "مبتدی",  spots: 3 }
    ],
    "سه‌شنبه": [
        { time: "08:00", name: "HIIT ۳۰ دقیقه‌ای",  coach: "مانی صادقی",  level: "پیشرفته", spots: 0 },
        { time: "18:30", name: "پیلاتس",            coach: "سارا نیک‌پور", level: "مبتدی",   spots: 8 }
    ],
    "چهارشنبه": [
        { time: "07:00", name: "کراس‌فیت صبحگاهی", coach: "مانی صادقی",  level: "متوسط", spots: 6 },
        { time: "19:00", name: "قدرتی ۲",          coach: "کیان رحیمی", level: "پیشرفته", spots: 4 }
    ],
    "پنجشنبه": [
        { time: "09:00", name: "کلاس خانوادگی",    coach: "سارا نیک‌پور", level: "مبتدی", spots: 10 },
        { time: "11:00", name: "کراس‌فیت آخر هفته", coach: "مانی صادقی",  level: "متوسط", spots: 5 }
    ],
    "جمعه": [
        { time: "10:00", name: "یوگای آرامش",      coach: "سارا نیک‌پور", level: "مبتدی", spots: 12 }
    ]
};

let activeDay = Object.keys(schedule)[0];

const $ = (id) => document.getElementById(id);
const fa = (s) => String(s).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);   // رقم لاتین -> فارسی

function renderDays() {
    $("days").innerHTML = Object.keys(schedule).map(d =>
        `<button class="day ${d === activeDay ? "active" : ""}" data-day="${d}">${d}</button>`
    ).join("");
}

function renderClasses() {
    $("classes").innerHTML = schedule[activeDay].map(c => `
        <div class="class">
            <div class="time">${fa(c.time)}</div>
            <div class="what">
                <h3>${c.name}</h3>
                <p>${c.coach}</p>
            </div>
            <span class="level l-${c.level}">${c.level}</span>
            <span class="spots ${c.spots === 0 ? "full" : ""}">
                ${c.spots === 0 ? "تکمیل" : fa(c.spots) + " جای خالی"}
            </span>
        </div>
    `).join("");
}

$("days").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-day]");
    if (!btn) return;
    activeDay = btn.dataset.day;
    renderDays();
    renderClasses();
});

document.querySelectorAll(".pick").forEach(btn => {
    btn.addEventListener("click", () => {
        $("plan").value = btn.dataset.plan;
        $("join").scrollIntoView({ behavior: "smooth" });
    });
});

function toLatin(s) {
    return s.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
            .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
}

function setError(id, msg) {
    $("err-" + id).textContent = msg;
    $(id).classList.toggle("bad", Boolean(msg));
    return !msg;
}

$("form").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = $("name").value.trim();
    const phone = toLatin($("phone").value.trim());

    const nameOk = setError("name", name.length < 3 ? "نام رو کامل بنویس." : "");
    const phoneOk = setError("phone", /^09\d{9}$/.test(phone) ? "" : "شماره‌ی موبایل باید ۱۱ رقم و با ۰۹ شروع بشه.");

    if (!nameOk || !phoneOk) return;

    $("ok").hidden = false;
    $("ok").textContent = `${name} عزیز، درخواستت ثبت شد. (این یک نمونه‌ی نمایشی است.)`;
    $("form").reset();
});

["name", "phone"].forEach(id => $(id).addEventListener("input", () => setError(id, "")));

renderDays();
renderClasses();