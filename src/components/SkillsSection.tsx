import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Wrench,
  Sparkles,
  Code2,
  GitBranch,
  FolderGit2,
  FileCode2,
  Boxes,
  Laptop,
  BrainCircuit,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SKILL_CATEGORIES } from '../data/initialData';

// ============================================================================
// KO'NIKMALAR BO'LIMI KOMPONENTI (Skills Section)
// Foydalanuvchi biladigan texnologiyalar: HTML, CSS, JS, Git, GitHub, React, Next.js, AI
// ============================================================================
export const SkillsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Har bir texnologiya uchun mos ikonka
  const getSkillIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('html')) return <FileCode2 className="w-5 h-5 text-orange-500" />;
    if (lower.includes('css') || lower.includes('tailwind')) return <Boxes className="w-5 h-5 text-cyan-500" />;
    if (lower.includes('javascript')) return <Code2 className="w-5 h-5 text-amber-500" />;
    if (lower.includes('react')) return <Code2 className="w-5 h-5 text-sky-500" />;
    if (lower.includes('next')) return <Laptop className="w-5 h-5 text-slate-800 dark:text-white" />;
    if (lower.includes('git') && !lower.includes('hub')) return <GitBranch className="w-5 h-5 text-rose-500" />;
    if (lower.includes('github')) return <FolderGit2 className="w-5 h-5 text-purple-500" />;
    if (lower.includes('ai') || lower.includes('intellekt')) return <BrainCircuit className="w-5 h-5 text-emerald-500" />;
    return <Sparkles className="w-5 h-5 text-blue-500" />;
  };

  return (
    <section id="skills-section" className="py-16 md:py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Bo'lim Sarlavhasi */}
        <div className="text-left max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Texnologik Stak (1 Yil)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('skills.title')}
          </h2>

          <p className="text-base text-slate-600 dark:text-slate-400">
            {t('skills.subtitle')}
          </p>
        </div>

        {/* Ko'nikmalar Kategoriyalari Gridi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const categoryName = lang === 'uz' ? category.name : category.nameEn;

            return (
              <motion.div
                key={catIdx}
                id={`skill-category-${catIdx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: catIdx * 0.1 }}
                className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-6"
              >
                {/* Kategoriya Nomi */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    <span>{categoryName}</span>
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-cyan-400">
                    {category.skills.length} ta ko'nikma
                  </span>
                </div>

                {/* Ko'nikmalar ro'yxati */}
                <div className="space-y-4">
                  {category.skills.map((skill, sIdx) => {
                    const isHovered = hoveredSkill === skill.name;

                    return (
                      <div
                        key={sIdx}
                        id={`skill-item-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={`p-3.5 rounded-2xl transition-all ${
                          isHovered
                            ? 'bg-slate-50 dark:bg-slate-800/80 shadow-sm'
                            : 'bg-slate-50/50 dark:bg-slate-800/30'
                        }`}
                      >
                        {/* Ko'nikma nomi va daraja foizi */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2.5">
                            <div className="p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 shadow-xs">
                              {getSkillIcon(skill.name)}
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                                {skill.name}
                              </h4>
                              {skill.description && (
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                                  {skill.description}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="text-xs font-extrabold text-blue-600 dark:text-cyan-400">
                              {skill.level}%
                            </span>
                            <p className="text-[10px] text-slate-400 font-medium">
                              {skill.experience}
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar (Chiziqli ko'rsatkich) */}
                        <div className="h-2 w-full bg-slate-200 dark:bg-slate-700/60 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: sIdx * 0.1 }}
                            className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
