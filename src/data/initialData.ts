import { Project, ExperienceItem, AchievementItem, SkillCategory } from '../types';

// ============================================================================
// BIRLAMCHI LOYIHALAR (4 ta sayt - foydalanuvchi so'ragan aniq matn va havolalar)
// ============================================================================
export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Project 1: UzStay sayti',
    titleEn: 'Project 1: UzStay Website',
    description: 'React, Tailwind CSS va interaktiv animatsiyalar yordamida yaratilgan moslashuvchan shaxsiy UzStay veb-sayti.',
    descriptionEn: 'Responsive personal UzStay website crafted with React, Tailwind CSS, and interactive animations.',
    longDescription: 'Foydalanuvchilar uchun qulay interfeys, Dark/Light rejim, ko\'p tilli qo\'llab-quvvatlash va zamonaviy xususiyatlarga ega UzStay veb-sayti.',
    longDescriptionEn: 'Full-featured UzStay platform with Dark/Light theme switching, multilingual support, and modern UI.',
    category: 'react',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Git', 'GitHub'],
    githubUrl: 'https://github.com/shirinrasulova',
    liveUrl: 'https://fancy-elf-e084b8.netlify.app/',
    featured: true,
    metrics: '100% Moslashuvchan & Tezkor',
    metricsEn: '100% Responsive & Fast',
    date: '2024',
    isCustom: true,
  },
  {
    id: 'proj-2',
    title: 'Project 2: ECO-Toshkent',
    titleEn: 'Project 2: ECO-Toshkent',
    description: 'Zamonaviy onlayn tabiatni muhofaza qilish',
    descriptionEn: 'Modern online environmental protection platform',
    longDescription: 'Tabiatni muhofaza qilish, ekologik xabardorlik va zamonaviy yashil tashabbuslar uchun mo\'ljallangan ECO-Toshkent veb-platformasi.',
    longDescriptionEn: 'ECO-Toshkent web platform dedicated to environmental conservation, awareness, and green initiatives.',
    category: 'nextjs',
    image: 'https://images.unsplash.com/photo-1556742049-0a67e55722c0?auto=format&fit=crop&w=1200&q=80',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'Git'],
    githubUrl: 'https://github.com/shirinrasulova',
    liveUrl: 'https://ecotoshkent.netlify.app/',
    featured: true,
    metrics: 'Ekologik platforma & Toza UI',
    metricsEn: 'Eco Platform & Clean UI',
    date: '2024',
    isCustom: true,
  },
  {
    id: 'proj-3',
    title: 'Project 3: MAHALLA.UZ',
    titleEn: 'Project 3: MAHALLA.UZ',
    description: 'mahallaga o\'nlayin murojat uchun loyiha',
    descriptionEn: 'Online citizen request and community application for Mahalla',
    longDescription: 'Fuqarolar uchun mahallaga onlayn murojaat qilish, muammolarni yuborish va tezkor aloqa o\'rnatish imkonini beruvchi platforma.',
    longDescriptionEn: 'Contemporary community web application featuring online request submission and real-time community engagement.',
    category: 'ai',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    tags: ['Next.js', 'Tailwind CSS', 'AI', 'JavaScript', 'GitHub'],
    githubUrl: 'https://github.com/shirinrasulova',
    liveUrl: 'https://stately-granita.netlify.app/',
    featured: true,
    metrics: 'Onlayn murojaat tizimi',
    metricsEn: 'Online Inquiry System',
    date: '2024',
    isCustom: true,
  },
  {
    id: 'proj-4',
    title: 'Project 4: ochiq biznes',
    titleEn: 'Project 4: Open Business Dashboard',
    description: 'Statistika va ma\'lumotlarni ko\'rsatuvchi interaktiv boshqaruv paneli — Diagrammalar va hisobotlar.',
    descriptionEn: 'Interactive analytics dashboard and business visualizer created with HTML5, CSS3, and JavaScript.',
    longDescription: 'Zamonaviy CSS Grid va Flexbox yordamida joylashtirilgan interaktiv dashboard. Turli hisobotlar, foydalanuvchi jadvallari va statistika grafikalarini o\'z ichiga oladi.',
    longDescriptionEn: 'Clean dashboard interface utilizing modern CSS Grid/Flexbox with dynamic charts, tables, and metric cards.',
    category: 'frontend',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub'],
    githubUrl: 'https://github.com/shirinrasulova',
    liveUrl: 'https://papaya-blini-eb16aa.netlify.app/',
    featured: false,
    metrics: 'Barcha ekranlarga moslashuvchan',
    metricsEn: 'Mobile & Desktop Ready',
    date: '2024',
    isCustom: true,
  }
];

// ============================================================================
// ISH TAJRIBASI (1 yillik amaliy tajriba)
// ============================================================================
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Frontend & React Dasturchi',
    roleEn: 'Frontend & React Developer',
    company: 'Mustaqil Dasturchilik & Frilans Loyihalar',
    companyUrl: 'https://github.com',
    period: '2024 - Hozirgacha',
    periodEn: '2024 - Present',
    location: 'Toshkent, O\'zbekiston (Masofaviy / Remote)',
    type: 'Full-time',
    current: true,
    description: [
      'HTML5, CSS3, JavaScript (ES6+), React va Next.js yordamida 4 ta to\'liq moslashuvchan (responsive) veb-sayt va ilovalarni noldan yaratish.',
      'Git va GitHub orqali kod versiyalarini boshqarish, repozitoriylarni tashkil etish va loyihalarni deploy qilish.',
      'Zamonaviy UI/UX talablariga mos, toza kodli va sun\'iy intellekt (AI) vositalaridan unumli foydalangan holda ishlab chiqish.',
    ],
    descriptionEn: [
      'Engineered 4 fully responsive web apps and websites from scratch using HTML5, CSS3, JavaScript, React, and Next.js.',
      'Utilizing Git and GitHub for version control, clean repository management, and automated continuous deployments.',
      'Applying modern UI/UX design standards and incorporating AI productivity tools into daily development workflows.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Git', 'GitHub', 'AI'],
  },
  {
    id: 'exp-2',
    role: 'Kichik Frontend Dasturchi (Junior Developer)',
    roleEn: 'Junior Frontend Developer & Trainee',
    company: 'Amaliy Dasturlash Kurslari & Loyihalar',
    companyUrl: 'https://github.com',
    period: '2023 - 2024',
    periodEn: '2023 - 2024',
    location: 'Toshkent, O\'zbekiston',
    type: 'Amaliyot',
    current: false,
    description: [
      'HTML va CSS yordamida turli murakkablikdagi maketlarni veb-sahifaga aylantirish (pixel-perfect markup).',
      'JavaScript orqali interaktiv elementlar, formalarni tekshirish (validation) va API ma\'lumotlarini ulash.',
      'React asoslari, komponentlar tuzilishi, useState va useEffect hooklarini amaliyotda mustahkamlash.',
    ],
    descriptionEn: [
      'Converted Figma/PSD templates into semantic HTML5 and responsive CSS3 markup.',
      'Implemented interactive JavaScript logic, client-side form validations, and asynchronous API calls.',
      'Mastered React fundamentals, component lifecycle, hooks (useState, useEffect), and state management.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Tailwind CSS'],
  }
];

// ============================================================================
// YUTUQLAR VA SERTIFIKATLAR
// ============================================================================
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Frontend Web Development Sertifikati',
    titleEn: 'Frontend Web Development Certificate',
    issuer: 'IT Academy / Professional Kurs',
    year: '2024',
    description: 'HTML, CSS, JavaScript va React bo\'yicha to\'liq o\'quv dasturini muvaffaqiyatli tamomlaganlik uchun sertifikat.',
    descriptionEn: 'Certificate for completing comprehensive curriculum in HTML, CSS, JavaScript, and React development.',
    badge: 'Sertifikat',
  },
  {
    id: 'ach-2',
    title: '4 ta Mustaqil Veb-Loyihalar Muallifi',
    titleEn: 'Built 4 Full Web Projects',
    issuer: 'GitHub Portfolio',
    year: '2024',
    description: 'Portfolio, e-commerce, dashboard va AI landing page yo\'nalishidagi 4 ta mustaqil loyihani yaratib, deploy qilganlik.',
    descriptionEn: 'Successfully built and deployed 4 production-ready web applications across diverse domains.',
    badge: 'Amaliyot',
  },
  {
    id: 'ach-3',
    title: 'Git & GitHub Version Control Mutaxassisi',
    titleEn: 'Git & GitHub Version Control',
    issuer: 'GitHub Community',
    year: '2024',
    description: 'Jamoaviy ishlash, branching, pull requestlar va toza kod repozitoriyalarini yuritish ko\'nikmasi.',
    descriptionEn: 'Proficient in Git version control, branch workflows, pull requests, and repository maintenance.',
    badge: 'Ko\'nikma',
  },
  {
    id: 'ach-4',
    title: 'Sun\'iy Intellekt (AI) Vositalaridan Foydalanish',
    titleEn: 'AI-Powered Development & Prompting',
    issuer: 'Modern Tech Practices',
    year: '2024',
    description: 'Kod yozish, tahlil qilish va muammolarni tezkor hal qilishda zamonaviy AI vositalarini muvaffaqiyatli qo\'llash.',
    descriptionEn: 'Leveraging AI tools and prompt engineering to accelerate web development and problem resolution.',
    badge: 'AI Mutaxassis',
  }
];

// ============================================================================
// KO'NIKMALAR RO'YXATI (Faqat foydalanuvchi biladigan texnologiyalar)
// HTML, CSS, JAVASCRIPT, GIT, GITHUB, REACT, NEXT, AI
// ============================================================================
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Asosiy Frontend & Dasturlash',
    nameEn: 'Core Frontend & Programming',
    skills: [
      { name: 'HTML / HTML5', level: 95, experience: '1 yil', description: 'Semantik teglar, formalari, accessibility va toza tuzilma' },
      { name: 'CSS / CSS3 & Tailwind', level: 92, experience: '1 yil', description: 'Flexbox, Grid, moslashuvchan dizayn (Responsive), animatsiyalar' },
      { name: 'JavaScript (ES6+)', level: 88, experience: '1 yil', description: 'DOM, funksiyalar, massiv metodlari, Async/Await, Fetch API' },
    ]
  },
  {
    name: 'Freymvorklar & Kutubxonalar',
    nameEn: 'Frameworks & Libraries',
    skills: [
      { name: 'React (React.js)', level: 90, experience: '1 yil', description: 'Komponentlar, Hooks (useState, useEffect, useContext), Props, Router' },
      { name: 'Next.js', level: 82, experience: '1 yil', description: 'App Router, Server & Client komponentlar, SSR/SSG asoslari' },
    ]
  },
  {
    name: 'Versiyalar Nazorati & Vositalar',
    nameEn: 'Version Control & Tools',
    skills: [
      { name: 'Git', level: 88, experience: '1 yil', description: 'Versiyalar nazorati, commit, branch, merge, rebase asoslari' },
      { name: 'GitHub', level: 90, experience: '1 yil', description: 'Repozitoriylar, Pull Requests, GitHub Pages, loyiha boshqaruvi' },
    ]
  },
  {
    name: 'Sun\'iy Intellekt & Zamonaviy Yondashuv',
    nameEn: 'AI & Modern Capabilities',
    skills: [
      { name: 'AI (Sun\'iy Intellekt)', level: 85, experience: '1 yil', description: 'Prompt Engineering, AI vositalari (ChatGPT, Gemini) va kod tezlashtirish' },
      { name: 'Responsive Veb Dizayn', level: 95, experience: '1 yil', description: 'Mobil, planshet va kompyuter ekranlariga 100% moslashuvchanlik' },
    ]
  }
];

// ============================================================================
// SHAXSIY MA'LUMOTLAR (Profile Info)
// ============================================================================
export const PROFILE_INFO = {
  name: 'Shirin Rasulova',
  titleUz: 'Frontend & React Dasturchi',
  titleEn: 'Frontend & React Developer',
  taglineUz: 'HTML, CSS, JavaScript, React, Next.js va AI vositalari yordamida zamonaviy veb-saytlar yarataman.',
  taglineEn: 'Building responsive, fast, and modern web applications with HTML, CSS, JavaScript, React, Next.js, and AI.',
  bioUz: '1 yillik amaliy tajribaga ega bo\'lgan ishtiyoqli Frontend & React dasturchiman. HTML, CSS, JavaScript, Git, GitHub, React va Next.js yordamida zamonaviy, tezkor va foydalanuvchilar uchun qulay veb-saytlar yarataman. Hozirgacha 4 ta mustaqil loyiha ishlab chiqqanman. Har kuni yangi bilimlar va sun\'iy intellekt (AI) texnologiyalarini o\'rganishga intilaman.',
  bioEn: 'Passionate Frontend & React developer with 1 year of practical experience. Skilled in HTML, CSS, JavaScript, Git, GitHub, React, Next.js, and AI tools. Developed 4 independent websites with clean UI and high performance.',
  location: 'Toshkent, O\'zbekiston',
  email: 'shirinrasulova5@gmail.com',
  phone: '+998 90 123 45 67',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  telegram: 'https://t.me/shirin_dev',
  twitter: 'https://twitter.com',
  stats: {
    yearsExp: '1 yil',
    projectsCompleted: '4 ta',
    satisfiedClients: '100%',
    codeCommits: '350+',
  }
};
