/**
 * 1. قاموس الترجمة الشامل (بناءً على طلبك الأخير)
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
        hero_title: "عمالقة الرفوف",
        hero_subtitle: "حلول تخزين ذكية وتجهيزات فائقة المتانة",
        hero_desc: "نحن نجهز مساحتك بأحدث أنظمة الرفوف العالمية، جودة تتحمل الأوزان وتصميم يستغل كل سنتيمتر.",
        hero_btn_gallery: "زيارة معرضنا",
        hero_btn_store: "زيارة متجرنا",
        about_tag: "قصة النجاح",
        about_title: "عمالقة الرفوف.. اسم يعني الثقة والمتانة",
        about_p1: "بدأنا برؤية واضحة لتغيير مفهوم حلول التخزين في السوق السعودي. نحن لسنوات طويلة كنا الشريك الموثوق لكبرى الشركات في تجهيز مستودعاتها بأحدث أنظمة الأرفف المعدنية.",
        about_p2: "تتميز منتجاتنا بقدرتها العالية على تحمل الأوزان الثقيلة ومقاومة العوامل الجوية، بفضل استخدام أجود أنواع الصلب وتقنيات الطلاء المتقدمة.",
        about_btn: "اقرأ عنا",
        about_exp: "سنوات من الخبرة في التجهيزات",
        services_tag: "خدماتنا المتكاملة",
        services_title: "نجهز مساحتك بأحدث أنظمة الرفوف",
        s1_title: "1. رفوف مستودعات",
        s1_desc: "أنظمة خفيفة وثقيلة تتحمل الأوزان العالية وتستغل المساحات.",
        s2_title: "2. رفوف سوبر ماركت",
        s2_desc: "تصميمات جذابة وعملية لعرض المنتجات بأفضل طريقة.",
        s3_title: "3. رفوف كروم",
        s3_desc: "أناقة ومتانة مقاومة للصدأ مثالية للمطاعم والمستشفيات.",
        s4_title: "4. كاشيرات",
        s4_desc: "وحدات كاشير متكاملة تضمن سرعة وكفاءة خدمة عملائك.",
        s5_title: "5. عربات تسوق",
        s5_desc: "عربات تسوق متينة ومريحة بمختلف الأحجام والأنواع.",
        services_btn: "اطلب خدماتنا",
        projects_title: "معرض أعمالنا",
        projects_btn: "تصفح المتجر للمزيد",
        footer_map: "موقعنا على الخريطة",
        footer_links: "روابط سريعة",
        footer_contact: "تواصل معنا",
        footer_wa: "واتساب: 6410 907 50 966+",
        footer_call: "اتصال: 0556068510",
        footer_store_text: "تصفح متجرنا للمزيد من الاستفسارات:",
        footer_desc: "الرائدون في تجهيز المستودعات والمحلات التجارية بأعلى معايير الجودة والمتانة في المملكة العربية السعودية.",
        footer_designed: "تم التصميم بواسطة",
        footer_copy: "جميع الحقوق محفوظة لشركة عمالقة الرفوف © 2026",
        lang_btn: "English"
    },
    en: {
        site_title: "Shelving Giants Company",
        nav_title: "Shelving Giants Menu",
        nav_home: "Home",
        nav_about: "About Us",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_contact: "Contact Us",
        brand_name: "Shelving Giants",
        hero_title: "Shelving Giants",
        hero_subtitle: "Smart Storage Solutions & Durable Equipment",
        hero_desc: "We equip your space with the latest global shelving systems, quality that bears weight and design that utilizes every centimeter.",
        hero_btn_gallery: "Visit Gallery",
        hero_btn_store: "Visit Store",
        about_tag: "Success Story",
        about_title: "Shelving Giants.. A Name That Means Trust",
        about_p1: "We started with a clear vision to change the concept of storage solutions in the Saudi market. For many years, we have been the trusted partner for major companies.",
        about_p2: "Our products are characterized by high capacity to bear heavy weights and resist weather factors, thanks to premium steel and advanced coating.",
        about_btn: "Read More",
        about_exp: "Years of Experience",
        services_tag: "Our Integrated Services",
        services_title: "Equipping Your Space with Modern Systems",
        s1_title: "1. Warehouse Racking",
        s1_desc: "Light and heavy systems that withstand high loads and optimize space.",
        s2_title: "2. Supermarket Shelves",
        s2_desc: "Attractive and practical designs to display products effectively.",
        s3_title: "3. Chrome Shelves",
        s3_desc: "Elegant, durable, and rust-resistant, ideal for restaurants and hospitals.",
        s4_title: "4. Checkout Counters",
        s4_desc: "Integrated units ensuring speed and efficiency for your customers.",
        s5_title: "5. Shopping Carts",
        s5_desc: "Durable and comfortable carts in various sizes and types.",
        services_btn: "Order Our Services",
        projects_title: "Our Work Gallery",
        projects_btn: "Browse Store for More",
        footer_map: "Our Location",
        footer_links: "Quick Links",
        footer_contact: "Contact Us",
        footer_wa: "WhatsApp: +966 50 907 6410",
        footer_call: "Call: 0556068510",
        footer_store_text: "Browse our store for more inquiries:",
        footer_desc: "Leaders in equipping warehouses and commercial shops with the highest quality standards in KSA.",
        footer_designed: "Designed by",
        footer_copy: "All Rights Reserved to Shelving Giants © 2026",
        lang_btn: "العربية"
    }
};

/**
 * 2. لوجيك تبديل اللغة مع الأنيميشن
 */
document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById('lang-switcher');
    const langText = document.getElementById('lang-text');
    let currentLang = localStorage.getItem('selectedLang') || 'ar';

    const updateUI = (lang) => {
        const isAr = lang === 'ar';
        
        // تحديث الـ Meta Tags
        document.documentElement.lang = lang;
        document.documentElement.dir = isAr ? 'rtl' : 'ltr';

        // تحديث كل النصوص التي تحمل data-key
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

        // تحديث نص الزرار
        langText.innerText = translations[lang].lang_btn;

        // تحريك الزرار بالـ GSAP لمكان جديد حسب الاتجاه
        gsap.to(langBtn, {
            left: isAr ? "30px" : "auto",
            right: isAr ? "auto" : "30px",
            duration: 0.5,
            ease: "back.out(1.7)"
        });
        
        localStorage.setItem('selectedLang', lang);
    };

    // تشغيل الحالة الافتراضية
    updateUI(currentLang);

    // حدث النقر على الزرار
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        updateUI(currentLang);
    });

    /**
     * 3. أنيميشن GSAP عند السكرول
     */
    gsap.registerPlugin(ScrollTrigger);

    // أنيميشن قسم About
    gsap.from("#about-us .col-lg-6", {
        scrollTrigger: {
            trigger: "#about-us",
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power2.out"
    });

    // أنيميشن الكروت (Services)
    gsap.from(".service-card", {
        scrollTrigger: {
            trigger: "#services",
            start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // نبض أيقونة الواتساب
    gsap.to(".whatsapp-btn", {
        scale: 1.1,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "power1.inOut"
    });
});

/**
 * 4. لوجيك الـ Navbar عند السكرول
 */
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.custom-navbar');
    if (window.scrollY > 50) {
        nav.style.padding = "5px 20px";
        nav.style.backgroundColor = "rgba(33, 37, 41, 0.95)";
    } else {
        nav.style.padding = "10px 20px";
        nav.style.backgroundColor = "#212529";
    }
});