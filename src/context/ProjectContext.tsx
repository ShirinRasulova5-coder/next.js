import React, { createContext, useContext, useEffect, useState } from 'react';
import { Project, CategoryType, ActiveTab } from '../types';
import { INITIAL_PROJECTS } from '../data/initialData';

// ============================================================================
// LOYIHALAR KONTEKSTI (Project Context State Interface)
// ============================================================================
interface ProjectContextType {
  projects: Project[];
  selectedCategory: CategoryType;
  setSelectedCategory: (cat: CategoryType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: 'newest' | 'featured';
  setSortBy: (sort: 'newest' | 'featured') => void;
  // Loyiha qo'shish, tahrirlash va o'chirish
  addProject: (newProj: Omit<Project, 'id' | 'isCustom'>) => void;
  updateProject: (id: string, updated: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  resetDefaultProjects: () => void;
  // Modal oynalar
  selectedProject: Project | null;
  setSelectedProject: (proj: Project | null) => void;
  editingProject: Project | null;
  setEditingProject: (proj: Project | null) => void;
  isUploadModalOpen: boolean;
  setIsUploadModalOpen: (open: boolean) => void;
  isResumeModalOpen: boolean;
  setIsResumeModalOpen: (open: boolean) => void;
  // Navigatsiya sahifasi
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  filteredProjects: Project[];
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

// ============================================================================
// LOYIHALAR PROVIDERI (Project Provider Component)
// ============================================================================
export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Loyihalarni brauzer xotirasidan (localStorage) yuklash yoki boshlang'ich 4 ta loyihani olish
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('portfolio_projects_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Loyihalarni xotiradan yuklashda xatolik:', e);
    }
    return INITIAL_PROJECTS;
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'featured'>('newest');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  // Har safar loyihalar o'zgarganda localStorage ga saqlash
  useEffect(() => {
    try {
      localStorage.setItem('portfolio_projects_v5', JSON.stringify(projects));
    } catch (e) {
      console.error('Loyihalarni localStorage ga saqlashda xatolik:', e);
    }
  }, [projects]);

  // Yangi loyiha qo'shish funksiyasi
  const addProject = (newProj: Omit<Project, 'id' | 'isCustom'>) => {
    const project: Project = {
      ...newProj,
      id: 'proj-' + Date.now(),
      isCustom: true,
    };
    setProjects((prev) => [project, ...prev]);
  };

  // Mavjud loyihani tahrirlash funksiyasi
  const updateProject = (id: string, updated: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated, isCustom: true } : item))
    );
    if (selectedProject?.id === id) {
      setSelectedProject((prev) => (prev ? { ...prev, ...updated } : null));
    }
  };

  // Loyihani o'chirish funksiyasi
  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (selectedProject?.id === id) {
      setSelectedProject(null);
    }
  };

  // Boshlang'ich 4 ta loyihaga qaytarish
  const resetDefaultProjects = () => {
    setProjects(INITIAL_PROJECTS);
  };

  // Loyihalarni qidiruv va kategoriya bo'yicha saralash
  const filteredProjects = projects
    .filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        (project.titleEn && project.titleEn.toLowerCase().includes(q)) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
      }
      return parseInt(b.date || '2024') - parseInt(a.date || '2024');
    });

  return (
    <ProjectContext.Provider
      value={{
        projects,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        addProject,
        updateProject,
        deleteProject,
        resetDefaultProjects,
        selectedProject,
        setSelectedProject,
        editingProject,
        setEditingProject,
        isUploadModalOpen,
        setIsUploadModalOpen,
        isResumeModalOpen,
        setIsResumeModalOpen,
        activeTab,
        setActiveTab,
        filteredProjects,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

// Maxsus Hook
export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects Hooki ProjectProvider ichida chaqirilishi kerak');
  }
  return context;
};
