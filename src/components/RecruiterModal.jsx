import React, { useState, useEffect } from 'react';
import { X, Check, Copy, Clock, Globe, Briefcase, FileDown, Mail, Zap } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectLogo from './ProjectLogo';

export default function RecruiterModal({ isOpen, onClose, onSelectProject }) {
  const { data } = usePortfolio();
  const { personal, projects } = data;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const candidatePitch = `Candidate Dossier: ${personal.name}
Role: Front-End Engineer (SDE 2) / Full-Stack Engineer (React, Next.js, TypeScript, C# .NET, Node.js Fastify)
Experience: 5 Years Production (Oct 2021 – Oct 2026 | 4.2 yrs on Syncware)
Location: ${personal.location}
Timezone Overlap: 4-5 hours daily with EST / PST / CET
Email: ${personal.email} | Phone: +91-${personal.phone}
LinkedIn: https://${personal.linkedin}
GitHub: https://${personal.github}

Shipped Projects & Impact:
• Syncware Platform (4.2 yrs, syncware.com): Sole frontend engineer owning 100+ screens across 3 React apps (Syncware App, Admin App ~20 screens, Retailer App ~30-40 screens); migrated 50-60 ASP.NET Web Forms, upgraded React 13→17 in ~2 days, refactored ~6,000-line grid to ~2,000 lines, built concurrency hook, Shopify GraphQL migration, Stripe, RBAC, Segment/UserMaven, and C#/.NET export workers.
• Angolaid (2 Months): Built Next.js Developer Portal (API docs UI) from scratch, refactored ~6,000 & ~2,000-line components down to ~600 & ~400 lines, added TypeScript + Zod, Python ML & Kotlin/Swift mobile scanning (OpenCV, ML Kit, VisionCamera).
• Everywatch CMS (6 Months 0→1): Sole frontend developer shipping CMS across 15+ .NET Web APIs; built JSON schema dynamic form engine, rich-text editor, photo gallery, and memoized grids.
• EcomFinance Analytics (Live App): Next.js 14 App Router, TypeScript, SheetJS + Zod 1,000+ row Excel parser, TanStack Table, Recharts & Supabase PostgreSQL (RLS).
• SolarTube (Live App): Distraction-free YouTube learning PWA (React, TypeScript, Vite, Zustand, React Query, Fastify, Supabase, Firebase Auth, node-cron).`;

  const handleCopyPitch = () => {
    navigator.clipboard.writeText(candidatePitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#e2e8f4] dark:border-[#1e2947] flex items-center justify-between bg-slate-50/80 dark:bg-[#0a0f20]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/25">
              <Zap size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#0a0f1f] dark:text-white">
                  Recruiter Fast-Track Packet
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
                  30s Snapshot
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Updated resume summary & official shipped project logos
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close Recruiter Modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto custom-scrollbar text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-[#e2e8f4] dark:border-[#1e2947]">
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">
                <Briefcase size={14} className="text-blue-600 dark:text-blue-400" />
                <span>Experience</span>
              </div>
              <p className="font-bold text-[#0a0f1f] dark:text-slate-100">5 Years</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Oct 2021 – Oct 2026</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-[#e2e8f4] dark:border-[#1e2947]">
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">
                <Globe size={14} className="text-blue-600 dark:text-blue-400" />
                <span>Target Roles</span>
              </div>
              <p className="font-bold text-blue-600 dark:text-blue-400">SDE 2 / Full-Stack</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Open to Global Remote</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-[#e2e8f4] dark:border-[#1e2947]">
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">
                <Clock size={14} className="text-indigo-600 dark:text-indigo-400" />
                <span>Timezone Overlap</span>
              </div>
              <p className="font-bold text-[#0a0f1f] dark:text-slate-100">4–5 Hours Daily</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">EST / PST / CET</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {[
                'React.js (v18/v19)',
                'Next.js (App Router)',
                'TypeScript',
                'Redux Toolkit',
                'Zustand',
                'TanStack Query / Table',
                'Tailwind CSS',
                'C# / .NET Web API',
                'Node.js (Fastify)',
                'Python',
                'SQL Server',
                'PostgreSQL / Supabase',
                'GraphQL',
                'Zod'
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-[#e2e8f4] dark:border-slate-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Shipped Products (Click to Inspect Full Work)
            </h4>
            <div className="space-y-2">
              {projects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onSelectProject) onSelectProject(proj);
                  }}
                  className="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-[#e2e8f4] dark:border-[#1e2947] hover:border-blue-500/60 transition-all flex items-start gap-3"
                >
                  <ProjectLogo projectId={proj.id} size="sm" className="mt-0.5" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-xs sm:text-sm text-[#0a0f1f] dark:text-white">{proj.name}</strong>
                      <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-bold">{proj.period}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-4 border-t border-[#e2e8f4] dark:border-[#1e2947] bg-slate-50/80 dark:bg-[#0a0f20] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={handleCopyPitch}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs transition-all shadow-sm active:scale-95"
          >
            {copied ? (
              <>
                <Check size={15} />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy size={15} />
                <span>1-Click Copy ATS/Slack Summary</span>
              </>
            )}
          </button>

          <div className="grid grid-cols-2 sm:flex items-center gap-2">
            <a
              href="/Viren_Ujjainiya_Resume.pdf"
              download="Viren_Ujjainiya_Resume.pdf"
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-white dark:bg-slate-800 border border-[#e2e8f4] dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-500 font-semibold text-xs transition-all"
            >
              <FileDown size={14} className="text-blue-600 dark:text-blue-400" />
              <span>Resume PDF</span>
            </a>

            <a
              href={`mailto:${personal.email}?subject=Engineering Opportunity`}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-[#0a0f1f] dark:bg-white text-white dark:text-[#0a0f1f] font-semibold text-xs hover:bg-blue-600 dark:hover:bg-blue-100 transition-all shadow-sm"
            >
              <Mail size={14} />
              <span>Email Viren</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
