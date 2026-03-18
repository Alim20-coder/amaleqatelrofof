const translations = {
    ar: {
        page_title: "اتصل بنا - عمالقة الرفوف بالرياض",
        nav_list_title: "قائمة عمالقة الرفوف",
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_services: "خدماتنا",
        nav_projects: "مشاريعنا",
        nav_contact: "اتصل بنا",
        brand_name: "عمالقة الرفوف",
        hero_title: "تواصل مع عمالقة الرفوف",
        hero_subtitle: "فريقنا في الرياض جاهز لخدمتكم وتلبية استفساراتكم فوراً",
        card1_title: "أرقام التواصل",
        card1_desc: "نسعد باستقبال اتصالاتكم على مدار الساعة:",
        whatsapp_btn: "مراسلة واتساب",
        card2_title: "مقرنا بالرياض",
        card2_address: "المملكة العربية السعودية - مدينة الرياض \n حي المشاعل \n (يسعدنا استقبالكم في معرضنا للاطلاع على العينات)",
        card3_title: "البريد الإلكتروني",
        card3_desc: "أرسل لنا تفاصيل مشروعك للحصول على عرض سعر مجاني:",
        map_title: "موقعنا على الخارطة",
        footer_map_title: "موقعنا على الخريطة",
        footer_links_title: "روابط سريعة",
        footer_contact_title: "تواصل معنا",
        footer_store_p: "تصفح متجرنا للمزيد:",
        footer_about_p: "الرائدون في تجهيز المستودعات والمحلات التجارية بأعلى معايير الجودة والمتانة في المملكة العربية السعودية.",
        designed_by: "تم التصميم بواسطة",
        footer_rights: "جميع الحقوق محفوظة لشركة عمالقة الرفوف © 2026",
        lang_btn_text: "English"
    },
    en: {
        page_title: "Contact Us - Shelving Giants Riyadh",
        nav_list_title: "Shelving Giants Menu",
        nav_home: "Home",
        nav_about: "About Us",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_contact: "Contact Us",
        brand_name: "Shelving Giants",
        hero_title: "Contact Shelving Giants",
        hero_subtitle: "Our team in Riyadh is ready to serve you and answer your inquiries immediately",
        card1_title: "Contact Numbers",
        card1_desc: "We are happy to receive your calls 24/7:",
        whatsapp_btn: "WhatsApp Message",
        card2_title: "Our Location",
        card2_address: "Saudi Arabia - Riyadh \n Al-Mashaal District \n (We are happy to welcome you to our showroom to view samples)",
        card3_title: "Email",
        card3_desc: "Send us your project details for a free quote:",
        map_title: "Our Location on Map",
        footer_map_title: "Our Location on Map",
        footer_links_title: "Quick Links",
        footer_contact_title: "Contact Us",
        footer_store_p: "Browse our store for more:",
        footer_about_p: "Pioneers in equipping warehouses and commercial stores with the highest quality standards in Saudi Arabia.",
        designed_by: "Designed by",
        footer_rights: "All Rights Reserved to Shelving Giants © 2026",
        lang_btn_text: "العربية"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById('lang-switcher');
    const langText = document.getElementById('lang-text');
    let currentLang = localStorage.getItem('selectedLang') || 'ar';

    const updateUI = (lang) => {
        const isAr = lang === 'ar';
        document.documentElement.lang = lang;
        document.documentElement.dir = isAr ? 'rtl' : 'ltr';

        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang][key]) {
                if (el.tagName === 'TITLE') {
                    document.title = translations[lang][key];
                } else {
                    el.innerText = translations[lang][key];
                }
            }
        });

        langText.innerText = translations[lang].lang_btn_text;
        localStorage.setItem('selectedLang', lang);
    };

    updateUI(currentLang);

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateUI(currentLang);
    });
});