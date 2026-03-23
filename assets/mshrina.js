/**
 * 1. قاموس الترجمة
 */
const translations = {
    ar: {
        site_title: "شركة عمالقة الرفوف",
        nav_title: "قائمة عمالة الرفوف",
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_services: "خدماتنا",
        nav_projects: "مشاريعنا",
        nav_contact: "اتصل بنا",
        brand_name: "عمالقة الرفوف",
        projects_title: "معرض أعمالنا",
        hero_subtitle: "نفخر بتجهيز كبرى المستودعات والمراكز التجارية في كافة أنحاء المملكة",
        s1_title: "1. رفوف مستودعات",
        s1_desc: "أنظمة خفيفة وثقيلة تتحمل الأوزان العالية وتستغل المساحات في المناطق الصناعية الكبرى.",
        s2_title: "2. رفوف سوبر ماركت",
        s2_desc: "تصميمات جذابة وعملية لعرض المنتجات بأفضل طريقة تضمن انسيابية الحركة للمتسوقين.",
        about_title: "لماذا عمالقة الرفوف؟",
        about_exp: "سنوات من الخبرة في التجهيزات مع ضمان يصل لـ 10 سنوات.",
        aboutfast:"سرعة التنفيذ",
        aboutfasttwo:"  نلتزم بجداول زمنية صارمة للتوريد والتركيب في كافة أنحاء المملكة.",
        matching:"مطابقة المواصفات",
        matchingtwo:"جميع منتجاتنا مصنعة وفقاً لأعلى معايير الجودة العالمية ومطابقة لاشتراطات (SASO).",
        footer_map: "موقعنا على الخريطة",
        footer_links: "روابط سريعة",
        footer_contact: "تواصل معنا",
        footer_wa: "واتساب: 6410 907 50 966+",
        footer_call: "اتصال: 0556068510",
        footer_desc: "الرائدون في تجهيز المستودعات والمحلات التجارية بأعلى معايير الجودة والمتانة.",
        footer_designed: "تم التصميم بواسطة",
        footer_copy: "جميع الحقوق محفوظة لشركة عمالقة الرفوف © 2026",
        lang_btn: "English"
    },
    en: {
        site_title: "Shelving Giants Co.",
        nav_title: "Shelving Giants Menu",
        nav_home: "Home",
        nav_about: "About Us",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_contact: "Contact Us",
        brand_name: "Shelving Giants",
        projects_title: "Our Work Gallery",
        hero_subtitle: "Proudly equipping major warehouses and malls across the Kingdom",
        s1_title: "1. Warehouse Racking",
        s1_desc: "Light and heavy systems that withstand high loads and optimize industrial space.",
        s2_title: "2. Supermarket Shelves",
        s2_desc: "Attractive and practical designs for the best product display and shopper flow.",
        about_title: "Why Shelving Giants?",
        about_exp: "Years of experience in equipment with up to 10 years warranty.",
        aboutfast:"Speed ​​of implementation",
        Comprehensivewarranty:"Comprehensive warranty",
        aboutfasttwo:"We adhere to strict timelines for supply and installation throughout the Kingdom.",
        matching:"Matching specifications",
        matchingtwo:"All our products are manufactured according to the highest international quality standards and comply with SASO requirements.",
        footer_map: "Our Location",
        footer_links: "Quick Links",
        footer_contact: "Contact Us",
        footer_wa: "WhatsApp: +966 50 907 6410",
        footer_call: "Call: 0556068510",
        footer_desc: "Leaders in equipping warehouses and commercial shops with the highest standards.",
        footer_designed: "Designed by",
        footer_copy: "All Rights Reserved to Shelving Giants © 2026",
        lang_btn: "العربية"
    }
};



document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById('lang-switcher');
    const langText = document.getElementById('lang-text');
    
    // سحب اللغة الحالية أو البدء بالعربية
    let currentLang = localStorage.getItem('selectedLang') || 'ar';

    const switchLanguage = (lang) => {
        const isAr = lang === 'ar';
        
        // 1. تغيير اتجاه الموقع
        document.documentElement.lang = lang;
        document.documentElement.dir = isAr ? 'rtl' : 'ltr';

        // 2. ترجمة كل العناصر اللي عندها data-key
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'TITLE') {
                    document.title = translations[lang][key];
                } else {
                    element.innerText = translations[lang][key];
                }
            }
        });

        // 3. تحديث نص الزرار
        if (langText) {
            langText.innerText = translations[lang].lang_btn;
        }

        // 4. حركة الزرار (تعديل عشان يشتغل صح)
        // بنستخدم clearProps عشان GSAP ميعملش تعارض بين اليمين والشمال
        if (typeof gsap !== "undefined") {
            if (isAr) {
                gsap.set(langBtn, { right: "auto", left: "30px" });
            } else {
                gsap.set(langBtn, { left: "auto", right: "30px" });
            }
            gsap.from(langBtn, { scale: 0.8, duration: 0.3, ease: "back.out" });
        }

        // 5. حفظ الاختيار
        localStorage.setItem('selectedLang', lang);
    };

    // تشغيل اللغة عند التحميل لأول مرة
    switchLanguage(currentLang);

    // حدث الضغط على الزرار
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = (currentLang === 'ar') ? 'en' : 'ar';
            switchLanguage(currentLang);
        });
    }

    // حركات GSAP للسكاشن (تأكد من استدعاء ScrollTrigger)
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from(".project-card", {
            scrollTrigger: {
                trigger: ".project-card",
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2
        });
    }
});