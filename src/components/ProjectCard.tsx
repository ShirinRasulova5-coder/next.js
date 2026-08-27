import React from 'react';
import { motion } from 'motion/react';
import {
  ExternalLink,
  Github,
  Sparkles,
  Layers,
  Calendar,
  Trash2,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const { lang, t } = useLanguage();
  const { setSelectedProject, deleteProject } = useProjects();

  const title = lang === 'uz' ? project.title : (project.titleEn || project.title);
  const description = lang === 'uz' ? project.description : (project.descriptionEn || project.description);
  const metrics = lang === 'uz' ? project.metrics : (project.metricsEn || project.metrics);

  const categoryLabels: Record<string, string> = {
    fullstack: 'Full-Stack',
    frontend: 'Frontend',
    backend: 'Backend / API',
    mobile: 'Mobile App',
    ai: 'AI & Data',
    devops: 'DevOps & Cloud',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      id={`project-card-${project.id}`}
      className="group relative flex flex-col rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-blue-500/50 dark:hover:border-cyan-500/40 transition-all duration-300 overflow-hidden text-left"
    >
      {/* Project Thumbnail Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
        <img
          src={project.image}
          alt={title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            // Fallback image if custom URL breaks
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900/90 text-cyan-400 border border-cyan-500/30 backdrop-blur-md">
            {categoryLabels[project.category] || project.category}
          </span>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {project.featured && (
              <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-500/90 text-slate-950 flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
            )}
            {project.isCustom && (
              <button
                id={`delete-project-${project.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm(lang === 'uz' ? 'Loyihani o\'chirishni xohlaysizmi?' : 'Delete this project?')) {
                    deleteProject(project.id);
                  }
                }}
                className="p-1.5 rounded-lg bg-rose-900/80 hover:bg-rose-700 text-rose-200 border border-rose-700/50 backdrop-blur-md transition-colors cursor-pointer"
                title="Loyiha o'chirish"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Impact metric chip on image bottom */}
        {metrics && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-medium text-emerald-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-500/30">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{metrics}</span>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {project.date}
            </span>
            {project.isCustom && (
              <span className="text-[10px] uppercase font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded">
                {t('projects.customBadge')}
              </span>
            )}
          </div>

          <h3
            onClick={() => setSelectedProject(project)}
            className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors cursor-pointer line-clamp-1"
          >
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Tech Tags */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* Action Links & Details trigger */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/80">
            <button
              id={`view-details-${project.id}`}
              onClick={() => setSelectedProject(project)}
              className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{t('projects.viewDetails')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  id={`github-link-${project.id}`}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title={t('projects.sourceCode')}
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  id={`live-link-${project.id}`}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title={t('projects.liveDemo')}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
