import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  Github,
  Calendar,
  Layers,
  Sparkles,
  TrendingUp,
  CheckCircle,
  Tag,
  Code2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';

export const ProjectModal: React.FC = () => {
  const { lang, t } = useLanguage();
  const { selectedProject, setSelectedProject } = useProjects();

  if (!selectedProject) return null;

  const title = lang === 'uz' ? selectedProject.title : (selectedProject.titleEn || selectedProject.title);
  const description = lang === 'uz' ? selectedProject.description : (selectedProject.descriptionEn || selectedProject.description);
  const longDescription = lang === 'uz' ? (selectedProject.longDescription || description) : (selectedProject.longDescriptionEn || description);
  const metrics = lang === 'uz' ? selectedProject.metrics : (selectedProject.metricsEn || selectedProject.metrics);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 text-left my-auto"
        >
          {/* Close Button */}
          <button
            id="close-project-modal-btn"
            onClick={() => setSelectedProject(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white backdrop-blur-md border border-slate-700 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header Image */}
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-slate-950 shrink-0">
            <img
              src={selectedProject.image}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-blue-600 text-white shadow-sm">
                  {selectedProject.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white drop-shadow-md">
                  {title}
                </h2>
              </div>

              {metrics && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-slate-900/90 border border-emerald-500/40 px-3 py-1.5 rounded-xl backdrop-blur-md">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>{metrics}</span>
                </div>
              )}
            </div>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {/* Meta Info Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  {selectedProject.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-cyan-500" />
                  {selectedProject.tags.length} texnologiya
                </span>
              </div>

              {selectedProject.featured && (
                <span className="flex items-center gap-1 text-amber-500 font-semibold">
                  <Sparkles className="w-4 h-4" />
                  Saralangan Asosiy Loyiha
                </span>
              )}
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                {lang === 'uz' ? 'Loyiha Haqida & Arxitektura' : 'Project Architecture & Overview'}
              </h4>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {longDescription}
              </p>
            </div>

            {/* Tech Stack Matrix */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                <span>{lang === 'uz' ? 'Qo\'llanilgan Texnologiyalar' : 'Applied Technologies'}</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
              {selectedProject.liveUrl && (
                <a
                  id="modal-live-link"
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all"
                >
                  <span>{t('projects.liveDemo')}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {selectedProject.githubUrl && (
                <a
                  id="modal-github-link"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>{t('projects.sourceCode')}</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
