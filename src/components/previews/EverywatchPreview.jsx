import React, { useState } from 'react';
import { FileCode, Edit3, Check, Image, FileText } from 'lucide-react';
import ProjectLogo from '../ProjectLogo';

export default function EverywatchPreview() {
  const [titleValue, setTitleValue] = useState('Patek Philippe Nautilus 5711 Market Report');
  const [editingTitle, setEditingTitle] = useState(false);
  const [statusValue, setStatusValue] = useState('Published');

  return (
    <div className="w-full rounded-xl border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#080c1a] overflow-hidden shadow-sm select-none text-left">
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-[#0d1224] border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-center gap-2">
          <ProjectLogo projectId="everywatch" size="xs" />
          <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
            everywatch.com · CMS
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30 text-[10px] font-mono font-bold">
          15+ .NET Web APIs
        </span>
      </div>

      <div className="p-3 bg-slate-50/50 dark:bg-[#060812]/60 space-y-2.5">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
            <span className="text-[9px] font-mono text-slate-500 uppercase block">0→1 Delivery</span>
            <span className="text-xs font-extrabold text-[#0a0f1f] dark:text-white">6 Months</span>
          </div>
          <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
            <span className="text-[9px] font-mono text-slate-500 uppercase block">Form Engine</span>
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">JSON Schema</span>
          </div>
          <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
            <span className="text-[9px] font-mono text-slate-500 uppercase block">Grids</span>
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">Memoized Redux</span>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947] space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400">
              <FileCode size={11} /> Inline Text-to-Input Schema Field
            </span>
            <span>Click title to edit</span>
          </div>

          {editingTitle ? (
            <div className="flex items-center gap-1.5">
              <input
                id="everywatch-inline-title"
                name="everywatchInlineTitle"
                aria-label="Everywatch inline editable article title"
                type="text"
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onBlur={() => setEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setEditingTitle(false)}
                autoFocus
                className="flex-1 px-2 py-1 rounded border border-blue-500 bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-[#0a0f1f] dark:text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setEditingTitle(false)}
                className="p-1 rounded bg-blue-600 text-white"
                aria-label="Confirm title edit"
              >
                <Check size={12} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEditingTitle(true)}
              className="w-full text-left px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/75 border border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 flex items-center justify-between gap-2 group"
            >
              <span className="text-xs font-bold text-[#0a0f1f] dark:text-slate-100 truncate">{titleValue}</span>
              <Edit3 size={12} className="text-slate-400 group-hover:text-blue-500 shrink-0" />
            </button>
          )}

          <div className="flex items-center justify-between pt-1 text-[10px] font-mono">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1"><FileText size={10} className="text-blue-500" /> Rich-Text Editor</span>
              <span className="flex items-center gap-1"><Image size={10} className="text-indigo-500" /> Photo Gallery</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusValue((s) => (s === 'Published' ? 'Draft' : 'Published'))}
              className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30 font-bold"
            >
              {statusValue}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
