import React, { useState } from 'react';
import { Search, Pencil, FileDown, Sun, Moon, Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'engineering-labs', label: 'Labs' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ onOpenCommand, onNavigate, onOpenRecruiterModal, activeSection }) {
  const { isAdmin, isEditing, toggleEditing, data, theme, toggleTheme } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f8fafc]/80 dark:bg-[#060812]/80 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/70 transition-colors no-print">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 text-left group shrink-0"
          title="Back to top"
        >
          <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
          <span className="font-bold text-sm tracking-tight text-[#0a0f1f] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {data.personal.name}
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-1 transition-colors whitespace-nowrap relative ${isActive
                  ? 'text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white'
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenRecruiterModal}
            className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50/95 dark:bg-blue-500/15 border border-blue-200/80 dark:border-blue-500/30 hover:bg-blue-100 dark:hover:bg-blue-500/25 transition-colors whitespace-nowrap"
            title="Open 30-Second Recruiter Fast-Track Packet"
          >
            Recruiter Brief
          </button>

          <a
            href="/Viren_Ujjainiya_Resume.pdf"
            download="Viren_Ujjainiya_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200/90 dark:border-slate-800 hover:border-blue-500/60 bg-white/80 dark:bg-[#0d1224]/80 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            title="Download Latest Resume PDF"
            aria-label="Download Resume PDF"
          >
            <FileDown size={13} className="text-blue-600 dark:text-blue-400" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/70 transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun size={15} className="text-amber-300" />
            ) : (
              <Moon size={15} className="text-indigo-600" />
            )}
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={toggleEditing}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono transition-colors ${isEditing
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                }`}
              title="Toggle Edit Mode"
            >
              <Pencil size={12} />
              <span className="hidden sm:inline">{isEditing ? 'Editing' : 'Edit'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/70 transition-colors text-xs font-mono"
            title="Open Command Menu (Ctrl/Cmd + K)"
            aria-label="Open Command Menu"
          >
            <Search size={14} />
            <span className="hidden sm:inline text-[11px] text-slate-400 dark:text-slate-500">⌘K</span>
          </button>

          <a
            href={`https://${data.personal.github}`}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/70 transition-colors"
            title="GitHub Profile"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={15} />
          </a>

          <a
            href={`https://${data.personal.linkedin}`}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/70 transition-colors"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={15} />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex md:hidden items-center justify-center w-9 h-9 rounded-lg border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            aria-label="Open Navigation Menu"
            aria-expanded={mobileMenuOpen}
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f5f7fb]/98 dark:bg-[#060812]/98 backdrop-blur-xl border-b border-[#cfd9ea] dark:border-[#1f2c4d] px-4 py-4 space-y-3.5 shadow-lg">
          <div className="grid grid-cols-2 gap-2 text-xs font-medium">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2.5 rounded-xl border text-left transition-colors flex items-center justify-between ${
                  activeSection === item.id
                    ? 'border-blue-500/50 bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-semibold'
                    : 'border-slate-200/80 dark:border-[#1f2c4d] bg-white/75 dark:bg-[#0b1021]/75 text-slate-700 dark:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400">0{idx + 1}</span>
                  <span>{item.label}</span>
                </span>
                {activeSection === item.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                )}
              </button>
            ))}
          </div>

          <div className="pt-2.5 border-t border-slate-200/75 dark:border-[#1f2c4d] space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onOpenRecruiterModal();
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs text-center transition-colors"
              >
                Recruiter Brief (30s)
              </button>
              <a
                href="/Viren_Ujjainiya_Resume.pdf"
                download="Viren_Ujjainiya_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl border border-[#cfd9ea] dark:border-[#1f2c4d] bg-white/80 dark:bg-[#0b1021]/80 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5"
              >
                <FileDown size={13} className="text-blue-600 dark:text-blue-400" />
                <span>Resume PDF</span>
              </a>
            </div>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex-1 py-2 px-3 rounded-xl border border-slate-200/80 dark:border-[#1f2c4d] bg-white/60 dark:bg-[#0b1021]/60 text-[11px] font-mono text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5"
              >
                {theme === 'dark' ? <Sun size={13} className="text-amber-300" /> : <Moon size={13} className="text-indigo-600" />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
              <a
                href={`https://${data.personal.github}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-slate-200/80 dark:border-[#1f2c4d] bg-white/60 dark:bg-[#0b1021]/60 text-slate-600 dark:text-slate-300"
                aria-label="GitHub"
              >
                <GithubIcon size={15} />
              </a>
              <a
                href={`https://${data.personal.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-slate-200/80 dark:border-[#1f2c4d] bg-white/60 dark:bg-[#0b1021]/60 text-slate-600 dark:text-slate-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
