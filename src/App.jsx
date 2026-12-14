import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('pv-theme');
    return saved ? saved === 'dark' : true;
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSkillFilter, setActiveSkillFilter] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('pv-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('pv-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleSelectSkill = (skill) => {
    setActiveSkillFilter(skill);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-obsidian-950 dark:text-slate-100">
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ExperienceSection />
        <ProjectsSection
          activeSkillFilter={activeSkillFilter}
          onClearSkillFilter={() => setActiveSkillFilter(null)}
        />
        <SkillsSection onSelectSkill={handleSelectSkill} />
        <AchievementsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-8 dark:border-slate-800/80 dark:bg-obsidian-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              LeetCode
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              Resume
            </button>
          </div>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
