import React, { useState } from 'react';
import { Code2, Smartphone, ShieldCheck, CheckCircle2, ScanFace } from 'lucide-react';
import ProjectLogo from '../ProjectLogo';

export default function AngolaidPreview() {
  const [surface, setSurface] = useState('portal');

  return (
    <div className="w-full rounded-xl border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#080c1a] overflow-hidden shadow-sm select-none text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-50 dark:bg-[#0d1224] border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-center gap-2">
          <ProjectLogo projectId="angolaid" size="xs" />
          <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
            angolaid.dev
          </span>
        </div>

        <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-slate-900 p-0.5 rounded-lg text-[10px] font-mono">
          <button
            type="button"
            onClick={() => setSurface('portal')}
            className={`px-2 py-0.5 rounded-md font-bold flex items-center gap-1 transition-all ${
              surface === 'portal'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-slate-100'
            }`}
          >
            <Code2 size={10} /> API Portal
          </button>
          <button
            type="button"
            onClick={() => setSurface('mobile')}
            className={`px-2 py-0.5 rounded-md font-bold flex items-center gap-1 transition-all ${
              surface === 'mobile'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-slate-100'
            }`}
          >
            <Smartphone size={10} /> iOS / Android
          </button>
        </div>
      </div>

      <div className="p-3 bg-slate-50/50 dark:bg-[#060812]/60 space-y-2.5">
        {surface === 'portal' ? (
          <>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
                <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 uppercase block">Component Refactor</span>
                <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">6,000 → 600 LOC</span>
              </div>
              <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
                <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 uppercase block">Secondary Module</span>
                <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">2,000 → 400 LOC</span>
              </div>
            </div>

            <div className="rounded-lg bg-[#060812] border border-[#1e2947] p-2.5 font-mono text-[10px] text-slate-300 space-y-1.5">
              <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                <span className="text-blue-400 font-bold">POST /api/v1/identity/verify</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-300 text-[9px] border border-blue-500/30">
                  TypeScript + Zod
                </span>
              </div>
              <pre className="text-[10px] leading-snug text-slate-300 overflow-x-auto">{`const VerifyPayload = z.object({
  documentId: z.string().min(8),
  faceEmbedding: z.array(z.number()),
  source: z.enum(["ios", "android"])
});`}</pre>
              <div className="flex items-center justify-between text-[9px] text-emerald-400 pt-0.5">
                <span className="flex items-center gap-1"><CheckCircle2 size={10} /> Next.js Developer Docs UI</span>
                <span>Python ML Service</span>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-lg bg-[#060812] border border-[#1e2947] p-3 text-white space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-blue-400 font-bold flex items-center gap-1.5">
                <ScanFace size={13} /> Biometric & QR Scan Pipeline
              </span>
              <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/30">
                Kotlin · Swift
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block text-[9px]">Vision</span>
                <span className="text-white font-bold">OpenCV</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block text-[9px]">On-Device</span>
                <span className="text-blue-300 font-bold">ML Kit</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block text-[9px]">Capture</span>
                <span className="text-indigo-300 font-bold">VisionCamera</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck size={11} /> Face Recognition Backend (Python)
              </span>
              <span>iOS & Android</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
