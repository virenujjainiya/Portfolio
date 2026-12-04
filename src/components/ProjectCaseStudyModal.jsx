import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Layers, Calendar, Building2, UserCheck } from 'lucide-react';
import ProjectLogo from './ProjectLogo';
import SyncwarePreview from './previews/SyncwarePreview';
import AngolaidPreview from './previews/AngolaidPreview';
import EverywatchPreview from './previews/EverywatchPreview';
import EcomFinancePreview from './previews/EcomFinancePreview';
import SolarTubePreview from './previews/SolarTubePreview';

const PREVIEW_MAP = {
  syncware: SyncwarePreview,
  angolaid: AngolaidPreview,
  everywatch: EverywatchPreview,
  ecomfinance: EcomFinancePreview,
  solartube: SolarTubePreview
};

export default function ProjectCaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const PreviewComponent = PREVIEW_MAP[project.id];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-[#e2e8f4] dark:border-[#1e2947] bg-slate-50/90 dark:bg-[#0a0f20] flex items-start justify-between gap-3 sm:gap-4">
          <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
            <ProjectLogo projectId={project.id} size="md" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 font-bold">
                  <Building2 size={12} /> {project.company}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar size={12} /> {project.period}
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-extrabold text-[#0a0f1f] dark:text-white mt-0.5 leading-tight">
                {project.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-center gap-1.5 mt-0.5 font-medium">
                <UserCheck size={13} className="text-blue-600 dark:text-blue-400 shrink-0" />
                <span>{project.role}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-sm"
              >
                <span>{project.linkLabel || 'Visit Site'}</span>
                <ExternalLink size={13} />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close Case Study"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-7 overflow-y-auto custom-scrollbar space-y-5 sm:space-y-6">
          <div className="space-y-4">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="sm:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-xs"
              >
                <span>Visit {project.linkLabel || 'Site'}</span>
                <ExternalLink size={12} />
              </a>
            )}
            <p className="font-editorial text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {project.metrics && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947]"
                  >
                    <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                      {m.label}
                    </span>
                    <span className="text-base font-extrabold text-[#0a0f1f] dark:text-white mt-0.5 block">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {PreviewComponent && (
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                Interactive preview
              </h4>
              <PreviewComponent />
            </div>
          )}

          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
              <Layers size={14} />
              <span>What I built &amp; owned</span>
            </h4>

            {project.workBreakdown ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {project.workBreakdown.map((group) => (
                  <div
                    key={group.title}
                    className="p-4 rounded-xl bg-slate-50/90 dark:bg-slate-900/55 border border-slate-200/80 dark:border-[#1e2947] space-y-2.5"
                  >
                    <h5 className="text-xs sm:text-sm font-bold text-[#0a0f1f] dark:text-white border-b border-slate-200/80 dark:border-[#1e2947] pb-2">
                      {group.title}
                    </h5>
                    <ul className="space-y-2">
                      {group.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 font-editorial text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 size={14} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 font-editorial text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <CheckCircle2 size={15} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2 pt-2 border-t border-[#e2e8f4] dark:border-[#1e2947]">
            <h4 className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
              Technologies used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
