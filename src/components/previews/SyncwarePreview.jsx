import React, { useState } from 'react';
import { Play, Pause, Layers, ShieldCheck, Database, RefreshCw } from 'lucide-react';
import ProjectLogo from '../ProjectLogo';

const APPS = {
  syncware: {
    label: 'Syncware App',
    badge: '50–60 ASP.NET WebForms → React 17',
    stats: [
      { k: 'Upgrade', v: 'React 13 → 17' },
      { k: 'Grid Refactor', v: '6k → 2k LOC' },
      { k: 'APIs', v: 'GraphQL & SOAP' }
    ],
    rows: [
      { id: 'shopify', name: 'Shopify GraphQL Sync', meta: 'Query cache active' },
      { id: 'woo', name: 'WooCommerce REST Sync', meta: 'Order batching' },
      { id: 'export', name: 'C# .NET Export Worker', meta: 'Scheduler alert ready' }
    ]
  },
  admin: {
    label: 'Admin App',
    badge: '~20 Screens Built 0→1 (Vite + RTK)',
    stats: [
      { k: 'Screens', v: '~20 Built 0→1' },
      { k: 'Auth', v: 'RBAC & OAuth 2.0' },
      { k: 'Billing', v: 'Stripe + Segment' }
    ],
    rows: [
      { id: 'rbac', name: 'App-Wide RBAC Matrix', meta: 'Role permission sync' },
      { id: 'stripe', name: 'Embedded Stripe Forms', meta: 'Billing checkout active' },
      { id: 'telemetry', name: 'Segment / UserMaven', meta: 'ProductFruit tours' }
    ]
  },
  retailer: {
    label: 'Retailer App',
    badge: '~30–40 Screens Built 0→1',
    stats: [
      { k: 'Screens', v: '~30–40 Modular' },
      { k: 'UI', v: 'KendoReact + AntD' },
      { k: 'State', v: 'URL Query + Zustand' }
    ],
    rows: [
      { id: 'inline', name: 'Inline-Editable Grid', meta: 'Optimistic field save' },
      { id: 'gallery', name: 'Multi-Image Gallery', meta: 'Infinite scroll feed' },
      { id: 'timeline', name: 'Activity Timeline UI', meta: 'Persistent filters' }
    ]
  }
};

export default function SyncwarePreview() {
  const [activeApp, setActiveApp] = useState('syncware');
  const [rowStates, setRowStates] = useState({
    shopify: 'running',
    woo: 'paused',
    export: 'running',
    rbac: 'running',
    stripe: 'running',
    telemetry: 'paused',
    inline: 'running',
    gallery: 'running',
    timeline: 'paused'
  });

  const current = APPS[activeApp];

  const toggleRow = (id) => {
    setRowStates((prev) => ({
      ...prev,
      [id]: prev[id] === 'running' ? 'paused' : 'running'
    }));
  };

  return (
    <div className="w-full rounded-xl border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#080c1a] overflow-hidden shadow-sm select-none text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-50 dark:bg-[#0d1224] border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-center gap-2">
          <ProjectLogo projectId="syncware" size="xs" />
          <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
            syncware.com
          </span>
        </div>

        <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-slate-900 p-0.5 rounded-lg text-[10px] font-mono">
          {Object.entries(APPS).map(([key, app]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveApp(key)}
              className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                activeApp === key
                  ? 'bg-[#ff6a28] text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-slate-100'
              }`}
            >
              {app.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 bg-slate-50/50 dark:bg-[#060812]/60 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono px-2.5 py-1.5 rounded-lg bg-orange-50/90 dark:bg-orange-500/10 border border-orange-200/80 dark:border-orange-500/25 text-orange-900 dark:text-orange-300">
          <span className="font-bold flex items-center gap-1.5">
            <Layers size={12} /> {current.badge}
          </span>
          <span className="hidden sm:inline font-semibold">100+ Screens Total</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {current.stats.map((s) => (
            <div key={s.k} className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
              <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 uppercase block">{s.k}</span>
              <span className="text-[11px] font-bold text-[#0a0f1f] dark:text-slate-100 block mt-0.5 truncate">{s.v}</span>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#0d1224] divide-y divide-slate-100 dark:divide-[#1e2947]">
          {current.rows.map((row) => {
            const isRunning = rowStates[row.id] === 'running';
            return (
              <div key={row.id} className="flex items-center justify-between px-2.5 py-2 text-[11px]">
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 truncate">
                    <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                    <span className="truncate">{row.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 pl-3 block">
                    {row.meta}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleRow(row.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono font-bold border transition-all shrink-0 ${
                    isRunning
                      ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                  title="Toggle multi-row concurrency hook state"
                >
                  {isRunning ? <Pause size={10} /> : <Play size={10} />}
                  <span>{isRunning ? 'Active' : 'Paused'}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 pt-0.5">
          <span className="flex items-center gap-1">
            <RefreshCw size={10} className="text-[#ff6a28]" /> Multi-row concurrency hook
          </span>
          <span className="flex items-center gap-1">
            <Database size={10} className="text-blue-500" />
            <ShieldCheck size={10} className="text-indigo-500" /> .NET + SQL Server
          </span>
        </div>
      </div>
    </div>
  );
}
