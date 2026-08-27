import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  PlusCircle,
  Code2,
  FolderGit2,
  FileCode2,
  Send,
  GitBranch,
  Laptop,
  BrainCircuit,
  Boxes,
  Github,
  Linkedin,
  ExternalLink,
  CheckCircle2,
  Palette,
  Layers,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';
import { PROFILE_INFO } from '../data/initialData';
import avatarImg from '../assets/images/avatar_3d_developer_1787850143130.jpg';

// ============================================================================
// ASOSIY SAHIFA HERO BO'LIMI (Hero Section with Live Code Card & Interactive UI)
// ============================================================================
export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { setActiveTab, setIsUploadModalOpen, setEditingProject, setIsResumeModalOpen, projects } = useProjects();

  // Typewriter matnlari
  const typewriterPhrasesUz = [
    'Zamonaviy AI & Cloud Yechimlar',
    'Tezkor React & Next.js Veb-Ilovalar',
    'Interaktiv va Moslashuvchan UI/UX',
    'Yuqori sifatli Frontend Tizimlar'
  ];

  const typewriterPhrasesEn = [
    'Modern AI & Cloud Solutions',
    'High-Speed React & Next.js Web Apps',
    'Interactive & Responsive UI/UX',
    'High-Quality Frontend Systems'
  ];

  const phrases = lang === 'uz' ? typewriterPhrasesUz : typewriterPhrasesEn;
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullPhrase = phrases[currentPhraseIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && currentText === fullPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const speed = isDeleting ? 30 : 65;
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting ? fullPhrase.substring(0, prev.length - 1) : fullPhrase.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentPhraseIndex, phrases]);

  // Asosiy Texnologik Stak
  const knownSkills = [
    { name: 'HTML5', icon: FileCode2, color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' },
    { name: 'CSS / Tailwind', icon: Boxes, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' },
    { name: 'JavaScript', icon: Code2, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
    { name: 'React', icon: Code2, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
    { name: 'Next.js', icon: Laptop, color: 'text-slate-300 bg-slate-500/10 border-slate-500/20' },
    { name: 'Git', icon: GitBranch, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
    { name: 'GitHub', icon: FolderGit2, color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
    { name: 'AI', icon: BrainCircuit, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  ];

  return (
    <section
      id="hero-section"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-white transition-colors duration-300"
    >
      {/* Orqa fon uchun nozik nurlar */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ================================================================ */}
          {/* CHAP USTUN: Matnlar, Typing Effekt va Tugmalar                    */}
          {/* ================================================================ */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-left">
            
            {/* 1. Holat nishoni: • Yangi loyihalar uchun ochiq */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-[#0d1e1f] border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-semibold shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              <span>{lang === 'uz' ? 'Yangi loyihalar uchun ochiq' : 'Open for new opportunities'}</span>
            </motion.div>

            {/* 2. Katta Sarlavha: Salom, men Shirin Rasulova */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-6xl md:text-[68px] font-black tracking-tight leading-[1.08] text-slate-900 dark:text-white">
                {lang === 'uz' ? 'Salom, men ' : "Hi, I'm "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 dark:from-blue-500 dark:via-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent inline-block">
                  Shirin
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 dark:from-blue-400 dark:via-cyan-400 dark:to-teal-300 bg-clip-text text-transparent inline-block">
                  Rasulova
                </span>
              </h1>

              {/* 3. Typing Subtitle: Men Zamonaviy AI & Cloud Yechimlar | */}
              <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-200 flex items-center flex-wrap gap-1.5 pt-1">
                <span>{lang === 'uz' ? 'Men' : 'Building'}</span>
                <span className="text-blue-600 dark:text-cyan-400 font-bold border-b-2 border-blue-600 dark:border-cyan-400 pb-0.5 inline-block">
                  {currentText}
                  <span className="animate-pulse text-blue-600 dark:text-cyan-400 font-normal">|</span>
                </span>
              </div>

              {/* 4. Tavsif matni */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed pt-2 font-normal">
                {lang === 'uz' ? (
                  <>
                    Yuqori tezlikda ishlovchi, zamonaviy va chiroyli veb hamda bulutli tizimlarni yaratuvchi dasturchi.{' '}
                    <strong className="text-slate-900 dark:text-white font-bold">
                      Foydalanuvchilar talablariga mos, xavfsiz va yuqori unumdor tizimlarni ishlab chiqaman.
                    </strong>
                  </>
                ) : (
                  <>
                    Software engineer crafting high-speed, modern, and aesthetic web systems.{' '}
                    <strong className="text-slate-900 dark:text-white font-bold">
                      Building user-tailored, responsive, and secure frontend products.
                    </strong>
                  </>
                )}
              </p>
            </motion.div>

            {/* 5. 3 ta Asosiy Harakat Tugmalari (CTA Buttons) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              {/* 1) Loyihalarni ko'rish -> */}
              <button
                id="hero-view-projects-btn"
                onClick={() => {
                  setActiveTab('projects');
                  const el = document.getElementById('projects-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer transition-all active:scale-95"
              >
                <span>{lang === 'uz' ? 'Loyihalarni ko\'rish' : 'View Projects'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* 2) + Yangi loyiha qo'shish */}
              <button
                id="hero-upload-project-btn"
                onClick={() => {
                  setEditingProject(null);
                  setIsUploadModalOpen(true);
                }}
                className="px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/25 flex items-center gap-2 cursor-pointer transition-all active:scale-95"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{lang === 'uz' ? 'Yangi loyiha qo\'shish' : 'Add New Project'}</span>
              </button>

              {/* 3) Bog'lanish */}
              <button
                id="hero-contact-btn"
                onClick={() => {
                  setActiveTab('contact');
                  const el = document.getElementById('contact-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3.5 rounded-2xl bg-slate-200/80 hover:bg-slate-300 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm sm:text-base border border-slate-300/80 dark:border-slate-700/80 transition-all cursor-pointer flex items-center gap-2 active:scale-95"
              >
                <Send className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span>{lang === 'uz' ? 'Bog\'lanish' : 'Contact'}</span>
              </button>
            </motion.div>

            {/* 6. Asosiy Texnologik Stak */}
            <div className="pt-4 space-y-2.5">
              <div className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                {lang === 'uz' ? 'ASOSIY TEXNOLOGIK STAK:' : 'CORE TECH STACK:'}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {knownSkills.map((tech, idx) => {
                  const Icon = tech.icon;
                  return (
                    <span
                      key={idx}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border transition-transform hover:scale-105 ${tech.color}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tech.name}</span>
                    </span>
                  );
                })}
              </div>
            </div>

          </div>

          {/* ================================================================ */}
          {/* O'NG USTUN: 3D Dasturchi Avatar va "Hi" Sakrovchi Yozuvi          */}
          {/* ================================================================ */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative rounded-3xl bg-slate-900/90 dark:bg-[#0c121d] border border-slate-700/80 dark:border-slate-800 p-4 sm:p-6 shadow-2xl overflow-hidden flex flex-col items-center justify-center text-center"
            >
              {/* Orqa fon uchun nozik radial nurlar */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/15 dark:bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute top-10 right-10 w-40 h-40 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* 3D AVATAR SAHNASI (Karakter va harakatdagi 3D elementlar) */}
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-square flex items-center justify-center my-2">
                
                {/* 1. SAKROVCHI "Hi" BULUTCHA (Bouncing Hi Speech Bubble) */}
                <motion.div
                  animate={{
                    y: [0, -14, 0],
                    rotate: [-3, 3, -3],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.8,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-1 left-2 sm:left-4 z-30 select-none cursor-pointer"
                >
                  <div className="relative bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 text-amber-300 font-black text-xl sm:text-2xl px-4 py-2.5 rounded-2xl sm:rounded-3xl shadow-xl border-2 border-purple-400/40 flex items-center gap-1.5 backdrop-blur-sm">
                    <span className="tracking-wider drop-shadow-md font-sans">Hi</span>
                    <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
                    {/* Bulutchaning pastki dumchasi (Speech bubble tail dots) */}
                    <div className="absolute -bottom-2 left-4 w-3 h-3 rounded-full bg-purple-600 border border-purple-400/50" />
                    <div className="absolute -bottom-4 left-2 w-1.5 h-1.5 rounded-full bg-purple-700" />
                  </div>
                </motion.div>

                {/* 2. SUZUVCHI 3D "Ai" NISHONI (Floating Ai 3D Badge) */}
                <motion.div
                  animate={{
                    y: [0, 10, 0],
                    rotate: [0, 4, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.6,
                    ease: "easeInOut",
                  }}
                  className="absolute top-4 right-1 sm:right-3 z-30 select-none"
                >
                  <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 border-2 border-orange-300/60 shadow-xl flex items-center justify-center text-white font-black text-sm sm:text-base font-sans tracking-tight">
                    Ai
                  </div>
                </motion.div>

                {/* 3. SUZUVCHI RANGLAR PALITRASI (Floating Color Wheel / Palette) */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    rotate: [0, -6, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.3,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                  className="absolute top-28 left-0 sm:left-2 z-30 select-none"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/90 border-2 border-white/20 shadow-lg flex items-center justify-center p-1.5 backdrop-blur-md">
                    <div className="w-full h-full rounded-full bg-gradient-to-tr from-rose-500 via-yellow-400 via-emerald-400 to-blue-500 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-slate-900" />
                    </div>
                  </div>
                </motion.div>

                {/* 4. SUZUVCHI 3D "Pr" NISHONI (Floating Premiere Purple Badge) */}
                <motion.div
                  animate={{
                    y: [0, 8, 0],
                    rotate: [0, -4, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.9,
                    ease: "easeInOut",
                    delay: 0.6,
                  }}
                  className="absolute bottom-6 right-2 sm:right-4 z-30 select-none"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-purple-700 to-indigo-900 border-2 border-purple-400/50 shadow-xl flex items-center justify-center text-purple-200 font-black text-sm font-sans">
                    Pr
                  </div>
                </motion.div>

                {/* 5. SUZUVCHI 3D UI / CODE DARCHASI (Floating 3D UI window on bottom-left) */}
                <motion.div
                  animate={{
                    y: [0, -7, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.5,
                    ease: "easeInOut",
                    delay: 0.4,
                  }}
                  className="absolute bottom-6 left-1 sm:left-3 z-30 select-none"
                >
                  <div className="px-2.5 py-1.5 rounded-xl bg-sky-500/20 border border-sky-400/40 backdrop-blur-md shadow-lg flex items-center gap-1.5 text-[11px] font-mono text-sky-300 font-bold">
                    <Code2 className="w-3.5 h-3.5 text-sky-400" />
                    <span>&lt;Dev /&gt;</span>
                  </div>
                </motion.div>

                {/* 6. ASOSIY 3D AVATAR RASMI (Main 3D Avatar Image) */}
                <div className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-700/60 dark:border-slate-800 shadow-2xl bg-[#090e17]">
                  <img
                    src={avatarImg}
                    alt="Shirin Rasulova 3D Developer Avatar"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Pastki qism uchun nozik qoraytirish gradienti */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e17]/90 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Pastki Aloqa va CV Tugmalari paneli */}
              <div className="w-full pt-4 mt-2 border-t border-slate-800 flex items-center justify-between text-xs relative z-20">
                <div className="flex items-center gap-3 text-slate-400">
                  <a
                    href="https://github.com/shirinrasulova"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors p-1"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors p-1"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://t.me/shirinrasulova"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors p-1"
                    title="Telegram"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                </div>

                <button
                  id="hero-avatar-cv-btn"
                  onClick={() => setIsResumeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer transition-colors"
                >
                  <span>CV Ko'rish</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
