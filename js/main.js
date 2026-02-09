/* =============================================
   AI Researcher Portfolio - Main JavaScript
   Mohammed Fadhel Al-Hagri
   ============================================= */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  initLanguageToggle();
  initMobileNav();
  initScrollAnimations();
  initSmoothScroll();
  setActiveNavLink();
});

/* =============================================
   LANGUAGE TOGGLE (EN/AR)
   ============================================= */

// Translation data
const translations = {
  en: {
    // Navigation
    navHome: 'Home',
    navAbout: 'About',
    navProjects: 'Projects',
    navSkills: 'Skills',
    navContact: 'Contact',
    
    // Home page
    heroSubtitle: 'AI & Automation Researcher',
    heroTitle: 'Mohammed Fadhel Al-Hagri',
    heroDescription: 'Exploring the frontiers of Artificial Intelligence through rigorous research, innovative experimentation, and practical implementation. Specializing in machine learning, intelligent automation systems, and AI-driven solutions.',
    heroBtnProjects: 'View Research',
    heroBtnGithub: 'GitHub Profile',
    
    // About page
    aboutTitle: 'About Me',
    aboutSubtitle: 'AI Researcher & Automation Specialist',
    aboutIntro: 'I am an Artificial Intelligence researcher dedicated to advancing the boundaries of machine learning and intelligent systems. My work focuses on developing methodologies that bridge theoretical AI research with practical, impactful applications.',
    aboutPhilosophy: 'My research philosophy centers on reproducibility, transparency, and open collaboration. I believe that the most significant advances in AI emerge when knowledge is shared openly, methodologies are documented rigorously, and experiments are designed for replication.',
    
    // Focus areas
    focusAI: 'AI Research',
    focusML: 'Machine Learning',
    focusAutomation: 'Automation Systems',
    focusData: 'Data Analysis',
    focusBots: 'Intelligent Agents',
    focusExperimental: 'Experimental AI',
    
    // Projects page
    projectsTitle: 'Research & Projects',
    projectsSubtitle: 'Explore my open-source AI research projects, experiments, and intelligent systems.',
    viewOnGithub: 'View on GitHub',
    
    // Skills page
    skillsTitle: 'Technical Skills',
    skillsSubtitle: 'Technologies, frameworks, and methodologies I work with in my research.',
    skillsLangTitle: 'Programming Languages',
    skillsFrameworkTitle: 'Frameworks & Tools',
    skillsResearchTitle: 'Research & Methodologies',
    
    // Contact page
    contactTitle: 'Get in Touch',
    contactSubtitle: 'Interested in collaboration or have questions about my research? Let\'s connect.',
    contactIntro: 'I am always open to research collaborations, discussions about AI methodologies, and opportunities to contribute to meaningful projects.',
    contactGithub: 'Explore my repositories',
    contactEmail: 'Send me an email',
    formName: 'Your Name',
    formEmail: 'Your Email',
    formMessage: 'Your Message',
    formSubmit: 'Send Message',
    
    // Footer
    footerTagline: 'AI Researcher dedicated to advancing intelligent systems through open, reproducible research.',
    footerQuickLinks: 'Quick Links',
    footerConnect: 'Connect',
    footerRights: '© 2024 Mohammed Fadhel Al-Hagri. All rights reserved.'
  },
  ar: {
    // Navigation
    navHome: 'الرئيسية',
    navAbout: 'عني',
    navProjects: 'المشاريع',
    navSkills: 'المهارات',
    navContact: 'التواصل',
    
    // Home page
    heroSubtitle: 'باحث في الذكاء الاصطناعي والأتمتة',
    heroTitle: 'محمد فاضل الهجري',
    heroDescription: 'استكشاف آفاق الذكاء الاصطناعي من خلال البحث الدقيق والتجريب المبتكر والتطبيق العملي. متخصص في التعلم الآلي وأنظمة الأتمتة الذكية والحلول المعتمدة على الذكاء الاصطناعي.',
    heroBtnProjects: 'عرض الأبحاث',
    heroBtnGithub: 'حساب GitHub',
    
    // About page
    aboutTitle: 'نبذة عني',
    aboutSubtitle: 'باحث في الذكاء الاصطناعي ومتخصص في الأتمتة',
    aboutIntro: 'أنا باحث في الذكاء الاصطناعي مكرس لدفع حدود التعلم الآلي والأنظمة الذكية. يركز عملي على تطوير منهجيات تربط بين البحث النظري في الذكاء الاصطناعي والتطبيقات العملية المؤثرة.',
    aboutPhilosophy: 'تتمحور فلسفتي البحثية حول قابلية التكرار والشفافية والتعاون المفتوح. أؤمن بأن أهم التطورات في الذكاء الاصطناعي تظهر عندما تُشارك المعرفة بشكل مفتوح وتُوثق المنهجيات بدقة وتُصمم التجارب للتكرار.',
    
    // Focus areas
    focusAI: 'بحوث الذكاء الاصطناعي',
    focusML: 'التعلم الآلي',
    focusAutomation: 'أنظمة الأتمتة',
    focusData: 'تحليل البيانات',
    focusBots: 'الوكلاء الأذكياء',
    focusExperimental: 'الذكاء الاصطناعي التجريبي',
    
    // Projects page
    projectsTitle: 'الأبحاث والمشاريع',
    projectsSubtitle: 'استكشف مشاريعي البحثية مفتوحة المصدر في الذكاء الاصطناعي والتجارب والأنظمة الذكية.',
    viewOnGithub: 'عرض على GitHub',
    
    // Skills page
    skillsTitle: 'المهارات التقنية',
    skillsSubtitle: 'التقنيات والأطر والمنهجيات التي أستخدمها في أبحاثي.',
    skillsLangTitle: 'لغات البرمجة',
    skillsFrameworkTitle: 'الأطر والأدوات',
    skillsResearchTitle: 'البحث والمنهجيات',
    
    // Contact page
    contactTitle: 'تواصل معي',
    contactSubtitle: 'مهتم بالتعاون أو لديك أسئلة حول أبحاثي؟ دعنا نتواصل.',
    contactIntro: 'أنا دائماً منفتح على التعاون البحثي والنقاشات حول منهجيات الذكاء الاصطناعي وفرص المساهمة في مشاريع ذات معنى.',
    contactGithub: 'استكشف مستودعاتي',
    contactEmail: 'أرسل لي بريداً إلكترونياً',
    formName: 'اسمك',
    formEmail: 'بريدك الإلكتروني',
    formMessage: 'رسالتك',
    formSubmit: 'إرسال الرسالة',
    
    // Footer
    footerTagline: 'باحث في الذكاء الاصطناعي مكرس لتطوير الأنظمة الذكية من خلال البحث المفتوح والقابل للتكرار.',
    footerQuickLinks: 'روابط سريعة',
    footerConnect: 'تواصل',
    footerRights: '© 2024 محمد فاضل الهجري. جميع الحقوق محفوظة.'
  }
};

let currentLang = localStorage.getItem('lang') || 'en';

function initLanguageToggle() {
  // Set initial language
  setLanguage(currentLang);
  
  // Add click handlers to language buttons
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.dataset.lang;
      setLanguage(lang);
    });
  });
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  
  // Update active button states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  
  // Set document direction
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  
  // Translate all elements with data-translate attribute
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.dataset.translate;
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  // Translate placeholders
  document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
    const key = el.dataset.translatePlaceholder;
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
}

/* =============================================
   MOBILE NAVIGATION
   ============================================= */

function initMobileNav() {
  const hamburger = document.querySelector('.nav-hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
}

/* =============================================
   SCROLL ANIMATIONS
   ============================================= */

function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if (revealElements.length === 0) return;
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optionally unobserve after revealing
        // revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

/* =============================================
   SMOOTH SCROLL
   ============================================= */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

/* =============================================
   ACTIVE NAV LINK
   ============================================= */

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || 
        (currentPage === '' && href === 'index.html') ||
        (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* =============================================
   CONTACT FORM HANDLING
   ============================================= */

function handleContactForm() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // For GitHub Pages, we'll show a confirmation
      // In production, you'd send this to a backend or service
      alert(currentLang === 'ar' 
        ? 'شكراً لرسالتك! سأتواصل معك قريباً.' 
        : 'Thank you for your message! I will get back to you soon.');
      
      form.reset();
    });
  }
}

// Initialize contact form when DOM is ready
document.addEventListener('DOMContentLoaded', handleContactForm);
