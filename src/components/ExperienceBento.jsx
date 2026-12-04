import React from 'react';
import { Plus, Trash2, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import EditableText from './EditableText';
import ProjectLogo from './ProjectLogo';

export default function ExperienceBento({ onSelectProject }) {
  const {
    data,
    updateExperienceItem,
    updateExperienceHighlight,
    addExperienceHighlight,
    removeExperienceHighlight,
    isEditing
  } = usePortfolio();
  const { experience, projects } = data;

  const findProjectById = (id) => projects.find((p) => p.id === id);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-2 border-b border-slate-200/70 dark:border-slate-800/70">
        <div>
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium block mb-1">
            02 / Experience
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a0f1f] dark:text-white">
            Work History
          </h2>
          <p className="font-editorial text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            5 years of production frontend &amp; full-stack engineering at WeyBee Solutions Pvt Ltd.
          </p>
        </div>

        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 self-start sm:self-auto pb-1">
          Oct 2021 – Oct 2026
        </span>
      </div>

      <div className="relative pl-5 sm:pl-8 border-l-2 border-[#cbd5e1]/80 dark:border-[#1f2c4d] space-y-6 sm:space-y-8 ml-1.5 sm:ml-2">
        {experience.map((job) => (
          <div key={job.id} className="relative surface-static rounded-2xl p-4 sm:p-6 space-y-4">
            <span className="absolute -left-[27px] sm:-left-[39px] top-6 w-3 h-3 rounded-full bg-blue-600 dark:bg-blue-400 ring-4 ring-[#f5f7fb] dark:ring-[#060812]" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <ProjectLogo projectId="weybee" size="sm" />
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-[#0a0f1f] dark:text-white">
                    <EditableText
                      value={job.role}
                      onSave={(val) => updateExperienceItem(job.id, 'role', val)}
                    />
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5">
                    <EditableText
                      value={job.company}
                      onSave={(val) => updateExperienceItem(job.id, 'company', val)}
                      className="text-slate-700 dark:text-slate-200 font-medium"
                    />
                    <span>·</span>
                    <EditableText
                      value={job.location}
                      onSave={(val) => updateExperienceItem(job.id, 'location', val)}
                    />
                  </div>
                </div>
              </div>

              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 self-start sm:self-auto shrink-0">
                <EditableText
                  value={job.period}
                  onSave={(val) => updateExperienceItem(job.id, 'period', val)}
                />
              </span>
            </div>

            {job.projectsOwned && job.projectsOwned.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
                {job.projectsOwned.map((owned) => {
                  const matchedProj = findProjectById(owned.id);
                  return (
                    <button
                      key={owned.id}
                      type="button"
                      onClick={() => matchedProj && onSelectProject && onSelectProject(matchedProj)}
                      className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl border border-slate-200/90 dark:border-[#1f2c4d] bg-white/75 dark:bg-[#0d1224]/75 hover:border-blue-500/60 text-left transition-colors group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ProjectLogo projectId={owned.id} size="xs" />
                        <div className="min-w-0">
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 block truncate">
                            {owned.name}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 block truncate">
                            {owned.badge}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight size={13} className="text-slate-400 group-hover:text-blue-500 shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}

            <ul className="space-y-2 font-editorial text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {job.highlights.map((point, i) => (
                <li key={i} className="flex items-start gap-2.5 group/bullet">
                  <span className="text-blue-600 dark:text-blue-400 font-bold select-none mt-0.5">›</span>
                  <div className="flex-1">
                    <EditableText
                      value={point}
                      onSave={(val) => updateExperienceHighlight(job.id, i, val)}
                      multiline={true}
                      className="w-full"
                    />
                  </div>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => removeExperienceHighlight(job.id, i)}
                      className="opacity-0 group-hover/bullet:opacity-100 text-red-500 hover:text-red-600 p-1 transition-opacity"
                      title="Delete highlight"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </li>
              ))}
            </ul>

            {isEditing && (
              <button
                type="button"
                onClick={() => addExperienceHighlight(job.id)}
                className="flex items-center gap-1 text-xs font-mono font-bold text-blue-600 hover:text-blue-700 pt-1"
              >
                <Plus size={13} />
                <span>Add Highlight</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
