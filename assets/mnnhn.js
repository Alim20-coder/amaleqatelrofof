/**
 * 1. قاموس الترجمة الخاص بصفحة (من نحن)
 */
const translations = {
    ar: {
        // نصوص الناف بار
        nav_title: "قائمة عمالقة الرفوف",
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_services: "خدماتنا",
        nav_projects: "مشاريعنا",
        nav_contact: "اتصل بنا",
        
        // الهيرو سيكشن
        hero_title: "عمالقة الرفوف",
        hero_desc: "الرواد في تجهيز المستودعات والمراكز التجارية بأعلى معايير الجودة",
        
        // قسم من نحن
        about_title: "من نحن؟",
        about_desc: "نحن في 'عمالقة الرفوف' نفخر بكوننا الشريك الاستراتيجي الأول للشركات والمصانع في مصر والشرق الأوسط. متخصصون في تقديم حلول التخزين المتكاملة وتجهيز السوبر ماركت بأحدث الأنظمة التي تضمن استغلال المساحات بأفضل شكل ممكن.",
        
        // قسم التخصصات
        spec_main_title: "تخصصاتنا ونشاطاتنا",
        spec_main_desc: "نقدم مجموعة واسعة من المنتجات المصممة لتناسب كافة الاحتياجات",
        
        // كروت المنتجات
        card1_title: "رفوف مستودعات (خفيفة وثقيلة)",
        card1_desc: "أنظمة تخزين تتحمل الأوزان العالية ومصممة بدقة لتناسب المصانع والمخازن الكبرى.",
        card2_title: "رفوف سوبر ماركت",
        card2_desc: "تصاميم عصرية جذابة تساعد على عرض المنتجات بشكل مريح وسهل الوصول إليه للعملاء.",
        card3_title: "رفوف كروم",
        card3_desc: "تتميز بمقاومة الصدأ والمظهر اللامع، مثالية للمطاعم والمستشفيات والمنازل.",
        card4_title: "منصات كاشير",
        card4_desc: "طاولات كاشير احترافية ومريحة للموظف، مصممة لتحمل ضغط العمل المستمر.",
        card5_title: "عربات تسوق",
        card5_desc: "عربات متينة وسهلة الحركة بأحجام مختلفة لتناسب كافة مساحات العرض.",
        
        // الفوتر
        footer_map: "موقعنا على الخريطة",
        footer_links: "روابط سريعة",
        footer_contact: "تواصل معنا",
        footer_company_desc: "الرائدون في تجهيز المستودعات والمحلات التجارية بأعلى معايير الجودة والمتانة في المملكة العربية السعودية.",
        lang_btn: "English",
        brand_name:"عمالقة الرفوف ",
         footer_designed: "تم التصميم بواسطة",
        footer_copy: "جميع الحقوق محفوظة لشركة عمالقة الرفوف © 2026",
        
    },
    en: {
        // Navbar
        nav_title: "Shelving Giants Menu",
        nav_home: "Home",
        nav_about: "About Us",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_contact: "Contact Us",
        
        // Hero Section
        hero_title: "Shelving Giants",
        hero_desc: "Leaders in equipping warehouses and commercial centers with high quality standards",
        
        // About Us Section
        about_title: "Who are we?",
        about_desc: "At 'Shelving Giants', we are proud to be the leading strategic partner for companies and factories in Egypt and the Middle East. Specialized in providing integrated storage solutions and supermarket equipment with the latest systems.",
        
        // Specialties Section
        spec_main_title: "Our Specialties",
        spec_main_desc: "We offer a wide range of products designed to suit all your needs",
        
        // Product Cards
        card1_title: "Warehouse Racking (Light & Heavy)",
        card1_desc: "Storage systems that withstand high weights and are precisely designed for major factories and warehouses.",
        card2_title: "Supermarket Shelves",
        card2_desc: "Modern attractive designs that help display products comfortably and easily for customers.",
        card3_title: "Chrome Shelves",
        card3_desc: "Rust-resistant with a shiny appearance, ideal for restaurants, hospitals, and homes.",
        card4_title: "Cashier Counters",
        card4_desc: "Professional and comfortable cashier tables, designed to withstand continuous work pressure.",
        card5_title: "Shopping Carts",
        card5_desc: "Durable and easy-to-move carts in various sizes to suit all display areas.",
        
        // Footer
        footer_map: "Our Location",
        footer_links: "Quick Links",
        footer_contact: "Contact Us",
        footer_company_desc: "Leaders in equipping warehouses and commercial shops with the highest standards in Saudi Arabia.",
        brand_name:"Shelf Giants",
                footer_designed: "Designed by",
        footer_copy: "All Rights Reserved to Shelving Giants © 2026",   
        lang_btn: "العربية"
    }
};

/**
 * 2. لوجيك التبديل (Logic)
 */
document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById('lang-switcher');
    const langText = document.getElementById('lang-text');
    
    // سحب اللغة المخزنة أو البدء بالعربية
    let currentLang = localStorage.getItem('selectedLang') || 'ar';

const updateUI = (lang) => {
    const isAr = lang === 'ar';
    
    // تغيير اتجاه الصفحة
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    // البحث عن كل data-key وترجمتها
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // تحديث نص الزرار (تم تصحيح المفتاح هنا)
    if (langText) {
        langText.innerText = translations[lang].lang_btn;
    }
    
    // حفظ الاختيار
    localStorage.setItem('selectedLang', lang);
};

    // تشغيل اللغة عند التحميل
    updateUI(currentLang);

    // حدث الضغط على الزرار
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = (currentLang === 'ar') ? 'en' : 'ar';
            updateUI(currentLang);
        });
    }
});