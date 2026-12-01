import React, { useState, useRef, useEffect } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { useSecretSequence } from './hooks/useSecretSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsBento from './components/ProjectsBento';
import ExperienceBento from './components/ExperienceBento';
import EngineeringLabs from './components/EngineeringLabs';
import SkillsBento from './components/SkillsBento';
import ContactBento from './components/ContactBento';
import Footer from './components/Footer';
import CommandMenu from './components/CommandMenu';
import AdminToolbar from './components/AdminToolbar';
import AuthModal from './components/AuthModal';
import RecruiterModal from './components/RecruiterModal';
import ProjectCaseStudyModal from './components/ProjectCaseStudyModal';
import Spotlight from './components/Spotlight';
import CustomCursor from './components/CustomCursor';

function PortfolioContent() {
  const { data, isAdmin, isEditing, toggleEditing, toggleTheme } = usePortfolio();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isRecruiterOpen, setIsRecruiterOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('projects');

  const projectsRef = useRef(null);
  const labsRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  useSecretSequence(['v edit', 'vspace edit'], () => {
    if (!isAdmin) {
      setIsAuthOpen(true);
    } else {
      toggleEditing();
    }
  });

  useEffect(() => {
    const sections = [
      { id: 'projects', ref: projectsRef },
      { id: 'experience', ref: experienceRef },
      { id: 'engineering-labs', ref: labsRef },
      { id: 'skills', ref: skillsRef },
      { id: 'contact', ref: contactRef }
    ];

    const handleScroll = () => {
      const anchorY = window.innerHeight * 0.3;
      let currentActive = sections[0].id;

      for (const s of sections) {
        const el = s.ref.current;
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentActive = s.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        currentActive = 'contact';
      }

      setActiveSection(currentActive);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId === 'remote-readiness' ? 'contact' : sectionId);
    const map = {
      projects: projectsRef,
      'engineering-labs': labsRef,
      'remote-readiness': contactRef,
      experience: experienceRef,
      skills: skillsRef,
      contact: contactRef
    };
    const target = map[sectionId];
    if (target && target.current) {
      target.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] dark:bg-[#060812] text-[#0a0f1f] dark:text-[#f8fafc] font-sans antialiased bg-grid-pattern relative transition-colors duration-300">
      <div className="film-grain-overlay no-print" aria-hidden="true" />
      <Spotlight />
      <CustomCursor />

      {isEditing && (
        <div className="bg-blue-600 text-white text-xs font-mono py-1 px-4 text-center sticky top-0 z-50 flex items-center justify-center gap-2 shadow-sm font-semibold">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>IN-PLACE EDITING ACTIVE: Click any text with a dashed border to edit. Changes save to your browser.</span>
        </div>
      )}

      <Navbar
        onOpenCommand={() => setIsCommandOpen(true)}
        onNavigate={handleNavigate}
        onOpenRecruiterModal={() => setIsRecruiterOpen(true)}
        activeSection={activeSection}
      />

      <main className="max-w-5xl mx-auto px-5 sm:px-8 sm:border-x border-[#dce5f2]/80 dark:border-[#1a2442]/80 space-y-20 sm:space-y-28 relative z-10 pb-24">
        <Hero
          onNavigate={handleNavigate}
          onOpenRecruiterModal={() => setIsRecruiterOpen(true)}
          onSelectProject={setSelectedProject}
        />

        <section ref={projectsRef} className="scroll-mt-24">
          <ProjectsBento onSelectProject={setSelectedProject} />
        </section>

        <section ref={experienceRef} className="scroll-mt-24">
          <ExperienceBento onSelectProject={setSelectedProject} />
        </section>

        <section ref={labsRef} className="scroll-mt-24">
          <EngineeringLabs />
        </section>

        <section ref={skillsRef} className="scroll-mt-24">
          <SkillsBento />
        </section>

        <section ref={contactRef} className="scroll-mt-24">
          <ContactBento />
        </section>

        <Footer onNavigate={handleNavigate} />
      </main>

      <CommandMenu
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onToggle={() => setIsCommandOpen((prev) => !prev)}
        onNavigate={handleNavigate}
        onOpenRecruiterModal={() => setIsRecruiterOpen(true)}
        toggleTheme={toggleTheme}
        projects={data.projects}
        onSelectProject={setSelectedProject}
      />

      <RecruiterModal
        isOpen={isRecruiterOpen}
        onClose={() => setIsRecruiterOpen(false)}
        onSelectProject={setSelectedProject}
      />

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <AdminToolbar />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}
