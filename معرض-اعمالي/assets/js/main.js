document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.querySelector(".year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navList = document.querySelector("[data-nav-list]");
  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      navList.classList.toggle("nav__list--open");
    });

    // Close nav when clicking links
    navList.querySelectorAll(".nav__link").forEach((link) => {
      // Don't close for lang toggle
      if (link.hasAttribute("data-lang-toggle")) return;
      link.addEventListener("click", () => {
        navList.classList.remove("nav__list--open");
      });
    });
  }

  // Bilingual translation
  const translations = {
    ar: {
      "page.title.index": "معرض أعمالي | الرئيسية ومن أنا",
      "page.title.projects": "معرض أعمالي | مشاريعي",
      "page.title.contact": "معرض أعمالي | التواصل",
      "logo.ar": "أعمالي معرض",
      "nav.home": "الرئيسية",
      "nav.about": "من أنا",
      "nav.projects": "مشاريعي",
      "nav.contact": "التواصل",
      "hero.name": "باجنيد أبتسام",
      "hero.desc": "أصمم مواقع تجمع بين جمال التصميم وسهولة الاستخدام. أُوظف أحدث التقنيات والذكاء الاصطناعي لأهتم بتحويل الأفكار إلى تجارب رقمية مميزة.",
      "hero.meta.start.label": "تاريخ الانطلاق",
      "hero.meta.start.value": "26 أبريل 2025",
      "hero.meta.visitors.label": "عدد الزوار",
      "hero.meta.visitors.value": "1,248",
      "hero.meta.pro.label": "مستوى الاحترافية",
      "hero.meta.pro.value": "احترافية في التصميم",
      "hero.meta.special.label": "التخصص",
      "hero.meta.special.value": "Web Design | Creative Digital Experiences",
      "hero.ai.ar": "الذكاء الاصطناعي",
      "hero.ai.en": "Artificial Intelligence",
      "hero.cta": "استكشف أعمالي",
      "about.title": "من أنا",
      "about.subtitle": "نبذة مختصرة عني",
      "about.card1.title": "من أنا",
      "about.card1.text": "باجنيد أبتسام، مصممة ومطورة ويب تركز على تحويل الأفكار إلى واجهات أنيقة وعملية. أعمل على الجمع بين التصميم الإبداعي وتجربة المستخدم السلسة.",
      "about.card2.title": "رؤيتي",
      "about.card2.text": "تقديم حلول رقمية بسيطة وجذابة تساعد المشاريع على الظهور بأفضل شكل على مختلف الأجهزة.",
      "about.card3.title": "ماذا أقدم",
      "about.card3.text": "تصميم مواقع متجاوبة، تحسين واجهات، واستخدام الذكاء الاصطناعي لخلق تجارب رقمية مميزة.",
      "stats.projects": "مشاريع منجزة",
      "stats.years": "سنوات خبرة",
      "stats.clients": "عملاء سعداء",
      "stats.slogan": "بالإبداع دائمًا شغف",
      "stats.cta": "المزيد من الأعمال",
      "ai.ar": "الذكاء الاصطناعي",
      "ai.en": "Artificial Intelligence",
      "ai.desc": "نحوّل الأفكار إلى حلول ذكية باستخدام تقنيات الذكاء الاصطناعي الحديثة، لخلق تجارب رقمية أكثر فاعلية وتأثيرًا.",
      "footer.title": "تواصل معي",
      "footer.cta": "ابدأ مشروعًا الآن",
      "footer.copy.name": "باجنيد أبتسام",
      "projects.title": "مشاريعي",
      "projects.subtitle": "أبرز الأعمال التي قمت بتنفيذها",
      "projects.p1.title": "مشروع 1",
      "projects.p1.desc": "وصف مختصر للمشروع الأول.",
      "projects.p2.title": "مشروع 2",
      "projects.p2.desc": "وصف مختصر للمشروع الثاني.",
      "projects.p3.title": "مشروع 3",
      "projects.p3.desc": "وصف مختصر للمشروع الثالث.",
      "projects.p4.title": "مشروع 4",
      "projects.p4.desc": "وصف مختصر للمشروع الرابع.",
      "contact.title": "التواصل",
      "contact.subtitle": "تواصل معي لبدء مشروعك",
      "contact.name": "الاسم",
      "contact.name.placeholder": "أدخل اسمك",
      "contact.email": "البريد الإلكتروني",
      "contact.email.placeholder": "أدخل بريدك الإلكتروني",
      "contact.message": "الرسالة",
      "contact.message.placeholder": "اكتب رسالتك هنا",
      "contact.submit": "إرسال",
      "contact.info.title": "معلومات التواصل",
      "contact.info.email": "البريد:",
      "contact.info.phone": "الهاتف:"
    },
    en: {
      "page.title.index": "My Portfolio | Home & About",
      "page.title.projects": "My Portfolio | Projects",
      "page.title.contact": "My Portfolio | Contact",
      "logo.ar": "أعمالي معرض",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "hero.name": "Bajnid Abtsam",
      "hero.desc": "I design websites that blend beauty with usability. I leverage modern tech and AI to turn ideas into distinctive digital experiences.",
      "hero.meta.start.label": "Launch Date",
      "hero.meta.start.value": "April 26, 2025",
      "hero.meta.visitors.label": "Visitors",
      "hero.meta.visitors.value": "1,248",
      "hero.meta.pro.label": "Proficiency",
      "hero.meta.pro.value": "Professional in Design",
      "hero.meta.special.label": "Specialty",
      "hero.meta.special.value": "Web Design | Creative Digital Experiences",
      "hero.ai.ar": "الذكاء الاصطناعي",
      "hero.ai.en": "Artificial Intelligence",
      "hero.cta": "Explore My Work",
      "about.title": "About Me",
      "about.subtitle": "A brief introduction",
      "about.card1.title": "Who I Am",
      "about.card1.text": "Bajnid Abtsam, a web designer and developer focused on turning ideas into elegant, functional interfaces. I combine creative design with smooth UX.",
      "about.card2.title": "Vision",
      "about.card2.text": "Deliver simple, attractive digital solutions that help projects shine on all devices.",
      "about.card3.title": "What I Offer",
      "about.card3.text": "Responsive websites, UI refinement, and AI-powered digital experiences.",
      "stats.projects": "Completed Projects",
      "stats.years": "Years of Experience",
      "stats.clients": "Happy Clients",
      "stats.slogan": "Creativity is Passion",
      "stats.cta": "More Work",
      "ai.ar": "الذكاء الاصطناعي",
      "ai.en": "Artificial Intelligence",
      "ai.desc": "Turning ideas into smart solutions using modern AI technologies for more effective and impactful digital experiences.",
      "footer.title": "Contact Me",
      "footer.cta": "Start a Project",
      "footer.copy.name": "Bajnid Abtsam",
      "projects.title": "Projects",
      "projects.subtitle": "Featured projects I've worked on",
      "projects.p1.title": "Project 1",
      "projects.p1.desc": "Brief description of project 1.",
      "projects.p2.title": "Project 2",
      "projects.p2.desc": "Brief description of project 2.",
      "projects.p3.title": "Project 3",
      "projects.p3.desc": "Brief description of project 3.",
      "projects.p4.title": "Project 4",
      "projects.p4.desc": "Brief description of project 4.",
      "contact.title": "Contact",
      "contact.subtitle": "Get in touch to start your project",
      "contact.name": "Name",
      "contact.name.placeholder": "Enter your name",
      "contact.email": "Email",
      "contact.email.placeholder": "Enter your email",
      "contact.message": "Message",
      "contact.message.placeholder": "Write your message here",
      "contact.submit": "Send",
      "contact.info.title": "Contact Info",
      "contact.info.email": "Email:",
      "contact.info.phone": "Phone:"
    }
  };

  const langToggles = document.querySelectorAll("[data-lang-toggle]");
  const htmlEl = document.documentElement;

  function applyLang(lang) {
    const dict = translations[lang] || translations.ar;
    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    htmlEl.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // Update lang toggle buttons text
    langToggles.forEach((btn) => {
      btn.textContent = lang === "ar" ? "EN" : "AR";
    });

    localStorage.setItem("portfolio_lang", lang);
  }

  // Init from storage
  const savedLang = localStorage.getItem("portfolio_lang") || "ar";
  applyLang(savedLang);

  langToggles.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const current = htmlEl.getAttribute("data-lang") || "ar";
      applyLang(current === "ar" ? "en" : "ar");
    });
  });

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Basic form handling - can be extended later
      const formData = new FormData(contactForm);
      const name = formData.get("name");
      const email = formData.get("email");
      const message = formData.get("message");

      if (name && email && message) {
        alert(
          htmlEl.getAttribute("data-lang") === "ar"
            ? "تم إرسال رسالتك بنجاح!"
            : "Your message has been sent successfully!"
        );
        contactForm.reset();
      } else {
        alert(
          htmlEl.getAttribute("data-lang") === "ar"
            ? "يرجى تعبئة جميع الحقول المطلوبة."
            : "Please fill in all required fields."
        );
      }
    });
  }

  // Prevent mobile nav from closing on lang toggle click
  langToggles.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  });
});