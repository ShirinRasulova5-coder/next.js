import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Sun,
  Moon,
  Globe,
  Plus,
  Menu,
  X,
  FileText,
  Send,
  FolderGit2,
  User,
  Wrench,
  Award,
  Sparkles
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';
import { ActiveTab } from '../types';

// ============================================================================
// ASOSIY HEADER VA NAVIGATSIYA KOMPONENTI (Fixed Navbar)
// ============================================================================
export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();
  const { activeTab, setActiveTab, setIsUploadModalOpen, setEditingProject, setIsResumeModalOpen } = useProjects();
  
  // Sahifa scroll qilinganda
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigatsiya havolalari
  const navItems: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'home', label: lang === 'uz' ? 'Bosh sahifa' : 'Home', icon: Code2 },
    { id: 'about', label: lang === 'uz' ? 'Men haqimda' : 'About', icon: User },
    { id: 'projects', label: lang === 'uz' ? 'Loyihalar' : 'Projects', icon: FolderGit2 },
    { id: 'skills', label: lang === 'uz' ? 'Ko\'nikmalar' : 'Skills', icon: Wrench },
    { id: 'experience', label: lang === 'uz' ? 'Tajriba & Yutuqlar' : 'Experience', icon: Award },
    { id: 'contact', label: lang === 'uz' ? 'Aloqa' : 'Contact', icon: Send },
  ];

  const handleNavClick = (id: ActiveTab) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAddProject = () => {
    setEditingProject(null);
    setIsUploadModalOpen(true);
  };

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#080d14]/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl'
          : 'bg-white/85 dark:bg-[#0a0f16]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* 1. Brend va Logo: Shirin.dev • Full-Stack Engineer */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left cursor-pointer transition-transform active:scale-95"
          >
            {/* Logo ikonka bloki: </> */}
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-[#0e1724] border border-blue-200 dark:border-cyan-500/30 flex items-center justify-center text-blue-600 dark:text-cyan-400 group-hover:border-blue-500 dark:group-hover:border-cyan-400 group-hover:shadow-md transition-all">
              <Code2 className="w-5 h-5" />
            </div>

            {/* Ism va Kasb */}
            <div className="text-left">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white tracking-tight text-sm sm:text-base">
                <span>Shirin</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                {lang === 'uz' ? 'Frontend & React Dasturchi' : 'Frontend & React Developer'}
              </p>
            </div>
          </button>

          {/* 2. Markaziy Navigatsiya Tugmalari (Center Nav Capsule) */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-100 dark:bg-[#0e1622] p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-inner">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'text-white bg-blue-600 shadow-md shadow-blue-600/30'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* 3. O'ng tomondagi Amallar (Loyiha yuklash, Rezyume, Til, Mavzu) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Loyiha yuklash tugmasi */}
            <button
              id="upload-project-header-btn"
              onClick={handleOpenAddProject}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-600/25 transition-all cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{lang === 'uz' ? 'Loyiha yuklash' : 'Upload'}</span>
            </button>

            {/* Rezyume (CV) */}
            <button
              id="open-resume-btn"
              onClick={() => setIsResumeModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#0e1622] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Rezyume (CV)</span>
            </button>

            {/* Til (UZ / EN) */}
            <button
              id="toggle-language-btn"
              onClick={toggleLang}
              aria-label="Tilni almashtirish"
              className="px-2.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#0e1622] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
              <span className="uppercase">{lang}</span>
            </button>

            {/* Mavzu (Dark/Light) */}
            <button
              id="toggle-theme-btn"
              onClick={toggleTheme}
              aria-label="Mavzuni almashtirish"
              className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#0e1622] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            {/* Mobil menyu ochish */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#0e1622] border border-slate-200 dark:border-slate-800 cursor-pointer ml-1"
              aria-label="Mobil menyu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobil Moslashuvchan Menyu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-white/98 dark:bg-[#080d14]/98 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-3 shadow-2xl text-left"
          >
            {/* Mobil ma'lumot */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-[#0e1622] border border-slate-200 dark:border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                SR
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Shirin Rasulova
                </h4>
                <p className="text-xs text-blue-600 dark:text-cyan-400 font-medium">
                  {lang === 'uz' ? 'Frontend & React Dasturchi' : 'Frontend & React Developer'}
                </p>
              </div>
            </div>

            {/* Mobil Navigatsiya */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors text-left cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-[#0e1622] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobil Rezyume Tugmasi */}
            <div className="pt-2">
              <button
                id="mobile-resume-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsResumeModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-cyan-300 font-semibold text-xs border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Rezyumeni ko'rish (CV)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
