// ===== 1) الوضع الليلي =====
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  html.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// ===== 2) صورة البروفايل (jpg ثم png ثم أفاتار) =====
const profileImg = document.getElementById('profile-img');
if (profileImg) {
  profileImg.onerror = function () {
    if (!this.dataset.triedPng) {
      this.dataset.triedPng = '1';
      this.src = 'profile.png';
    } else {
      this.onerror = null;
      this.src = 'https://ui-avatars.com/api/?name=Mohamed+Naguib&size=220&background=0284c7&color=fff&bold=true';
    }
  };
}

// ===== 3) تبديل اللغة =====
const langToggle = document.getElementById('lang-toggle');

const translations = {
  ar: {
    name: "محمد نجيب إسماعيل علي",
    jobTitle: "System Administrator | IT Specialist",
    location: "القاهرة، مصر",
    emailBtn: "إيميل",
    contactBtn: "تواصل معي",
    summaryTitle: "نبذة مهنية",
    summaryText: "متخصص تقنية معلومات محترف بخبرة تزيد عن 10 سنوات في إدارة الأنظمة وأمن الشبكات والدعم الفني. خبرة مثبتة في إدارة بيئات Windows Server وActive Directory وAzure، بالإضافة إلى خبرة عملية مع أنظمة ERP (SAP Business One وMicrosoft RMS). خلفية قوية في أمن البنية التحتية وإدارة الجدر النارية (Sophos وCyberoam) وأنظمة المراقبة. ملتزم بضمان أمان البيانات وتقديم دعم عالي الجودة للمستخدمين.",
    targetLabel: "الهدف الوظيفي:",
    targetText: "System Administrator / IT Specialist — إدارة بنية تحتية آمنة وفعالة ودعم أعمال المؤسسة.",
    compTitle: "الكفاءات الأساسية",
    skillsTitle: "المهارات التقنية",
    expTitle: "الخبرات العملية",
    present: "الحاضر",
    exp1Desc: "النفط والغاز / الأغذية والمشروبات | مصر والسعودية",
    exp1_1: "إدارة وصيانة البنية التحتية لتقنية المعلومات (خوادم، شبكات، أجهزة مستخدمين).",
    exp1_2: "تثبيت وتكوين واستكشاف أعطال Windows Server وActive Directory.",
    exp1_3: "مراقبة أداء الأنظمة والأمن والنسخ الاحتياطي وتطبيق التحديثات.",
    exp1_4: "إدارة حسابات المستخدمين والصلاحيات والتحكم في الوصول.",
    exp1_5: "تكوين الجدر النارية ومكافح الفيروسات وأدوات أمن الشبكة.",
    exp1_6: "التنسيق مع الموردين ومقدمي الخدمات للشراء والدعم الفني.",
    exp2Desc: "الصناعات الغذائية والمياه | مصر",
    exp2_1: "تقديم الدعم الفني من المستوى الأول والثاني للمستخدمين.",
    exp2_2: "إدارة Windows Server 2019 وActive Directory وبيئات Azure.",
    exp2_3: "صيانة ونسخ احتياطي للخوادم الداخلية وضمان جاهزية استعادة البيانات.",
    exp2_4: "إدارة أنظمة ERP (SAP / Microsoft RMS) ودعم الوحدات المرتبطة.",
    exp2_5: "تكوين الجدر النارية (Cyberoam / Sophos X) وتطبيق أفضل ممارسات الأمن.",
    exp2_6: "إدارة أنظمة المراقبة والاتصالات والشبكات وتخطيط السعة.",
    exp3Desc: "مصر",
    exp3_1: "تدريب المستخدمين وإدارة الأنظمة ودعمهم في حل المشكلات.",
    exp3_2: "إدارة أنظمة ERP Next وSAP Business One.",
    exp3_3: "العمل على وحدات البيانات الأساسية والإنتاج والمبيعات.",
    projectsTitle: "المشاريع البارزة",
    proj1Title: "تأمين البنية التحتية للشبكة",
    proj1Desc: "تكوين وإدارة جدر نارية Sophos وCyberoam وتطبيق سياسات الحماية عبر المؤسسات.",
    proj2Title: "ترقية وإدارة بيئات الخوادم",
    proj2Desc: "إدارة Windows Server 2019 وActive Directory وAzure مع خطط النسخ الاحتياطي والتعافي.",
    proj3Title: "تطبيق ودعم أنظمة ERP",
    proj3Desc: "دعم وتشغيل SAP Business One وMicrosoft RMS وERP Next عبر وحدات الإنتاج والمبيعات.",
    galleryTitle: "معرض البنية التحتية والتقنية",
    testimonialsTitle: "آراء وتوصيات",
    test1: "دعم فني سريع ودقيق، وتأمين كامل لبيئة العمل والشبكة الداخلية.",
    test2: "خبرة قوية في إدارة الخوادم وأنظمة ERP وتنظيم العمل التقني اليومي.",
    certsTitle: "الشهادات وروابط التوثيق",
    eduTitle: "التعليم",
    eduDegree: "بكالوريوس نظم المعلومات",
    eduUni: "معهد الدراسات العليا، جامعة عين شمس (2017)",
    eduProj: "مصر",
    personalTitle: "معلومات شخصية ولغات",
    langLabel: "اللغات:",
    langVal: "العربية (اللغة الأم) · الإنجليزية (جيد جداً)",
    milLabel: "الخدمة العسكرية:",
    milVal: "أدى الخدمة (2018 – 2019)",
    contactTitle: "تواصل معي",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formMsg: "الرسالة",
    formSend: "إرسال"
  },
  en: {
    name: "Mohamed Naguib Ismail Ali",
    jobTitle: "System Administrator | IT Specialist",
    location: "Cairo, Egypt",
    emailBtn: "Email",
    contactBtn: "Contact Me",
    summaryTitle: "Professional Summary",
    summaryText: "Dedicated IT Professional with over 10 years of experience in system administration, network security, and technical support. Proven expertise in managing Windows Server environments, Active Directory, and Azure, alongside hands-on experience with ERP systems (SAP Business One, Microsoft RMS). Strong background in infrastructure security, including firewall management (Sophos, Cyberoam) and surveillance systems.",
    targetLabel: "Target Role:",
    targetText: "System Administrator / IT Specialist — maintaining secure, high-performance IT infrastructure and supporting business operations.",
    compTitle: "Core Competencies",
    skillsTitle: "Technical Skills",
    expTitle: "Professional Experience",
    present: "Present",
    exp1Desc: "Oil & Gas / Food & Beverages | Egypt & KSA",
    exp1_1: "Manage and maintain the company's IT infrastructure, including servers, networks, and end-user devices.",
    exp1_2: "Install, configure, and troubleshoot Windows Server environments and Active Directory services.",
    exp1_3: "Monitor system performance, security, and backups, and apply necessary updates and patches.",
    exp1_4: "Manage user accounts, permissions, and access control across internal systems.",
    exp1_5: "Configure and maintain firewalls, antivirus, and network security tools.",
    exp1_6: "Coordinate with vendors and service providers for procurement and technical support.",
    exp2Desc: "Food & Water Industries | Egypt",
    exp2_1: "Provide first- and second-level technical support to end users across the organization.",
    exp2_2: "Windows Server 2019 administration, Active Directory, and Azure environments.",
    exp2_3: "Maintain and back up internal servers and ensure data recovery readiness.",
    exp2_4: "Manage ERP systems (SAP / Microsoft RMS) and support related business modules.",
    exp2_5: "Configure and maintain firewalls (Cyberoam / Sophos X) and apply security best practices.",
    exp2_6: "Manage telecommunication systems, network connectivity, and capacity planning.",
    exp3Desc: "Egypt",
    exp3_1: "Training users, managing systems, and supporting users to resolve issues.",
    exp3_2: "Managed ERP Next and SAP Business One systems.",
    exp3_3: "Worked on Master Data, Production, and Sales modules.",
    projectsTitle: "Key Projects",
    proj1Title: "Network Infrastructure Security",
    proj1Desc: "Configured and managed Sophos and Cyberoam firewalls, applying enterprise-wide security policies.",
    proj2Title: "Server Environment Management",
    proj2Desc: "Managed Windows Server 2019, Active Directory, and Azure with robust backup and recovery plans.",
    proj3Title: "ERP Systems Implementation",
    proj3Desc: "Supported SAP Business One, Microsoft RMS, and ERP Next across production and sales modules.",
    galleryTitle: "Infrastructure & Tech Showcase",
    testimonialsTitle: "Testimonials",
    test1: "Fast and accurate technical support, with full security for the internal network and work environment.",
    test2: "Strong expertise in server administration, ERP systems, and daily technical operations.",
    certsTitle: "Certifications & Verification",
    eduTitle: "Education",
    eduDegree: "Bachelor of Information Systems",
    eduUni: "Institute of Advanced Studies, Ain Shams University (2017)",
    eduProj: "Egypt",
    personalTitle: "Personal Info & Languages",
    langLabel: "Languages:",
    langVal: "Arabic (Native) · English (Very Good)",
    milLabel: "Military Service:",
    milVal: "Serviced (2018 – 2019)",
    contactTitle: "Contact Me",
    formName: "Name",
    formEmail: "Email",
    formMsg: "Message",
    formSend: "Send"
  }
};

let currentLang = localStorage.getItem('lang') || 'ar';

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langToggle.textContent = lang === 'ar' ? '🌐 EN' : '🌐 AR';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  localStorage.setItem('lang', lang);
}

applyLanguage(currentLang);
langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

// ===== 4) شريط تقدم القراءة =====
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  progressBar.style.width = ((scrollTop / height) * 100) + '%';
});

// ===== 5) أنيميشن المهارات =====
const bars = document.querySelectorAll('.progress-bar[data-width]');
const barObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width + '%';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach(bar => barObserver.observe(bar));

// ===== 6) ظهور الأقسام =====
const sections = document.querySelectorAll('.section, .hero');
sections.forEach(sec => {
  sec.style.opacity = '0';
  sec.style.transform = 'translateY(25px)';
  sec.style.transition = 'opacity .6s ease, transform .6s ease';
});

const sectionObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
sections.forEach(sec => sectionObserver.observe(sec));

// ===== 7) تأثير 3D Tilt =====
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -4;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== 8) زر PDF =====
document.getElementById('download-pdf').addEventListener('click', () => window.print());

// ===== 9) الجاليري =====
const track = document.getElementById('carousel-track');
const prevBtn = document.getElementById('carousel-prev');
const nextBtn = document.getElementById('carousel-next');

if (track && prevBtn && nextBtn) {
  const getStep = () => {
    const slide = track.querySelector('.carousel-slide');
    return slide ? slide.offsetWidth + 16 : 300;
  };
  const scrollDirection = () => (document.documentElement.dir === 'rtl' ? -1 : 1);

  nextBtn.addEventListener('click', () => track.scrollBy({ left: getStep() * scrollDirection(), behavior: 'smooth' }));
  prevBtn.addEventListener('click', () => track.scrollBy({ left: -getStep() * scrollDirection(), behavior: 'smooth' }));

  let autoPlay = setInterval(() => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const atEnd = Math.abs(track.scrollLeft) >= maxScroll - 10;
    if (atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
    else track.scrollBy({ left: getStep() * scrollDirection(), behavior: 'smooth' });
  }, 4500);

  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const atEnd = Math.abs(track.scrollLeft) >= maxScroll - 10;
      if (atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
      else track.scrollBy({ left: getStep() * scrollDirection(), behavior: 'smooth' });
    }, 4500);
  });
}

// ===== 10) شهادات صديقك الـ 24 مع الصور المحلية =====
const localImages = {
  "CCNA: Introduction to Networks": "ccna-introduction-to-networks.png",
  "Create Digital Content, Communicate & Collaborate Online": "create-digital-content-communicate-and-collaborate-.png",
  "Creating Compelling Reports": "creating-compelling-reports.png",
  "Digital Awareness": "digital-awareness.png",
  "Ethical Hacker": "ethical-hacker.png",
  "Find Insights with AI": "find-insights-with-ai.png",
  "Introduction to Packet Tracer": "Intro2PT.png",
  "Introduction to Greenhouse Gas Accounting for IT": "introduction-to-greenhouse-gas-accounting-for-it.png",
  "Introduction to Modern AI": "introduction-to-modern-ai.png",
  "IT Customer Support Basics": "it-customer-support-basics.png",
  "JavaScript Essentials 1": "javascript-essentials-1.png",
  "Learn with AI": "learn-with-ai.png",
  "Managing a Business Venture": "managing-a-business-venture.png",
  "Networking Basics": "networking-basics.png",
  "Network Technician Career Path": "network-technician-career-path.png",
  "Operating Systems Basics": "operating-systems-basics.png",
  "Prompt Like an Engineer": "prompt-like-an-engineer.png"
};

const badgesData = [
  { title: "Build Your Resume With AI", id: "36e4b1e3-b068-4b0a-973e-77669c6a7005", color: "purple" },
  { title: "CCNA: Introduction to Networks", id: "a2b032cb-38e6-48b5-a15a-5500f79eb8e3", color: "blue" },
  { title: "Create Digital Content, Communicate & Collaborate Online", id: "95304e25-15da-4772-a338-824f55b1095e", color: "blue" },
  { title: "Cyber Threat Management", id: "bcc5b2d2-dfbf-4a3d-a830-a304b3eedd84", color: "green" },
  { title: "Digital Awareness", id: "8fc478c4-1f0c-4816-aa94-ea21b699e47e", color: "purple" },
  { title: "Digital Safety and Security Awareness", id: "1af1ac81-1850-43ac-a4e9-1e0352a9e900", color: "purple" },
  { title: "Endpoint Security", id: "3b363e5b-b664-4d65-b64f-57beec8c2684", color: "green" },
  { title: "Ethical Hacker", id: "84a2e01a-09c5-4623-a8ce-dca8b6821ff8", color: "green" },
  { title: "Find Insights with AI", id: "eab7b82b-632e-4acd-a571-a599600f4b3f", color: "green" },
  { title: "Introduction to Data Science", id: "4b350825-babe-4509-9582-d774ff0b7d72", color: "green" },
  { title: "Introduction to IoT", id: "3dd19bbe-d59c-4961-a22c-d0f93a755a5e", color: "blue" },
  { title: "Introduction to Modern AI", id: "1488c854-11ed-4423-8ce7-14d2a8c52d7f", color: "green" },
  { title: "IT Customer Support Basics", id: "0f608dc8-eeaa-44f5-adce-b0f0904504d7", color: "blue" },
  { title: "JavaScript Essentials 1", id: "285cdc62-d5a6-4c85-a781-1a3731df4267", color: "blue" },
  { title: "Learn with AI", id: "5404699c-f0e9-42ef-afb3-b6e8e41358d3", color: "green" },
  { title: "Linux I", id: "01fbbdf4-89f2-4bfe-bd36-1a828fd182a8", color: "purple" },
  { title: "Linux II", id: "41c79e08-5309-479f-9d86-922a97805a91", color: "purple" },
  { title: "Managing a Business Venture", id: "f0eebc86-d052-40e5-b048-8bbb4686b889", color: "purple" },
  { title: "Network Defense", id: "99ee7007-fa95-49bb-9f54-6428b0506822", color: "green" },
  { title: "Networking Basics", id: "238da23c-17d9-467f-bd9b-fb45e6dfa965", color: "green" },
  { title: "Operating Systems Basics", id: "50dcec9e-9680-404d-baad-66405a7393bf", color: "blue" },
  { title: "Operating Systems Support", id: "e745afd2-5f1d-4b7b-ba63-ae7c8adfcbd7", color: "blue" },
  { title: "Prompt Like an Engineer", id: "802b8260-8cae-4688-ad43-f22e03bf3e10", color: "green" },
  { title: "Security and Connectivity Support", id: "4233c557-2a8f-4533-ba2e-4a500ec2fa68", color: "green" }
];

const badgesContainer = document.getElementById('badges-container');

badgesData.forEach(b => {
  const url = `https://www.credly.com/badges/${b.id}/public_url`;
  const card = document.createElement('a');
  card.href = url;
  card.target = '_blank';
  card.rel = 'noopener';
  card.className = 'badge-card';

  const localFile = localImages[b.title];

  if (localFile) {
    const img = document.createElement('img');
    img.className = 'badge-img';
    img.alt = b.title;
    img.src = localFile;
    img.onerror = () => {
      img.outerHTML = '<div class="fallback-icon">✔</div>';
    };
    card.appendChild(img);
  } else {
    const fallback = document.createElement('div');
    fallback.className = 'fallback-icon';
    fallback.textContent = '✔';
    card.appendChild(fallback);
  }

  const info = document.createElement('div');
  info.className = 'badge-info';
  info.innerHTML = `
    <span class="badge-top ${b.color}">Verified</span>
    <div class="badge-title">${b.title}</div>
  `;

  card.appendChild(info);
  badgesContainer.appendChild(card);
});

// ===== 11) نموذج التواصل =====
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const response = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
      statusEl.textContent = currentLang === 'ar' ? '✅ تم الإرسال بنجاح!' : '✅ Sent successfully!';
      statusEl.style.color = '#10b981';
      form.reset();
    } else {
      statusEl.textContent = currentLang === 'ar' ? '❌ فشل الإرسال، حاول مرة أخرى.' : '❌ Failed to send, try again.';
      statusEl.style.color = '#ef4444';
    }
  });
}
