import React, { useState, useEffect } from 'react';
import { Copy, Check, ArrowRight, FileDown } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import EditableText from './EditableText';
import ProjectLogo from './ProjectLogo';

const IMPACT_STATS = [
  { id: '01', value: '5 Yrs', label: 'Production Experience' },
  { id: '02', value: '100+', label: 'Enterprise Screens' },
  { id: '03', value: '3 Apps', label: 'Syncware Architecture' },
  { id: '04', value: '6k → 600', label: 'Refactor Scale' }
];

export default function Hero({ onNavigate, onOpenRecruiterModal, onSelectProject }) {
  const { data, updatePersonal } = usePortfolio();
  const { personal, projects } = data;
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const tick = () => {
      setIstTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="pt-8 pb-2 sm:pt-18 sm:pb-6 relative">
      <div className="max-w-3xl space-y-6 sm:space-y-7">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50/90 dark:bg-blue-500/15 border border-blue-200/80 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-blue-400" />
            </span>
            <EditableText
              value={personal.availability || 'Open to Global Remote'}
              onSave={(val) => updatePersonal('availability', val)}
            />
          </span>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">/</span>
          <EditableText
            value={personal.role}
            onSave={(val) => updatePersonal('role', val)}
            className="text-slate-700 dark:text-slate-300 font-medium"
          />
          {istTime && (
            <>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              <span className="text-slate-500 dark:text-slate-400 whitespace-nowrap">
                IST {istTime}
              </span>
            </>
          )}
        </div>

        <div className="space-y-3.5 sm:space-y-4">
          <h1 className="text-[34px] sm:text-5xl md:text-[54px] font-extrabold tracking-tight text-[#0a0f1f] dark:text-white leading-[1.06]">
            <span className="inline-block">
              <EditableText
                value={personal.name}
                onSave={(val) => updatePersonal('name', val)}
                className="text-gradient-cobalt"
              />
              <span>.</span>
            </span>
            <span className="block text-[22px] sm:text-4xl md:text-[42px] font-semibold text-slate-700 dark:text-slate-200 leading-[1.2] sm:leading-[1.16] mt-1.5">
              Building scalable enterprise &amp; web products.
            </span>
          </h1>

          <div className="font-editorial text-[13.5px] sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            <EditableText
              value={personal.summary}
              onSave={(val) => updatePersonal('summary', val)}
              multiline={true}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-2.5 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 pt-1 no-print">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-semibold transition-colors shadow-xs min-h-[42px]"
          >
            <span>Explore Work</span>
            <ArrowRight size={14} />
          </button>

          <div className="grid grid-cols-2 gap-2 sm:contents">
            <button
              type="button"
              onClick={onOpenRecruiterModal}
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl border border-[#cfd9ea] dark:border-[#1f2c4d] hover:border-blue-500/60 bg-white/85 dark:bg-[#0b1021]/85 text-[#0a0f1f] dark:text-slate-100 text-xs sm:text-[13px] font-semibold transition-colors min-h-[42px]"
            >
              <span>Recruiter Brief</span>
              <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400">30s</span>
            </button>

            <a
              href="/Viren_Ujjainiya_Resume.pdf"
              download="Viren_Ujjainiya_Resume.pdf"
              data-cursor-label="Download ↗"
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2.5 rounded-xl border border-[#cfd9ea] dark:border-[#1f2c4d] hover:border-blue-500/60 bg-white/85 dark:bg-[#0b1021]/85 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors min-h-[42px]"
              title="Download Latest Resume PDF"
            >
              <FileDown size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <span>Resume PDF</span>
            </a>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg bg-white/50 dark:bg-[#0b1021]/40 sm:bg-transparent border border-slate-200/60 dark:border-[#1f2c4d]/60 sm:border-0"
          >
            {copied ? <Check size={13} className="text-blue-600 dark:text-blue-400 shrink-0" /> : <Copy size={13} className="shrink-0" />}
            <span className="truncate">{copied ? 'Email copied' : personal.email}</span>
          </button>
        </div>
      </div>

      {/* Architectural Geometric Metrics Bar with Swiss Corner Registrations */}
      <div className="mt-9 sm:mt-12 relative">
        <span className="hidden sm:block absolute -top-2.5 -left-1.5 text-[11px] font-mono text-blue-600/50 dark:text-blue-400/50 select-none" aria-hidden="true">+</span>
        <span className="hidden sm:block absolute -top-2.5 -right-1.5 text-[11px] font-mono text-blue-600/50 dark:text-blue-400/50 select-none" aria-hidden="true">+</span>
        <span className="hidden sm:block absolute -bottom-2.5 -left-1.5 text-[11px] font-mono text-blue-600/50 dark:text-blue-400/50 select-none" aria-hidden="true">+</span>
        <span className="hidden sm:block absolute -bottom-2.5 -right-1.5 text-[11px] font-mono text-blue-600/50 dark:text-blue-400/50 select-none" aria-hidden="true">+</span>

        <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#cfd9ea] dark:border-[#1f2c4d] rounded-xl overflow-hidden bg-white/86 dark:bg-[#0b1021]/82 shadow-2xs backdrop-blur-xs [&>*]:border-[#cfd9ea] dark:[&>*]:border-[#1f2c4d] [&>*:nth-child(odd)]:border-r sm:[&>*]:border-r sm:[&>*:last-child]:border-r-0 [&>*:nth-child(-n+2)]:border-b sm:[&>*:nth-child(-n+2)]:border-b-0">
          {IMPACT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="px-3.5 sm:px-4 py-3 sm:py-3.5 space-y-0.5 hover:bg-blue-50/50 dark:hover:bg-blue-500/5 transition-colors relative"
            >
              <span className="absolute top-2 right-2.5 text-[9px] font-mono text-slate-400/75 dark:text-slate-600">
                {stat.id}
              </span>
              <div className="text-base sm:text-xl font-extrabold tracking-tight text-[#0a0f1f] dark:text-white font-mono">
                {stat.value}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tactile Official Project Logos Index */}
      <div className="mt-6 sm:mt-7 space-y-2 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 no-print">
        <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 block sm:inline sm:mr-1 shrink-0">
          Shipped products
        </span>
        <div className="grid grid-cols-2 sm:contents gap-2">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              data-cursor-label="Inspect ↗"
              onClick={() => onSelectProject && onSelectProject(proj)}
              className={`group inline-flex items-center gap-2 px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-lg border border-[#d8e1f0] dark:border-[#1e2947] bg-white/85 dark:bg-[#0b1021]/85 hover:border-blue-500/60 hover:-translate-y-0.5 transition-all ${
                idx === projects.length - 1 ? 'col-span-2 sm:col-span-1 justify-center sm:justify-start' : ''
              }`}
              title={`Inspect ${proj.name}`}
            >
              <ProjectLogo projectId={proj.id} size="xs" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                {proj.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
