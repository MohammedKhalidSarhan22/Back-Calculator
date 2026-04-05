// تاريخ بداية أول امتحان
const mainExamDate = new Date("2026-06-06");

// المواد
const subjects = [
    { name: "الفيزياء", date: "2026-06-06" },
    { name: "اللغة الانجليزية", date: "2026-06-09" },
    { name: "الرياضيات", date: "2026-06-13" },
    { name: "علم الاحياء", date: "2026-06-16" },
    { name: "الفرنسية / الروسية", date: "2026-06-18" },
    { name: "التربية الدينية", date: "2026-06-21" },
    { name: "اللغة العربية", date: "2026-06-25" },
    { name: "الكيمياء", date: "2026-06-28" }
];

const container = document.getElementById("subjects");

// إنشاء الكروت
subjects.forEach((subj, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <h3>${subj.name}</h3>
        <div class="countdown">
            <div class="circle"><span id="d${index}">0</span><small>يوم</small></div>
            <div class="circle"><span id="h${index}">0</span><small>ساعة</small></div>
            <div class="circle"><span id="m${index}">0</span><small>دقيقة</small></div>
            <div class="circle"><span id="s${index}">0</span><small>ثانية</small></div>
        </div>
    `;

    container.appendChild(card);
});

// تحديث العداد الرئيسي
function updateMainCountdown() {
    const now = new Date();
    const diff = mainExamDate - now;

    if (diff <= 0) return;

    document.getElementById("mainDays").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("mainHours").innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById("mainMinutes").innerText = Math.floor((diff / (1000 * 60)) % 60);
    document.getElementById("mainSeconds").innerText = Math.floor((diff / 1000) % 60);
}

// تحديث عدادات المواد
function updateSubjects() {
    const now = new Date();

    subjects.forEach((subj, index) => {
        const examDate = new Date(subj.date);
        const diff = examDate - now;

        if (diff <= 0) return;

        document.getElementById(`d${index}`).innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
        document.getElementById(`h${index}`).innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
        document.getElementById(`m${index}`).innerText = Math.floor((diff / (1000 * 60)) % 60);
        document.getElementById(`s${index}`).innerText = Math.floor((diff / 1000) % 60);
    });
}

setInterval(() => {
    updateMainCountdown();
    updateSubjects();
}, 1000);
