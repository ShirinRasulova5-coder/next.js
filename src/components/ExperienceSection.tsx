import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Award,
  Calendar,
  MapPin,
  ExternalLink,
  CheckCircle,
  Sparkles,
  Trophy,
  BadgeCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCES, ACHIEVEMENTS } from '../data/initialData';

export const ExperienceSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'work' | 'awards'>('work');

  return (
    <section id="experience-section" className="py-16 md:py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header & Sub-Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Track Record</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('experience.title')}
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t('experience.subtitle')}
            </p>
          </div>

          {/* Sub Tab Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-200/80 dark:bg-slate-800 border border-slate-300/60 dark:border-slate-700">
            <button
              id="tab-work-experience-btn"
              onClick={() => setActiveTab('work')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'work'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4 text-blue-500" />
              <span>{t('experience.tabWork')}</span>
            </button>

            <button
              id="tab-achievements-btn"
              onClick={() => setActiveTab('awards')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'awards'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>{t('experience.tabAchievements')}</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <AnimatePresence mode="wait">
          {activeTab === 'work' ? (
            /* Work Experience Timeline */
            <motion.div
              key="work-list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 text-left"
            >
              {EXPERIENCES.map((item, idx) => {
                const role = lang === 'uz' ? item.role : item.roleEn;
                const period = lang === 'uz' ? item.period : item.periodEn;
                const descriptions = lang === 'uz' ? item.description : item.descriptionEn;

                return (
                  <div
                    key={item.id}
                    id={`experience-item-${item.id}`}
                    className="relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500/40 transition-all space-y-4"
                  >
                    {/* Header line */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                            {role}
                          </h3>
                          {item.current && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                              {lang === 'uz' ? 'Hozirgi faoliyat' : 'Current Role'}
                            </span>
                          )}
                        </div>

                        <div className="text-sm font-semibold text-blue-600 dark:text-cyan-400 mt-0.5">
                          {item.company}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-blue-500" />
                          {period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-500" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Bullet descriptions */}
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {descriptions.map((desc, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            /* Awards & Certifications Grid */
            <motion.div
              key="awards-grid"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
            >
              {ACHIEVEMENTS.map((item, idx) => {
                const title = lang === 'uz' ? item.title : item.titleEn;
                const desc = lang === 'uz' ? item.description : item.descriptionEn;

                return (
                  <div
                    key={item.id}
                    id={`achievement-card-${item.id}`}
                    className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-500/40 transition-all space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
                        <Trophy className="w-6 h-6" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {item.year}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {title}
                      </h3>
                      <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
                        {item.issuer}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
