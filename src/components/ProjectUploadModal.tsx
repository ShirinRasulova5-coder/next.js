import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  UploadCloud,
  Image as ImageIcon,
  Check,
  Sparkles,
  Link,
  Github,
  Layers,
  FileText,
  Tag,
  Plus,
  Save
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../context/ProjectContext';
import { CategoryType } from '../types';

// ============================================================================
// TAYYOR SHABLON RASMLAR RO'YXATI (Developer Presets)
// ============================================================================
const PRESET_IMAGES = [
  {
    label: 'React Portfolio',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'E-Commerce Do\'kon',
    url: 'https://images.unsplash.com/photo-1556742049-0a67e55722c0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Dashboard & Statistika',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'AI & Modern Web',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Veb Dizayn & Landing',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Mobil Veb Ilova',
    url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
  },
];

// ============================================================================
// LOYIHA KIRITISH VA TAHRIRLASH MODAL OYNASI (Project Upload & Edit Modal)
// ============================================================================
export const ProjectUploadModal: React.FC = () => {
  const { lang, t } = useLanguage();
  const {
    isUploadModalOpen,
    setIsUploadModalOpen,
    editingProject,
    setEditingProject,
    addProject,
    updateProject
  } = useProjects();

  // Forma holati
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('react');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [tags, setTags] = useState('React, Tailwind CSS, JavaScript');
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [metrics, setMetrics] = useState('100% Moslashuvchan & Tezkor');
  const [featured, setFeatured] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Tahrirlash rejimida mavjud loyiha ma'lumotlarini formaga to'ldirish
  useEffect(() => {
    if (editingProject) {
      setTitle(editingProject.title);
      setCategory(editingProject.category || 'react');
      setDescription(editingProject.description);
      setLongDescription(editingProject.longDescription || '');
      setTags(editingProject.tags.join(', '));
      setImage(editingProject.image);
      setCustomImageUrl(editingProject.image);
      setLiveUrl(editingProject.liveUrl || '');
      setGithubUrl(editingProject.githubUrl || '');
      setMetrics(editingProject.metrics || '');
      setFeatured(!!editingProject.featured);
    } else {
      // Yangi loyiha uchun boshlang'ich qiymatlar
      setTitle('');
      setCategory('react');
      setDescription('');
      setLongDescription('');
      setTags('React, JavaScript, CSS');
      setImage(PRESET_IMAGES[0].url);
      setCustomImageUrl('');
      setLiveUrl('https://');
      setGithubUrl('https://github.com');
      setMetrics('100% Moslashuvchan');
      setFeatured(false);
    }
  }, [editingProject, isUploadModalOpen]);

  if (!isUploadModalOpen) return null;

  // Fayldan rasm yuklash (Base64)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImage(reader.result);
          setCustomImageUrl('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Loyihani saqlash (qo'shish yoki tahrirlash)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert(lang === 'uz' ? 'Iltimos, loyiha nomi va tavsifini kiriting!' : 'Please enter project title and description!');
      return;
    }

    const parsedTags = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const projectData = {
      title: title.trim(),
      titleEn: title.trim(),
      category,
      description: description.trim(),
      descriptionEn: description.trim(),
      longDescription: longDescription.trim() || description.trim(),
      longDescriptionEn: longDescription.trim() || description.trim(),
      tags: parsedTags.length > 0 ? parsedTags : ['React', 'JavaScript', 'CSS'],
      image: customImageUrl.trim() || image,
      liveUrl: liveUrl.trim() || undefined,
      githubUrl: githubUrl.trim() || undefined,
      metrics: metrics.trim() || undefined,
      metricsEn: metrics.trim() || undefined,
      date: new Date().getFullYear().toString(),
      featured,
    };

    if (editingProject) {
      updateProject(editingProject.id, projectData);
    } else {
      addProject(projectData);
    }

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setIsUploadModalOpen(false);
      setEditingProject(null);
    }, 900);
  };

  const handleClose = () => {
    setIsUploadModalOpen(false);
    setEditingProject(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Orqa qorong'u fon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Qutisi */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 text-left my-auto"
        >
          {/* Sarlavha qismi */}
          <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-900/50">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{editingProject ? 'Mavjud Loyihani Tahrirlash' : 'Yangi Loyiha Kiritish'}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {editingProject ? `Tahrirlash: ${editingProject.title}` : t('upload.modalTitle')}
              </h3>
            </div>

            <button
              id="close-upload-modal-btn"
              onClick={handleClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Muvaffaqiyat bildirishnomasi */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-emerald-500 text-white px-6 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 justify-center"
              >
                <Check className="w-4 h-4" />
                <span>{t('upload.success')}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Forma maydonlari */}
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
            {/* 1. Loyiha nomi va Kategoriya */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {t('upload.fieldTitle')}
                </label>
                <input
                  id="input-project-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Masalan: Mening 1-saytim (Portfolio)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm border border-transparent focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {t('upload.fieldCategory')}
                </label>
                <select
                  id="input-project-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryType)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm border border-transparent focus:border-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="react">React</option>
                  <option value="nextjs">Next.js</option>
                  <option value="frontend">JavaScript / Frontend</option>
                  <option value="htmlcss">HTML & CSS</option>
                  <option value="ai">Sun'iy Intellekt (AI)</option>
                </select>
              </div>
            </div>

            {/* 2. Qisqacha tavsif */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {t('upload.fieldDesc')}
              </label>
              <textarea
                id="input-project-desc"
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Saytingiz nimaga mo'ljallangan va qanday imkoniyatlari borligini qisqacha yozing..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm border border-transparent focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* 3. Texnologiyalar (Teglar) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-blue-500" />
                <span>{t('upload.fieldTags')}</span>
              </label>
              <input
                id="input-project-tags"
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="React, JavaScript, Tailwind CSS, Git"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm border border-transparent focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* 4. Rasm tanlash (Shablon, Fayl yoki URL) */}
            <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t('upload.fieldImage')}</span>
              </label>

              {/* Tanlangan rasm ko'rinishi */}
              <div className="relative aspect-[16/8] w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-700">
                <img
                  src={customImageUrl || image}
                  alt="Preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Fayl yuklash tugmasi */}
              <div className="flex flex-wrap gap-2 items-center">
                <label className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer">
                  <UploadCloud className="w-4 h-4 text-blue-500" />
                  <span>Kompyuterdan rasm yuklash</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Tayyor shablon rasmlar */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t('upload.choosePreset')}
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {PRESET_IMAGES.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setImage(preset.url);
                        setCustomImageUrl('');
                      }}
                      className={`relative aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        image === preset.url && !customImageUrl
                          ? 'border-blue-600 ring-2 ring-blue-500/40'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. Havolalar: Live Demo va GitHub */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Link className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t('upload.fieldLiveUrl')}</span>
                </label>
                <input
                  id="input-project-liveurl"
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://mysite.vercel.app"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm border border-transparent focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Github className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                  <span>{t('upload.fieldGithubUrl')}</span>
                </label>
                <input
                  id="input-project-githuburl"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/username/project"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm border border-transparent focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* 6. Ko'rsatkich va Asosiy loyiha belgisi */}
            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {t('upload.fieldMetrics')}
                </label>
                <input
                  id="input-project-metrics"
                  type="text"
                  value={metrics}
                  onChange={(e) => setMetrics(e.target.value)}
                  placeholder="Masalan: 100% Moslashuvchan & Tezkor"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm border border-transparent focus:border-blue-500 focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-100 dark:bg-slate-800 cursor-pointer">
                <input
                  id="input-project-featured"
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {t('upload.fieldFeatured')}
                </span>
              </label>
            </div>

            {/* Amallar tugmalari */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors cursor-pointer"
              >
                {t('upload.cancelBtn')}
              </button>

              <button
                id="submit-project-btn"
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold shadow-md shadow-blue-500/25 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{t('upload.submitBtn')}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
