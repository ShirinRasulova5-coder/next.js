import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Github,
  PlusCircle,
  Search,
  SlidersHorizontal,
  FolderGit2,
  Calendar,
  Sparkles,
  Edit3,
  Trash2,
  Eye,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';
import { CategoryType, Project } from '../types';

// ============================================================================
// LOYIHALAR BO'LIMI KOMPONENTI (Projects Section)
// 4 ta yaratilgan sayt, ularni tahrirlash, o'chirish va yangisini kiritish
// ============================================================================
export const ProjectsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const {
    filteredProjects,
    projects,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    setSelectedProject,
    setIsUploadModalOpen,
    setEditingProject,
    deleteProject,
    resetDefaultProjects,
  } = useProjects();

  // Kategoriya filtrlari
  const categories: { id: CategoryType; label: string }[] = [
    { id: 'all', label: t('projects.filterAll') },
    { id: 'react', label: 'React' },
    { id: 'nextjs', label: 'Next.js' },
    { id: 'frontend', label: 'JavaScript' },
    { id: 'htmlcss', label: 'HTML & CSS' },
    { id: 'ai', label: 'AI Loyihalar' },
  ];

  // Yangi loyiha qo'shish
  const handleAddNew = () => {
    setEditingProject(null);
    setIsUploadModalOpen(true);
  };

  // Mavjud loyihani tahrirlash
  const handleEditProject = (e: React.MouseEvent, project: Project) => {
    e.stopPropagation();
    setEditingProject(project);
    setIsUploadModalOpen(true);
  };

  // Loyihani o'chirish
  const handleDeleteProject = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm(lang === 'uz' ? 'Haqiqatan ham ushbu loyihani o\'chirmoqchimisiz?' : 'Are you sure you want to delete this project?')) {
      deleteProject(id);
    }
  };

  return (
    <section id="projects-section" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. Bo'lim Sarlavhasi va Yangi Qo'shish Tugmasi */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Yaratilgan Saytlar ({projects.length} ta)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('projects.title')}
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* O'z loyihasini kiritish / yangi qo'shish tugmasi */}
          <div className="flex items-center gap-3">
            <button
              id="add-new-project-section-btn"
              onClick={handleAddNew}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 flex items-center gap-2 cursor-pointer transition-all active:scale-95 shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('projects.uploadBtn')}</span>
            </button>
          </div>
        </div>

        {/* 2. Qidiruv va Filtrlar Boshqaruvi */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-3xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-md">
            
            {/* Qidiruv qutisi */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="search-projects-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('projects.searchPlaceholder')}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm placeholder-slate-400 border border-transparent focus:border-blue-500 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Tozalash
                </button>
              )}
            </div>

            {/* Saralash (Sort) */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{t('projects.sortBy')}:</span>
              </span>
              <select
                id="sort-projects-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'featured')}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-transparent focus:border-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="newest">{t('projects.sortNewest')}</option>
                <option value="featured">{t('projects.sortFeatured')}</option>
              </select>
            </div>
          </div>

          {/* Kategoriya Pill tugmalari */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`filter-category-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Loyihalar To'plami (Grid) */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-cyan-400 mx-auto flex items-center justify-center">
              <FolderGit2 className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t('projects.noResults')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {t('projects.noResultsDesc')}
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={handleAddNew}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-md cursor-pointer"
              >
                + O'z Loyihangizni Qo'shish
              </button>
              <button
                onClick={resetDefaultProjects}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Qaytarish</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
            {filteredProjects.map((project, index) => {
              const title = lang === 'uz' ? project.title : (project.titleEn || project.title);
              const description = lang === 'uz' ? project.description : (project.descriptionEn || project.description);
              const formattedNumber = String(index + 1).padStart(2, '0');

              return (
                <motion.div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="relative rounded-3xl bg-white dark:bg-[#0c121d] border border-slate-200 dark:border-[#1b2533] p-7 sm:p-9 shadow-sm dark:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Yuqori qator: 01 raqami va O'ngdagi Sariq/Oltin Strelka -> */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-sm sm:text-base font-semibold text-slate-400 dark:text-slate-400">
                      {formattedNumber}
                    </span>

                    <div className="flex items-center gap-2.5">
                      {/* Tahrirlash va O'chirish */}
                      <button
                        id={`edit-project-btn-${project.id}`}
                        onClick={(e) => handleEditProject(e, project)}
                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-[#151f30] text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-cyan-400 border border-slate-200 dark:border-[#223349] flex items-center justify-center transition-all cursor-pointer"
                        title="Tahrirlash"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        id={`delete-project-btn-${project.id}`}
                        onClick={(e) => handleDeleteProject(e, project.id)}
                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-[#151f30] text-slate-600 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-400 border border-slate-200 dark:border-[#223349] flex items-center justify-center transition-all cursor-pointer"
                        title="O'chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Sariq/Oltin o'q (Amber ->) */}
                      <span className="text-amber-400 font-bold text-xl leading-none select-none ml-1">
                        &rarr;
                      </span>
                    </div>
                  </div>

                  {/* Sarlavha va Tavsif */}
                  <div className="space-y-3.5 mb-7">
                    <h3 className="text-2xl sm:text-[26px] font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                      {title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                      {description}
                    </p>
                  </div>

                  {/* Pastki qism: Teglar (Pill badges) va O'ngdagi Ikonkalar */}
                  <div className="pt-2 flex flex-wrap items-end justify-between gap-4">
                    {/* Texnologiyalar teglari (foydalanuvchi rasmidagidek qora fonli ko'k font) */}
                    <div className="flex flex-wrap items-center gap-2 max-w-md">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-cyan-50 dark:bg-[#10232c] text-cyan-700 dark:text-[#38bdf8] border border-cyan-200 dark:border-[#1e3c4b]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Pastki o'ngdagi ExternalLink va Github ikonkasi */}
                    <div className="flex items-center gap-2.5 ml-auto text-slate-400 dark:text-slate-500">
                      <a
                        id={`project-live-${project.id}`}
                        href={project.liveUrl || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg text-slate-400 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                        title="Sayt havolasi"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <a
                        id={`project-github-${project.id}`}
                        href={project.githubUrl || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg text-slate-400 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                        title="GitHub repozitoriyasi"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
