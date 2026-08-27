import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  Download,
  Mail,
  MapPin,
  Globe,
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle2,
  Code2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';
import { PROFILE_INFO, EXPERIENCES, ACHIEVEMENTS, SKILL_CATEGORIES } from '../data/initialData';

export const ResumeModal: React.FC = () => {
  const { lang, t } = useLanguage();
  const { isResumeModalOpen, setIsResumeModalOpen } = useProjects();

  if (!isResumeModalOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsResumeModalOpen(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md print:hidden"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 text-left my-auto print:max-h-none print:shadow-none print:border-none"
        >
          {/* Top Actions Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 print:hidden">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
              <span className="font-bold text-sm text-slate-900 dark:text-white">
                {PROFILE_INFO.name} — Curriculum Vitae
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Chop etish / PDF</span>
              </button>

              <button
                id="close-resume-modal-btn"
                onClick={() => setIsResumeModalOpen(false)}
                className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable CV Content */}
          <div className="p-8 sm:p-10 overflow-y-auto space-y-8 flex-1 bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            
            {/* CV Header */}
            <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {PROFILE_INFO.name}
                </h1>
                <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
                  {lang === 'uz' ? PROFILE_INFO.titleUz : PROFILE_INFO.titleEn}
                </p>
              </div>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blue-500" />
                  <span>{PROFILE_INFO.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{PROFILE_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-indigo-500" />
                  <span>github.com/developer</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Professional Xulosa
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lang === 'uz' ? PROFILE_INFO.bioUz : PROFILE_INFO.bioEn}
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-blue-500" />
                <span>Ish Tajribasi</span>
              </h3>

              <div className="space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {lang === 'uz' ? exp.role : exp.roleEn} —{' '}
                        <span className="text-blue-600 dark:text-cyan-400 font-medium">
                          {exp.company}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 font-medium">
                        {lang === 'uz' ? exp.period : exp.periodEn} | {exp.location}
                      </div>
                    </div>

                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 pl-1">
                      {(lang === 'uz' ? exp.description : exp.descriptionEn).map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Tech Stack */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Asosiy Texnik Ko'nikmalar
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {SKILL_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {lang === 'uz' ? cat.name : cat.nameEn}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-emerald-500" />
                <span>Ta'lim & Xalqaro Sertifikatlar</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {ACHIEVEMENTS.map((ach) => (
                  <div key={ach.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {lang === 'uz' ? ach.title : ach.titleEn}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {ach.issuer} ({ach.year})
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
