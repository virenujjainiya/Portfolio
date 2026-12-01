import React, { useState, useEffect } from 'react';
import { Globe, Clock, CheckCircle2, MessageSquare, Layers, Sparkles } from 'lucide-react';

export default function RemoteReadinessBento() {
  const [times, setTimes] = useState({
    ist: '',
    est: '',
    pst: '',
    cet: ''
  });

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setTimes({
        ist: now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }),
        est: now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true }),
        pst: now.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', hour12: true }),
        cet: now.toLocaleTimeString('en-US', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hour12: true })
      });
    };

    updateTimes();
    const interval = setInterval(updateTimes, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="remote-readiness" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 mb-2">
            <Globe size={13} className="text-blue-600 dark:text-blue-400" />
            <span>04 / Global Remote & Engineering Process</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a0f1f] dark:text-white">
            Remote Readiness & Delivery DNA
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            Structured LLD/HLD ticket grooming, async-first execution, and global timezone overlap.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bento-card rounded-2xl p-5 sm:p-6 md:col-span-2 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#0a0f1f] dark:text-white">
                    Live Timezone Alignment
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    4–5 Hours Daily Overlap (US East / EU / UK)
                  </p>
                </div>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Open to Global Remote
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
              Based in Rajkot, India (IST), comfortably overlapping with distributed teams across <strong>US East (EST)</strong>, <strong>US West (PST)</strong>, and <strong>Europe (CET/BST)</strong> for sprint grooming, architecture pairing, and code reviews.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947]">
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block font-semibold">San Francisco (PST)</span>
              <p className="text-base sm:text-lg font-mono font-bold text-[#0a0f1f] dark:text-slate-100 mt-0.5">{times.pst || '--:--'}</p>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">UTC-8</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947]">
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block font-semibold">New York (EST)</span>
              <p className="text-base sm:text-lg font-mono font-bold text-blue-600 dark:text-blue-400 mt-0.5">{times.est || '--:--'}</p>
              <span className="text-[10px] text-blue-700 dark:text-blue-300 font-mono font-semibold">4h Overlap</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947]">
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block font-semibold">Berlin / EU (CET)</span>
              <p className="text-base sm:text-lg font-mono font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">{times.cet || '--:--'}</p>
              <span className="text-[10px] text-indigo-700 dark:text-indigo-300 font-mono font-semibold">5h Overlap</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947]">
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block font-semibold">Rajkot (IST)</span>
              <p className="text-base sm:text-lg font-mono font-bold text-[#0a0f1f] dark:text-slate-100 mt-0.5">{times.ist || '--:--'}</p>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">UTC+5:30</span>
            </div>
          </div>
        </div>

        <div className="bento-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">
                <MessageSquare size={18} />
              </div>
              <h3 className="font-bold text-base text-[#0a0f1f] dark:text-white">
                LLD/HLD & Code Reviews
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Clear pre-build specs and thorough review discipline before code reaches QA.
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <span><strong>Jira Ticket Grooming:</strong> Mapping affected modules, API contracts, edge cases & implementation do's/don'ts.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <span><strong>Re-Render & API Audits:</strong> Code reviews focused on cutting redundant API calls & extra re-renders.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={15} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <span><strong>Figma-to-UI Precision:</strong> Turning complex Figma specs into reusable component wrappers.</span>
            </div>
          </div>
        </div>

        <div className="bento-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">
                <Layers size={18} />
              </div>
              <h3 className="font-bold text-base text-[#0a0f1f] dark:text-white">
                Full-Stack Ownership
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Sole frontend owner across 100+ screens with hands-on backend & mobile collaboration.
            </p>
          </div>

          <div className="space-y-2 font-mono text-xs text-slate-600 dark:text-slate-400">
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947] flex items-center justify-between">
              <span>Frontend</span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold">React · Next.js · TS</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947] flex items-center justify-between">
              <span>Backend</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">.NET · Fastify · Python</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-[#1e2947] flex items-center justify-between">
              <span>Databases</span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold">SQL Server · Postgres</span>
            </div>
          </div>
        </div>

        <div className="bento-card rounded-2xl p-5 sm:p-6 md:col-span-2 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#0a0f1f] dark:text-white">
                    AI-Assisted Delivery & Quality Gate
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    2–3 Day Screen & Integration Turnaround with Strict Code Reviews
                  </p>
                </div>
              </div>

              <span className="hidden sm:inline text-xs font-mono font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 px-2.5 py-0.5 rounded-full">
                Production Workflow
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Experienced using <strong>Cursor</strong> and <strong>Google Antigravity</strong> to accelerate modular refactoring, API integrations, and new screen builds in 2–3 days — always backed by thorough human code reviews and edge-case checks before QA.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
            {['Cursor (Auto / Bug Mode)', 'Google Antigravity', 'Jenkins CI/CD', 'Git / GitHub', 'Vercel', 'Postman'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
