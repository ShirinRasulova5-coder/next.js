// ============================================================================
// DASTUR TURLARI VA INTERFEYSLARI (TypeScript Types)
// Foydalanuvchi ma'lumotlari, loyihalar, ko'nikmalar va sozlamalar turlari
// ============================================================================

export type CategoryType = 'all' | 'frontend' | 'react' | 'nextjs' | 'ai' | 'htmlcss';

// Loyiha (Project) interfeysi
export interface Project {
  id: string;
  title: string;              // Loyiha nomi (O'zbekcha)
  titleEn?: string;           // Loyiha nomi (Inglizcha)
  description: string;        // Qisqacha tavsif
  descriptionEn?: string;
  longDescription?: string;   // To'liq tavsif
  longDescriptionEn?: string;
  category: CategoryType;     // Kategoriya
  image: string;              // Rasm URL yoki Base64
  tags: string[];             // Texnologik teglar (masalan: ['React', 'Tailwind', 'JavaScript'])
  githubUrl?: string;         // GitHub kod havolasi
  liveUrl?: string;           // Jonli veb-sayt havolasi (Live Demo)
  featured?: boolean;         // Asosiy/Saralangan loyiha belgisi
  metrics?: string;           // Loyiha natijasi/yutug'i (masalan: '100% Responsive, 4 sahifa')
  metricsEn?: string;
  date: string;               // Yaratilgan yili/sanasi
  authorNote?: string;        // Muallif eslatmasi
  isCustom?: boolean;         // Foydalanuvchi tomonidan qo'shilgan/tahrirlangan loyiha
}

// Ish tajribasi interfeysi
export interface ExperienceItem {
  id: string;
  role: string;
  roleEn: string;
  company: string;
  companyUrl?: string;
  period: string;
  periodEn: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Part-time' | 'Freelance' | 'Amaliyot';
  description: string[];
  descriptionEn: string[];
  technologies: string[];
  current?: boolean;
}

// Yutuqlar va sertifikatlar interfeysi
export interface AchievementItem {
  id: string;
  title: string;
  titleEn: string;
  issuer: string;
  year: string;
  description: string;
  descriptionEn: string;
  badge: string;
  iconName?: string;
}

// Texnologik ko'nikmalar interfeysi
export interface SkillCategory {
  name: string;
  nameEn: string;
  skills: {
    name: string;
    level: number; // 0 dan 100 gacha foizda
    experience: string;
    description?: string;
  }[];
}

// Aloqa formasi xabari
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
  date: string;
}

// Til va aktiv sahifa turlari
export type Language = 'uz' | 'en';
export type ActiveTab = 'home' | 'about' | 'projects' | 'skills' | 'experience' | 'contact';
