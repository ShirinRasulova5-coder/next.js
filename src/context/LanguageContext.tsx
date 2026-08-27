import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';

// ============================================================================
// TIL VA TARJIMALAR KONTEKSTI (Language Context)
// ============================================================================
interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  uz: {
    // Navigatsiya (Header)
    'nav.home': 'Bosh sahifa',
    'nav.about': 'Men haqimda',
    'nav.projects': 'Loyihalarim (4 ta)',
    'nav.skills': 'Ko\'nikmalarim',
    'nav.experience': 'Tajribam (1 yil)',
    'nav.contact': 'Bog\'lanish',
    'nav.uploadProject': '+ Loyiha qo\'shish',
    'nav.downloadCV': 'Rezyume (CV)',
    'nav.availableForHire': 'Yangi loyihalar uchun ochiq',

    // Bosh sahifa (Hero)
    'hero.badge': 'Frontend & React Dasturchi',
    'hero.greeting': 'Salom, men',
    'hero.headlinePrefix': 'Men',
    'hero.headlineSuffix': 'yarataman',
    'hero.viewProjects': 'Mening 4 ta Loyiham',
    'hero.uploadNew': '+ O\'z Loyihangizni Qo\'shish',
    'hero.contactMe': 'Men bilan bog\'lanish',
    'hero.techStack': 'Men biladigan asosiy texnologiyalar:',
    'hero.yearsExp': 'Yillik tajribam',
    'hero.completedProjects': 'Yaratgan saytlarim',
    'hero.happyClients': 'Ishga ishtiyoq',
    'hero.codeCommits': 'GitHub Commitlar',

    // Men haqimda (About)
    'about.title': '1 Yillik Tajriba & Men Haqimda',
    'about.subtitle': 'HTML, CSS, JavaScript, Git, GitHub, React, Next.js va AI vositalarida zamonaviy saytlar yaratish',
    'about.storyTitle': 'Mening dasturchilik yo\'lim',
    'about.principlesTitle': 'Ishdagi asosiy maqsad va tamoyillarim',
    'about.principle1Title': 'Toza va Semantik Kod',
    'about.principle1Desc': 'HTML5 va CSS3 standartlariga to\'liq mos, tushunarli va chiroyli kod yozish.',
    'about.principle2Title': 'Tezkorlik & Responsive Dizayn',
    'about.principle2Desc': 'Barcha telefon, planshet va kompyuter ekranlariga 100% mos keluvchi silliq interfeys.',
    'about.principle3Title': 'Doimiy O\'rganish & AI integratsiyasi',
    'about.principle3Desc': 'React, Next.js va zamonaviy AI imkoniyatlaridan unumli foydalanib o\'sish.',
    'about.statsHighlight': 'Asosiy natijalar',
    'about.viewResume': 'Rezyumeni Ko\'rish (CV)',

    // Loyihalar bo'limi (Projects)
    'projects.title': 'Bajarilgan Loyihalar & Ishlarim',
    'projects.subtitle': 'O\'zingiz yaratgan saytlarni osongina kiriting, tahrirlang yoki yangisini qo\'shing (Hozircha 4 ta)',
    'projects.uploadBtn': '+ O\'z Loyihangizni Qo\'shish',
    'projects.filterAll': 'Barcha Loyihalar',
    'projects.filterReact': 'React Loyihalar',
    'projects.filterNextjs': 'Next.js Loyihalar',
    'projects.filterFrontend': 'JavaScript / DOM',
    'projects.filterHtmlcss': 'HTML & CSS',
    'projects.filterAi': 'AI Loyihalar',
    'projects.searchPlaceholder': 'Loyiha nomi yoki texnologiya (React, JS, HTML)...',
    'projects.sortBy': 'Saralash',
    'projects.sortNewest': 'Eng yangi',
    'projects.sortFeatured': 'Saralanganlar',
    'projects.liveDemo': 'Saytni ko\'rish (Live Demo)',
    'projects.sourceCode': 'Kod (GitHub)',
    'projects.viewDetails': 'Batafsil ko\'rish',
    'projects.editBtn': 'Tahrirlash',
    'projects.customBadge': 'Sizning loyihangiz',
    'projects.noResults': 'Loyiha topilmadi',
    'projects.noResultsDesc': 'Qidiruvni o\'zgartiring yoki yangi o\'z loyihangizni qo\'shing!',

    // Loyiha yuklash / tahrirlash modali (Upload/Edit Modal)
    'upload.modalTitle': 'Loyihangizni Kiritish / Tahrirlash',
    'upload.modalSubtitle': 'Sayt nomi, rasm, tavsif, GitHub va jonli demo havolasini kiriting',
    'upload.fieldTitle': 'Loyiha nomi *',
    'upload.fieldCategory': 'Kategoriya *',
    'upload.fieldDesc': 'Qisqacha tavsif *',
    'upload.fieldLongDesc': 'Batafsil tavsif (ixtiyoriy)',
    'upload.fieldTags': 'Texnologiyalar (vergul bilan ajrating: masalan, React, Tailwind, JS) *',
    'upload.fieldImage': 'Loyiha rasmi (fayl yuklash yoki URL) *',
    'upload.uploadImageFile': 'Kompyuterdan rasm yuklash (JPG, PNG, WebP)',
    'upload.orImageUrl': 'Yoki rasm URL manzilini yozing:',
    'upload.choosePreset': 'Yoki tayyor shablon rasmlardan birini tanlang:',
    'upload.fieldLiveUrl': 'Jonli sayt havolasi (Live Demo URL)',
    'upload.fieldGithubUrl': 'GitHub kod havolasi (GitHub URL)',
    'upload.fieldMetrics': 'Yutuq yoki natija (masalan: 100% Responsive, Tezkor)',
    'upload.fieldFeatured': 'Asosiy saralangan loyiha qilib belgilash',
    'upload.submitBtn': 'Loyihani Saqlash',
    'upload.cancelBtn': 'Bekor qilish',
    'upload.success': 'Loyiha muvaffaqiyatli saqlandi!',

    // Ko'nikmalar (Skills)
    'skills.title': 'Men Biladigan Texnologiyalar & Ko\'nikmalar',
    'skills.subtitle': 'HTML, CSS, JavaScript, Git, GitHub, React, Next.js va Sun\'iy Intellekt (AI) texnologiyalari',
    'skills.proficiency': 'Daraja',
    'skills.experience': 'Tajriba',

    // Tajriba & Yutuqlar (Experience)
    'experience.title': '1 Yillik Amaliy Tajriba & Yutuqlarim',
    'experience.subtitle': 'Dasturlash sohasidagi amaliyot, yaratilgan saytlar va egallangan bilimlar',
    'experience.tabWork': 'Amaliy Faoliyat',
    'experience.tabAchievements': 'Sertifikatlar & Yutuqlar',
    'experience.present': 'Hozirgi vaqtgacha',

    // Aloqa (Contact)
    'contact.title': 'Men Bilan Bog\'lanish',
    'contact.subtitle': 'Yangi loyiha, ish takliflari yoki savollar bo\'yicha xabar qoldiring',
    'contact.formTitle': 'Xabar yuborish formasi',
    'contact.nameLabel': 'Ismingiz *',
    'contact.namePlaceholder': 'Ismingizni kiriting...',
    'contact.emailLabel': 'Elektron pochta *',
    'contact.emailPlaceholder': 'shirinrasulova5@gmail.com',
    'contact.projectTypeLabel': 'Loyiha yo\'nalishi *',
    'contact.typeFullstack': 'React / Next.js Veb-sayt',
    'contact.typeFrontend': 'Frontend UI/UX Yaratish',
    'contact.typeBackend': 'HTML / CSS Moslashuvchan Sayt',
    'contact.typeMobile': 'AI integratsiyali sayt',
    'contact.typeConsult': 'Hamkorlik / Ish taklifi',
    'contact.budgetLabel': 'Taxminiy byudjet',
    'contact.messageLabel': 'Xabaringiz *',
    'contact.messagePlaceholder': 'Loyiha haqida batafsil yozing...',
    'contact.sendBtn': 'Xabarni Yuborish',
    'contact.sending': 'Yuborilmoqda...',
    'contact.successMessage': 'Rahmat! Xabaringiz yuborildi. Tez orada bog\'lanaman!',
    'contact.directContact': 'To\'g\'ridan-to\'g\'ri aloqa',
    'contact.location': 'Joylashuv',
    'contact.copyEmail': 'Nusxa olish',
    'contact.copied': 'Nusxa olindi!',

    // Footer
    'footer.rights': 'Barcha huquqlar himoyalangan.',
    'footer.madeWith': 'React, Tailwind CSS va zamonaviy texnologiyalar bilan yaratilgan.'
  },
  en: {
    // Navigation (Header)
    'nav.home': 'Home',
    'nav.about': 'About Me',
    'nav.projects': 'My Projects (4)',
    'nav.skills': 'My Skills',
    'nav.experience': 'Experience (1 Year)',
    'nav.contact': 'Contact',
    'nav.uploadProject': '+ Add Project',
    'nav.downloadCV': 'Resume (CV)',
    'nav.availableForHire': 'Available for new projects',

    // Hero Section
    'hero.badge': 'Frontend & React Developer',
    'hero.greeting': 'Hi, I am',
    'hero.headlinePrefix': 'I build',
    'hero.headlineSuffix': 'experiences',
    'hero.viewProjects': 'Explore 4 Projects',
    'hero.uploadNew': '+ Add Your Own Project',
    'hero.contactMe': 'Contact Me',
    'hero.techStack': 'Core Technologies I Master:',
    'hero.yearsExp': 'Experience',
    'hero.completedProjects': 'Websites Built',
    'hero.happyClients': 'Dedication',
    'hero.codeCommits': 'GitHub Commits',

    // About Section
    'about.title': '1 Year Experience & About Me',
    'about.subtitle': 'Building modern websites with HTML, CSS, JavaScript, Git, GitHub, React, Next.js, and AI',
    'about.storyTitle': 'My Development Journey',
    'about.principlesTitle': 'My Core Engineering Principles',
    'about.principle1Title': 'Clean & Semantic Code',
    'about.principle1Desc': 'Adhering to HTML5 and CSS3 semantic standards with clean, readable code.',
    'about.principle2Title': 'Speed & Responsive Design',
    'about.principle2Desc': '100% responsive user interfaces tailored for mobile, tablet, and desktop screens.',
    'about.principle3Title': 'Continuous Learning & AI Integration',
    'about.principle3Desc': 'Leveraging React, Next.js, and modern AI productivity tools to deliver high value.',
    'about.statsHighlight': 'Key Highlights',
    'about.viewResume': 'View Resume (CV)',

    // Projects Section
    'projects.title': 'Featured Projects & Creations',
    'projects.subtitle': 'Easily add, edit, or customize your 4 websites to showcase your real work',
    'projects.uploadBtn': '+ Add Your Project',
    'projects.filterAll': 'All Projects',
    'projects.filterReact': 'React Projects',
    'projects.filterNextjs': 'Next.js Projects',
    'projects.filterFrontend': 'JavaScript / DOM',
    'projects.filterHtmlcss': 'HTML & CSS',
    'projects.filterAi': 'AI Projects',
    'projects.searchPlaceholder': 'Search by name or technology (React, JS, HTML)...',
    'projects.sortBy': 'Sort by',
    'projects.sortNewest': 'Newest first',
    'projects.sortFeatured': 'Featured first',
    'projects.liveDemo': 'Live Demo',
    'projects.sourceCode': 'Source Code (GitHub)',
    'projects.viewDetails': 'View Details',
    'projects.editBtn': 'Edit',
    'projects.customBadge': 'Your Project',
    'projects.noResults': 'No projects found',
    'projects.noResultsDesc': 'Try another search or add your own project!',

    // Project Upload / Edit Modal
    'upload.modalTitle': 'Enter / Edit Your Project',
    'upload.modalSubtitle': 'Set the title, image, description, GitHub, and Live Demo links',
    'upload.fieldTitle': 'Project Title *',
    'upload.fieldCategory': 'Category *',
    'upload.fieldDesc': 'Short Description *',
    'upload.fieldLongDesc': 'Detailed Description (optional)',
    'upload.fieldTags': 'Technologies (comma-separated: e.g., React, Tailwind, JS) *',
    'upload.fieldImage': 'Cover Image (upload file or paste URL) *',
    'upload.uploadImageFile': 'Upload image file from device (JPG, PNG, WebP)',
    'upload.orImageUrl': 'Or enter image URL:',
    'upload.choosePreset': 'Or choose from high-res templates:',
    'upload.fieldLiveUrl': 'Live Demo URL',
    'upload.fieldGithubUrl': 'GitHub Repository URL',
    'upload.fieldMetrics': 'Key Impact / Highlight (e.g. 100% Responsive, Fast)',
    'upload.fieldFeatured': 'Highlight as featured project',
    'upload.submitBtn': 'Save Project',
    'upload.cancelBtn': 'Cancel',
    'upload.success': 'Project successfully saved!',

    // Skills Section
    'skills.title': 'Technologies & Skills I Know',
    'skills.subtitle': 'HTML, CSS, JavaScript, Git, GitHub, React, Next.js, and Artificial Intelligence (AI)',
    'skills.proficiency': 'Proficiency',
    'skills.experience': 'Experience',

    // Experience & Achievements
    'experience.title': '1 Year Practical Experience & Achievements',
    'experience.subtitle': 'Practical projects, continuous learning, and software skills gained',
    'experience.tabWork': 'Practical Journey',
    'experience.tabAchievements': 'Certificates & Highlights',
    'experience.present': 'Present',

    // Contact Section
    'contact.title': 'Let\'s Connect & Build Together',
    'contact.subtitle': 'Have a project or opportunity? Send a message directly.',
    'contact.formTitle': 'Send a Message',
    'contact.nameLabel': 'Your Name *',
    'contact.namePlaceholder': 'Enter your name...',
    'contact.emailLabel': 'Email Address *',
    'contact.emailPlaceholder': 'shirinrasulova5@gmail.com',
    'contact.projectTypeLabel': 'Project Type *',
    'contact.typeFullstack': 'React / Next.js Web App',
    'contact.typeFrontend': 'Frontend UI/UX Development',
    'contact.typeBackend': 'HTML & CSS Responsive Site',
    'contact.typeMobile': 'AI-Powered Web Page',
    'contact.typeConsult': 'Collaboration / Opportunity',
    'contact.budgetLabel': 'Estimated Budget',
    'contact.messageLabel': 'Message *',
    'contact.messagePlaceholder': 'Tell me about your project...',
    'contact.sendBtn': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.successMessage': 'Thank you! Your message has been sent. I will get back to you promptly!',
    'contact.directContact': 'Direct Contact',
    'contact.location': 'Location',
    'contact.copyEmail': 'Copy email',
    'contact.copied': 'Copied!',

    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.madeWith': 'Crafted with React, Tailwind CSS, and modern web technologies.'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('app_lang_v2');
    if (saved === 'uz' || saved === 'en') return saved;
    return 'uz'; // Birlamchi til: O'zbekcha
  });

  useEffect(() => {
    localStorage.setItem('app_lang_v2', lang);
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'uz' ? 'en' : 'uz'));
  };

  const t = (key: string): string => {
    return translations[lang][key] || translations['uz'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
