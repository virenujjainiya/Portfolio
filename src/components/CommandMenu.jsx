import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  X,
  ExternalLink,
  Mail,
  Check,
  Briefcase,
  Code,
  Sparkles,
  Sun,
  FileDown,
  Zap
} from 'lucide-react';
import ProjectLogo from './ProjectLogo';

export default function CommandMenu({
  isOpen,
  onClose,
  onToggle,
  onNavigate,
  onOpenRecruiterModal,
  toggleTheme,
  projects = [],
  onSelectProject
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions = useMemo(() => {
    const projectActions = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      title: `Inspect ${proj.name}`,
      subtitle: `${proj.role} • ${proj.period}`,
      projectId: proj.id,
      action: () => {
        if (onSelectProject) {
          onSelectProject(proj);
        } else {
          onNavigate('projects');
        }
        onClose();
      }
    }));

    return [
      {
        id: 'recruiter-packet',
        title: 'Open Recruiter Fast-Track Packet',
        subtitle: '30-second candidate snapshot & 1-click ATS pitch copy',
        icon: Zap,
        action: () => {
          if (onOpenRecruiterModal) onOpenRecruiterModal();
          onClose();
        }
      },
      ...projectActions,
      {
        id: 'theme-toggle',
        title: 'Toggle Color Theme (Dark / Light)',
        subtitle: 'Switch between Midnight Dark and Porcelain Light',
        icon: Sun,
        action: () => {
          if (toggleTheme) toggleTheme();
          onClose();
        }
      },
      {
        id: 'copy-email',
        title: 'Copy Email Address',
        subtitle: 'ujjainiyaviren2019@gmail.com',
        icon: Mail,
        action: () => {
          navigator.clipboard.writeText('ujjainiyaviren2019@gmail.com');
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      },
      {
        id: 'print-pdf',
        title: 'Download Latest Resume (PDF)',
        subtitle: 'Download Viren_Ujjainiya_Resume.pdf (5 yrs, Syncware, Angolaid, Everywatch)',
        icon: FileDown,
        action: () => {
          onClose();
          const link = document.createElement('a');
          link.href = '/Viren_Ujjainiya_Resume.pdf';
          link.download = 'Viren_Ujjainiya_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      },
      {
        id: 'section-labs',
        title: 'Jump to Engineering Labs',
        subtitle: '10k virtualized grid + concurrency hook, dynamic form engine & GraphQL pipeline',
        icon: Code,
        action: () => {
          onNavigate('engineering-labs');
          onClose();
        }
      },
      {
        id: 'section-exp',
        title: 'Jump to Work Experience',
        subtitle: 'WeyBee Solutions (5 Years • Oct 2021 – Oct 2026)',
        icon: Briefcase,
        action: () => {
          onNavigate('experience');
          onClose();
        }
      },
      {
        id: 'section-skills',
        title: 'Jump to Technical Skills',
        subtitle: 'React, Next.js, TypeScript, C# .NET, Fastify, PostgreSQL',
        icon: Sparkles,
        action: () => {
          onNavigate('skills');
          onClose();
        }
      },
      {
        id: 'github',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/virenujjainiya',
        icon: ExternalLink,
        action: () => {
          window.open('https://github.com/virenujjainiya', '_blank');
          onClose();
        }
      },
      {
        id: 'linkedin',
        title: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/ujjainiya-viren',
        icon: ExternalLink,
        action: () => {
          window.open('https://linkedin.com/in/ujjainiya-viren', '_blank');
          onClose();
        }
      }
    ];
  }, [projects, onSelectProject, onNavigate, onClose, onOpenRecruiterModal, toggleTheme]);

  const filteredActions = useMemo(
    () =>
      actions.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.subtitle.toLowerCase().includes(query.toLowerCase())
      ),
    [actions, query]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (onToggle) {
          onToggle();
        } else if (isOpen) {
          onClose();
        }
        return;
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredActions.length ? (prev + 1) % filteredActions.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredActions.length ? (prev - 1 + filteredActions.length) % filteredActions.length : 0
        );
      } else if (e.key === 'Enter' && filteredActions[selectedIndex]) {
        e.preventDefault();
        filteredActions[selectedIndex].action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onToggle, filteredActions, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 py-3.5 border-b border-[#e2e8f4] dark:border-[#1e2947] gap-3">
          <Search size={18} className="text-slate-400 shrink-0" />
          <input
            id="command-menu-search"
            name="commandMenuSearch"
            aria-label="Search projects or commands"
            type="text"
            placeholder="Search projects (Syncware, Angolaid, Everywatch, SolarTube...) or commands..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            autoFocus
            className="w-full bg-transparent text-sm text-[#0a0f1f] dark:text-slate-100 placeholder-slate-400 focus:outline-none font-sans"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded transition-colors"
            aria-label="Close Command Menu"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[21rem] overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {filteredActions.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-sans">
              No matching projects or commands found.
            </div>
          ) : (
            filteredActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => action.action()}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-sm transition-colors group ${selectedIndex === idx
                    ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-950 dark:text-blue-200'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/70'
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {action.projectId ? (
                      <ProjectLogo projectId={action.projectId} size="sm" />
                    ) : (
                      <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-[#e2e8f4] dark:border-slate-700 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0">
                        {Icon && <Icon size={16} />}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-bold text-xs sm:text-sm text-[#0a0f1f] dark:text-slate-100 truncate">
                        {action.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {action.subtitle}
                      </p>
                    </div>
                  </div>

                  {action.id === 'copy-email' && copied ? (
                    <span className="text-[11px] text-blue-700 dark:text-blue-400 font-mono flex items-center gap-1 font-bold shrink-0">
                      <Check size={12} /> Copied
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-mono shrink-0 ml-2">
                      ↵
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0a0f20] border-t border-[#e2e8f4] dark:border-[#1e2947] flex justify-between items-center text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>esc Close</span>
          </div>
          <span className="font-semibold text-slate-700 dark:text-slate-300">Quick Palette</span>
        </div>
      </div>
    </div>
  );
}
