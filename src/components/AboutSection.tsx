import React from 'react';
import { motion } from 'motion/react';
import {
  User,
  ShieldCheck,
  Zap,
  Cpu,
  CheckCircle2,
  FileText,
  Send,
  Award,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Terminal,
  Code
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';
import { PROFILE_INFO } from '../data/initialData';

export const AboutSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { setActiveTab, setIsResumeModalOpen } = useProjects();

  const principles = [
    {
      title: t('about.principle1Title'),
      desc: t('about.principle1Desc'),
      icon: Cpu,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      title: t('about.principle2Title'),
      desc: t('about.principle2Desc'),
      icon: Zap,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10'
    },
    {
      title: t('about.principle3Title'),
      desc: t('about.principle3Desc'),
      icon: ShieldCheck,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10'
    }
  ];

  return (
    <section id="about-section" className="py-16 md:py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-left space-y-3 mb-12 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>{t('nav.about')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('about.title')}
          </h2>

          <p className="text-base text-slate-600 dark:text-slate-400">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Bio Card & Personal Highlight */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                <span>{t('about.storyTitle')}</span>
              </h3>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {lang === 'uz' ? PROFILE_INFO.bioUz : PROFILE_INFO.bioEn}
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                  <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>{PROFILE_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                  <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="truncate">{PROFILE_INFO.email}</span>
                </div>
              </div>

              {/* Call to action buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  id="about-open-cv-btn"
                  onClick={() => setIsResumeModalOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-blue-600/20 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t('about.viewResume')}</span>
                </button>

                <button
                  id="about-contact-btn"
                  onClick={() => {
                    setActiveTab('contact');
                    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-blue-500" />
                  <span>{t('hero.contactMe')}</span>
                </button>
              </div>
            </div>

            {/* Quick Experience highlights */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-blue-600 dark:text-cyan-400">
                  {PROFILE_INFO.stats.yearsExp}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === 'uz' ? 'Tajriba' : 'Experience'}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {PROFILE_INFO.stats.projectsCompleted}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === 'uz' ? 'Loyihalar' : 'Projects'}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  100%
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === 'uz' ? 'Sifat Kafolati' : 'Quality SLA'}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Principles */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{t('about.principlesTitle')}</span>
            </h3>

            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  id={`principle-card-${idx}`}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-blue-500/40 transition-all space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${item.bg} ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 pl-11 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
