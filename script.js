function switchTab(targetId) {
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

    const targetSection = document.getElementById(targetId);
    if (targetSection) targetSection.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-target') === targetId) {
            link.classList.add('active');
        }
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        switchTab(this.getAttribute('data-target'));
    });
});

let isFaceIdVerified = false;
const faceIdBtn = document.getElementById('faceIdBtn');
const faceIdStatus = document.getElementById('faceIdStatus');
const submitMurojaatBtn = document.getElementById('submitMurojaatBtn');

if(faceIdBtn) {
    faceIdBtn.addEventListener('click', () => {
        isFaceIdVerified = true;
        faceIdBtn.style.background = 'rgba(34, 197, 94, 0.2)';
        faceIdBtn.style.borderColor = '#22c55e';
        faceIdBtn.style.color = '#86efac';
        faceIdBtn.innerText = '✅ Face ID Tasdiqlandi (Sunnat Abdullayev)';
        
        faceIdStatus.style.color = '#86efac';
        faceIdStatus.innerText = 'Holat: Shaxs One ID ma\'lumotlariga 100% mos keldi!';

        submitMurojaatBtn.disabled = false;
        submitMurojaatBtn.classList.remove('disabled-btn');
    });
}

const realForm = document.getElementById('realMurojaatForm');
if (realForm) {
    realForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (!isFaceIdVerified) {
            alert("Xatolik! Murojaat yuborish uchun Face ID orqali shaxsingizni tasdiqlashingiz shart.");
            return;
        }
        const alertBox = document.getElementById('formAlert');
        alertBox.style.display = 'block';
        realForm.reset();
        isFaceIdVerified = false;
        submitMurojaatBtn.disabled = true;
        submitMurojaatBtn.classList.add('disabled-btn');
        faceIdStatus.innerText = 'Holat: Tasdiqlanmagan (Tugma yopiq)';
        faceIdBtn.innerText = '🪪 Face ID orqali shaxsni tasdiqlash';
        faceIdBtn.style.background = '';
        faceIdBtn.style.borderColor = '';
        faceIdBtn.style.color = '';
        setTimeout(() => alertBox.style.display = 'none', 4000);
    });
}

// 14 ta hududning to'liq statistik ma'lumotlari
function loadRegionData(zone) {
    const card = document.getElementById('regionDetailsCard');
    const regionsInfo = {
        'toshkent_sh': '<h3>🟢 Toshkent shahri</h3><p><b>Aholisi:</b> 3.0 mln | <b>Murojaatlar:</b> 1,420 ta | <b>Hal etilgan:</b> 91% | <b>Holat:</b> Yashil hudud (Raqamlashtirilgan)</p>',
        'toshkent_vil': '<h3>🟡 Toshkent viloyati</h3><p><b>Aholisi:</b> 2.9 mln | <b>Murojaatlar:</b> 980 ta | <b>Hal etilgan:</b> 78% | <b>Holat:</b> O‘rta barqaror</p>',
        'qashqadaryo': '<h3>🔴 Qashqadaryo viloyati</h3><p><b>Aholisi:</b> 3.4 mln | <b>Murojaatlar:</b> 1,850 ta | <b>Hal etilgan:</b> 65% | <b>Holat:</b> Qizil hudud (Infratuzilma muammolari ko‘p)</p>',
        'samarqand': '<h3>🟡 Samarqand viloyati</h3><p><b>Aholisi:</b> 4.1 mln | <b>Murojaatlar:</b> 1,600 ta | <b>Hal etilgan:</b> 74% | <b>Holat:</b> O‘rta barqaror</p>',
        'buxoro': '<h3>🟢 Buxoro viloyati</h3><p><b>Aholisi:</b> 1.9 mln | <b>Murojaatlar:</b> 720 ta | <b>Hal etilgan:</b> 88% | <b>Holat:</b> Yashil hudud</p>',
        'fergana': '<h3>🟡 Farg‘ona viloyati</h3><p><b>Aholisi:</b> 3.9 mln | <b>Murojaatlar:</b> 1,350 ta | <b>Hal etilgan:</b> 79% | <b>Holat:</b> O‘rta barqaror</p>',
        'andijan': '<h3>🟢 Andijon viloyati</h3><p><b>Aholisi:</b> 3.2 mln | <b>Murojaatlar:</b> 940 ta | <b>Hal etilgan:</b> 85% | <b>Holat:</b> Yashil hudud</p>',
        'namangan': '<h3>🟡 Namangan viloyati</h3><p><b>Aholisi:</b> 2.9 mln | <b>Murojaatlar:</b> 910 ta | <b>Hal etilgan:</b> 76% | <b>Holat:</b> O‘rta barqaror</p>',
        'surxondaryo': '<h3>🔴 Surxondaryo viloyati</h3><p><b>Aholisi:</b> 2.7 mln | <b>Murojaatlar:</b> 1,120 ta | <b>Hal etilgan:</b> 68% | <b>Holat:</b> Qizil hudud</p>',
        'navoiy': '<h3>🟢 Navoiy viloyati</h3><p><b>Aholisi:</b> 1.0 mln | <b>Murojaatlar:</b> 540 ta | <b>Hal etilgan:</b> 92% | <b>Holat:</b> Yashil hudud</p>',
        'jizzax': '<h3>🟡 Jizzax viloyati</h3><p><b>Aholisi:</b> 1.4 mln | <b>Murojaatlar:</b> 490 ta | <b>Hal etilgan:</b> 80% | <b>Holat:</b> O‘rta barqaror</p>',
        'sirdaryo': '<h3>🟢 Sirdaryo viloyati</h3><p><b>Aholisi:</b> 0.9 mln | <b>Murojaatlar:</b> 430 ta | <b>Hal etilgan:</b> 86% | <b>Holat:</b> Yashil hudud</p>',
        'xorazm': '<h3>🟡 Xorazm viloyati</h3><p><b>Aholisi:</b> 1.9 mln | <b>Murojaatlar:</b> 670 ta | <b>Hal etilgan:</b> 77% | <b>Holat:</b> O‘rta barqaror</p>',
        'qoraqalpogiston': '<h3>🔴 Qoraqalpog‘iston Respublikasi</h3><p><b>Aholisi:</b> 2.0 mln | <b>Murojaatlar:</b> 850 ta | <b>Hal etilgan:</b> 69% | <b>Holat:</b> Qizil hudud (Ijtimoiy yordam talab etiladi)</p>'
    };
    
    if (regionsInfo[zone]) {
        card.innerHTML = regionsInfo[zone];
    }
}

const lawyersData = {
    fuqarolik: [{ name: "Alisher Karimov", phone: "+998 90 111-22-33", solved: 142, price: "150,000 so'm" }],
    jinoyat: [{ name: "Sardor Rahimov", phone: "+998 93 555-44-33", solved: 95, price: "300,000 so'm" }],
    mehnat: [{ name: "Malika Tursunova", phone: "+998 91 222-33-44", solved: 215, price: "120,000 so'm" }],
    mamuriy: [{ name: "Nodirbek Qosimov", phone: "+998 99 444-55-66", solved: 134, price: "180,000 so'm" }],
    tadbirkorlik: [{ name: "Azizbek Akromov", phone: "+998 90 888-99-00", solved: 245, price: "350,000 so'm" }],
    oila: [{ name: "Zilola Mahmudova", phone: "+998 91 222-33-44", solved: 178, price: "120,000 so'm" }],
    uyjoy: [{ name: "Javohir Toshmatov", phone: "+998 99 777-55-44", solved: 176, price: "180,000 so'm" }],
    soliq: [{ name: "Bekzod Toirov", phone: "+998 93 123-98-76", solved: 112, price: "220,000 so'm" }],
    meros: [{ name: "Dilshoda Umarova", phone: "+998 90 456-78-90", solved: 94, price: "150,000 so'm" }],
    talim: [{ name: "Jamshid Usmonov", phone: "+998 94 333-22-11", solved: 110, price: "100,000 so'm" }]
};

function filterLawyers() {
    const selectElem = document.getElementById('lawCategorySelect');
    if (!selectElem) return;
    const cat = selectElem.value;
    const container = document.getElementById('lawyersListContainer');
    container.innerHTML = '';
    
    const list = lawyersData[cat] || [{ name: "Mutaxassis tayyorlanmoqda", phone: "+998 71 000-00-00", solved: 0, price: "Kelishilgan holda" }];
    list.forEach(law => {
        container.innerHTML += `
            <div class="lawyer-card-item">
                <div class="lawyer-info">
                    <h4>⚖️ ${law.name}</h4>
                    <p>Tel: ${law.phone} | Narxi: <strong>${law.price}</strong></p>
                </div>
                <div class="lawyer-stats">
                    <span class="stat-count">✅ ${law.solved} ta murojaat hal qilgan</span><br>
                    <button class="paid-btn" onclick="alert('${law.name} bilan bog\'lanish uchun so\'rov yuborildi.')">Pullik murojaat qilish</button>
                </div>
            </div>
        `;
    });
}

window.onload = function() {
    filterLawyers();
};

const settingsBtn = document.getElementById('settingsBtn');
if(settingsBtn) settingsBtn.addEventListener('click', () => alert("Sozlamalar paneli ochilmoqda..."));
const logoutBtn = document.getElementById('logoutBtn');
if(logoutBtn) logoutBtn.addEventListener('click', () => { if(confirm("Chiqishni istaysizmi?")) alert("Tizimdan chiqildi."); });// Uch tildagi tarjimalar lug'ati
const translations = {
    uz: {
        brandTitle: "O‘ZBEKISTON RESPUBLIKASI<br><small>Elektron Murojaat Platformasi</small>",
        menuHome: "Bosh sahifa",
        menuSend: "Murojaat yuborish",
        menuTrack: "Murojaatlarni kuzatish",
        menuStats: "Statistika va Xarita",
        menuProfile: "Profil",
        menuAnswer: "Murojaat javobi",
        menuLawyer: "Advokat xizmati (Pullik)",
        settingsBtn: "⚙️ Sozlamalar",
        logoutBtn: "🚪 Chiqish",
        logoName: "Mening Murojaatim",
        homeHeader: "Bosh sahifa - Hal qilingan muammolar",
        solvedBadge: "Ijobiy hal etildi",
        issue1Title: "Kitob tumanidagi maktabgacha ta'lim muassasasi ta'miri",
        issue1Desc: "Fuqaro murojaatiga asosan bolalar bog'chasi binosi to'liq kapital ta'mirdan chiqarildi va jihozlandi.",
        issue2Title: "Ichimlik suvi tarmog'ini tortish",
        issue2Desc: "Qashqadaryo viloyati olis hududidagi mahallaga yangi ichimlik suvi quvuri tortilib, aholi toza suv bilan ta'minlandi.",
        videoBtn: "▶ Videoni ko'rish (Hisobot)",
        sendHeader: "Yangi murojaat yuborish",
        formType: "Murojaat turi:",
        formPass: "Pasport ID (One ID ma'lumotlari):",
        formPhone: "Telefon raqami:",
        formRegion: "Murojaat yuborilayotgan hudud:",
        formHomeRegion: "Doimiy yashash hududingiz:",
        formText: "Murojaat matni:",
        faceInfo: "One ID egasining shaxsini aniqlash uchun Face ID talab etiladi:",
        faceBtn: "🪪 Face ID orqali shaxsni tasdiqlash",
        faceStatus: "Holat: Tasdiqlanmagan (Tugma yopiq)",
        submitBtn: "Murojaat yuborish",
        formAlert: "Murojaatingiz Face ID muvaffaqiyatli tasdiqlangach qabul qilindi!",
        thNum: "№", thType: "Turi", thDate: "Sana", thStatus: "Holati",
        tableApp: "Ariza (Hokimlik)",
        statusReview: "Ko'rib chiqilmoqda",
        statsHeader: "O'zbekiston Respublikasi va Yer sharidagi Xarita Statistika",
        statsDesc: "Respublikaning 14 ta hududi kesimida umumiy murojaatlar va tahliliy ko'rsatkichlar:",
        globeTitle: "Global Geohududiy Integratsiya",
        globeDesc: "Platforma O'zbekiston Respublikasining 14 ta ma'muriy hududini global tarmoq va Yer shari xaritasi koordinatalari orqali real vaqt rejimida kuzatib boradi.",
        regionInfoTitle: "Hudud haqida umumiy ma'lumot",
        regionInfoHint: "Batafsil ko'rish uchun yuqoridagi 14 ta hududdan birini tanlang.",
        profileHeader: "Foydalanuvchi profili (One ID & Pasport)",
        profName: "F.I.Sh.:", profPass: "Pasport ID:", profStatus: "One ID Status:", profGroup: "Jamoa / Guruh:", profAddress: "Doimiy manzil:",
        ansTitle: "#1492-sonli murojaat yuzasidan rasmiy javob",
        ansDesc: "Sizning murojaatingiz to'liq o'rganib chiqildi va ijobiy hal etildi.",
        advHeader: "Pullik Advokat Xizmati va Huquqiy Yordam",
        advDesc: "Barcha huquqiy yo'nalishlar bo'yicha mutaxassis advokatlarni tanlang:",
        advSelectLabel: "Barcha huquqiy yo'nalishlar:"
    },
    ru: {
        brandTitle: "РЕСПУБЛИКА УЗБЕКИСТАН<br><small>Электронная Платформа Обращений</small>",
        menuHome: "Главная",
        menuSend: "Отправить обращение",
        menuTrack: "Отслеживание обращений",
        menuStats: "Статистика и Карта",
        menuProfile: "Профиль",
        menuAnswer: "Ответ на обращение",
        menuLawyer: "Услуги адвоката (Платные)",
        settingsBtn: "⚙️ Настройки",
        logoutBtn: "🚪 Выйти",
        logoName: "Mening Murojaatim",
        homeHeader: "Главная - Решенные проблемы",
        solvedBadge: "Успешно решено",
        issue1Title: "Ремонт дошкольного учреждения в Китабском районе",
        issue1Desc: "На основании обращения гражданина здание детского сада было полностью капитально отремонтировано и оснащено.",
        issue2Title: "Проведение сети питьевой воды",
        issue2Desc: "В отдаленный махаллинский район Кашкадарьинской области проложен новый водопровод, жители обеспечены чистой водой.",
        videoBtn: "▶ Смотреть видео (Отчет)",
        sendHeader: "Отправить новое обращение",
        formType: "Тип обращения:",
        formPass: "Паспорт ID (Данные One ID):",
        formPhone: "Номер телефона:",
        formRegion: "Регион назначения обращения:",
        formHomeRegion: "Ваш постоянный адрес проживания:",
        formText: "Текст обращения:",
        faceInfo: "Для идентификации личности владельца One ID требуется Face ID:",
        faceBtn: "🪪 Подтвердить личность через Face ID",
        faceStatus: "Статус: Не подтверждено (Кнопка заблокирована)",
        submitBtn: "Отправить обращение",
        formAlert: "Ваше обращение принято после успешного подтверждения Face ID!",
        thNum: "№", thType: "Тип", thDate: "Дата", thStatus: "Статус",
        tableApp: "Заявление (Хокимият)",
        statusReview: "На рассмотрении",
        statsHeader: "Статистика карты Республики Узбекистан и Земли",
        statsDesc: "Общие обращения и аналитические показатели по 14 регионам республики:",
        globeTitle: "Глобальная геопространственная интеграция",
        globeDesc: "Платформа в реальном времени отслеживает 14 административных регионов Республики Узбекистан через глобальную сеть и координаты карты Земли.",
        regionInfoTitle: "Общая информация о регионе",
        regionInfoHint: "Выберите один из 14 регионов выше для подробного просмотра.",
        profileHeader: "Профиль пользователя (One ID & Паспорт)",
        profName: "Ф.И.О.:", profPass: "Паспорт ID:", profStatus: "Статус One ID:", profGroup: "Команда / Группа:", profAddress: "Постоянный адрес:",
        ansTitle: "Официальный ответ на обращение №1492",
        ansDesc: "Ваше обращение было полностью изучено и решено положительно.",
        advHeader: "Платные адвокатские услуги и правовая помощь",
        advDesc: "Выберите адвокатов-специалистов по всем правовым направлениям:",
        advSelectLabel: "Все правовые направления:"
    },
    en: {
        brandTitle: "REPUBLIC OF UZBEKISTAN<br><small>Electronic Appeals Platform</small>",
        menuHome: "Home",
        menuSend: "Submit Appeal",
        menuTrack: "Track Appeals",
        menuStats: "Statistics & Map",
        menuProfile: "Profile",
        menuAnswer: "Appeal Response",
        menuLawyer: "Lawyer Services (Paid)",
        settingsBtn: "⚙️ Settings",
        logoutBtn: "🚪 Logout",
        logoName: "Mening Murojaatim",
        homeHeader: "Home - Resolved Issues",
        solvedBadge: "Successfully Resolved",
        issue1Title: "Repair of preschool education institution in Kitab district",
        issue1Desc: "Based on the citizen's appeal, the kindergarten building was completely overhauled and equipped.",
        issue2Title: "Laying a drinking water network",
        issue2Desc: "A new drinking water pipeline was laid in a remote neighborhood of Qashqadaryo region, providing residents with clean water.",
        videoBtn: "▶ Watch Video (Report)",
        sendHeader: "Submit a New Appeal",
        formType: "Appeal Type:",
        formPass: "Passport ID (One ID Data):",
        formPhone: "Phone Number:",
        formRegion: "Target Region for Appeal:",
        formHomeRegion: "Your Permanent Residential Address:",
        formText: "Appeal Text:",
        faceInfo: "Face ID is required to verify the identity of the One ID owner:",
        faceBtn: "🪪 Verify Identity via Face ID",
        faceStatus: "Status: Unverified (Button locked)",
        submitBtn: "Submit Appeal",
        formAlert: "Your appeal has been accepted after successful Face ID verification!",
        thNum: "No.", thType: "Type", thDate: "Date", thStatus: "Status",
        tableApp: "Application (Hokimiyat)",
        statusReview: "Under Review",
        statsHeader: "Republic of Uzbekistan & Earth Map Statistics",
        statsDesc: "General appeals and analytical indicators across the 14 regions of the republic:",
        globeTitle: "Global Geospatial Integration",
        globeDesc: "The platform monitors the 14 administrative regions of the Republic of Uzbekistan in real-time through the global network and Earth map coordinates.",
        regionInfoTitle: "General Region Information",
        regionInfoHint: "Select one of the 14 regions above for details.",
        profileHeader: "User Profile (One ID & Passport)",
        profName: "Full Name:", profPass: "Passport ID:", profStatus: "One ID Status:", profGroup: "Team / Group:", profAddress: "Permanent Address:",
        ansTitle: "Official response to appeal #1492",
        ansDesc: "Your appeal has been fully reviewed and resolved positively.",
        advHeader: "Paid Lawyer Services & Legal Aid",
        advDesc: "Choose expert lawyers across all legal areas:",
        advSelectLabel: "All Legal Areas:"
    }
};

function changeLanguage(lang) {
    const elements = document.querySelectorAll("[data-lang-key]");
    elements.forEach(el => {
        const key = el.getAttribute("data-lang-key");
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
}// One ID orqali kirish funksiyasi
function loginWithOneID() {
    // Bu yerda One ID orqali autentifikatsiya jarayoni amalga oshiriladi
    alert("One ID tizimiga muvaffaqiyatli ulandi! Xush kelibsiz, Sunnat Abdullayev.");
    
    // Sahifadagi profil ma'lumotlarini faollashtirish
    const profileBadge = document.querySelector(".one-id-badge");
    if(profileBadge) {
        profileBadge.textContent = "One ID: Verified (Faol)";
        profileBadge.style.color = "#2ecc71";
    }
}