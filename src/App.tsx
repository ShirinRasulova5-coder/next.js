import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { ProjectProvider, useProjects } from './context/ProjectContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectUploadModal } from './components/ProjectUploadModal';
import { ResumeModal } from './components/ResumeModal';

function PortfolioMain() {
  const { activeTab } = useProjects();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'home' && (
              <>
                <HeroSection />
                <ProjectsSection />
                <AboutSection />
                <SkillsSection />
                <ExperienceSection />
                <ContactSection />
              </>
            )}

            {activeTab === 'projects' && (
              <div className="pt-20">
                <ProjectsSection />
              </div>
            )}

            {activeTab === 'about' && (
              <div className="pt-20">
                <AboutSection />
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="pt-20">
                <SkillsSection />
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="pt-20">
                <ExperienceSection />
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="pt-20">
                <ContactSection />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ProjectModal />
      <ProjectUploadModal />
      <ResumeModal />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProjectProvider>
          <PortfolioMain />
        </ProjectProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
