import React from 'react';
import { Download, RotateCcw, LogOut, Check, Pencil } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function AdminToolbar() {
  const { isAdmin, isEditing, toggleEditing, logout, resetToOriginal, exportAsFile, hasChanges } = usePortfolio();

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-lg w-full px-4">
      <div className="flex items-center justify-between p-2 rounded-2xl bg-white/95 dark:bg-[#0d1224]/95 border border-blue-500/45 shadow-2xl backdrop-blur-xl gap-2 sm:gap-4">
        <div className="flex items-center gap-2 pl-2">
          <button
            type="button"
            onClick={toggleEditing}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              isEditing
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-[#e2e8f4] dark:border-slate-700'
            }`}
          >
            <Pencil size={13} />
            <span>{isEditing ? 'Editing ON' : 'Editing OFF'}</span>
          </button>
          {hasChanges && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-500/30 font-bold">
              <Check size={11} /> Saved Locally
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={exportAsFile}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-mono border border-[#e2e8f4] dark:border-slate-700 transition-colors font-bold"
            title="Download updated resume.js"
          >
            <Download size={13} className="text-blue-600 dark:text-blue-400" />
            <span className="hidden sm:inline">Export File</span>
          </button>

          <button
            type="button"
            onClick={resetToOriginal}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-600 border border-[#e2e8f4] dark:border-slate-700 transition-colors"
            title="Reset to default resume data"
          >
            <RotateCcw size={14} />
          </button>

          <button
            type="button"
            onClick={logout}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#0a0f1f] dark:hover:text-white border border-[#e2e8f4] dark:border-slate-700 transition-colors"
            title="Lock & Exit Admin Mode"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
