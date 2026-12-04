import React, { useState } from 'react';
import { Network, Play, Bell } from 'lucide-react';

export default function PipelineVisualizer() {
  const [activeStep, setActiveStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [protocol, setProtocol] = useState('GRAPHQL');
  const [exportComplete, setExportComplete] = useState(false);

  const steps = [
    {
      title: '1. Storefront Gateway',
      desc:
        protocol === 'GRAPHQL'
          ? 'Shopify GraphQL migration with typed queries and standardized client caching.'
          : 'Legacy Shopify REST endpoints polling nested order & fulfillment resources.',
      tech: 'Shopify GraphQL / WooCommerce / SOAP'
    },
    {
      title: '2. Concurrency & State',
      desc: 'Custom Play/Pause concurrency hook + URL query-state sync eliminates multi-row race conditions.',
      tech: 'React 17 + Redux Toolkit + Zustand'
    },
    {
      title: '3. C#/.NET Export Worker',
      desc: 'Background scheduler processes SQL Server queries and queues bulk order/catalog exports.',
      tech: 'C# .NET Web API + SQL Server'
    },
    {
      title: '4. Live Status Alert UI',
      desc: 'Frontend receives export job status and raises real-time completion alerts to users.',
      tech: 'Status Alerts + RBAC + Audit Log'
    }
  ];

  const triggerSimulation = () => {
    setIsSimulating(true);
    setExportComplete(false);
    setActiveStep(0);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current >= steps.length) {
        clearInterval(interval);
        setIsSimulating(false);
        setExportComplete(true);
      } else {
        setActiveStep(current);
      }
    }, 450);
  };

  return (
    <div className="bento-card rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-start sm:items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/25 shrink-0">
            <Network size={18} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-sm sm:text-base text-[#0a0f1f] dark:text-slate-100">
                Shopify GraphQL Migration &amp; C#/.NET Export Scheduler
              </h3>
              <span className="text-[10px] font-mono text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 px-2 py-0.5 rounded-full font-bold">
                Syncware Architecture
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              End-to-end flow connecting GraphQL storefront sync, concurrency hooks, and background export alerts.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-slate-100 dark:bg-slate-900 border border-[#e2e8f4] dark:border-[#1e2947] rounded-xl p-0.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setProtocol('REST')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                protocol === 'REST'
                  ? 'bg-white dark:bg-slate-800 text-[#0a0f1f] dark:text-slate-100 font-bold shadow-xs'
                  : 'text-slate-500 hover:text-[#0a0f1f] dark:hover:text-slate-300'
              }`}
            >
              REST (Legacy)
            </button>
            <button
              type="button"
              onClick={() => setProtocol('GRAPHQL')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                protocol === 'GRAPHQL'
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'text-slate-500 hover:text-[#0a0f1f] dark:hover:text-slate-300'
              }`}
            >
              Shopify GraphQL
            </button>
          </div>

          <button
            type="button"
            onClick={triggerSimulation}
            disabled={isSimulating}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-mono font-bold transition-all shadow-sm disabled:opacity-50 active:scale-95"
          >
            <Play size={13} />
            <span>{isSimulating ? 'Running...' : 'Simulate Sync'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          const isPassed = activeStep > idx || exportComplete;

          return (
            <div
              key={step.title}
              className={`relative p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between ${
                isActive && !exportComplete
                  ? 'bg-blue-500/10 border-blue-500 shadow-md shadow-blue-500/10 scale-[1.02]'
                  : isPassed
                  ? 'bg-slate-50 dark:bg-slate-900/60 border-blue-500/40 dark:border-blue-500/35'
                  : 'bg-white dark:bg-slate-900/20 border-[#e2e8f4] dark:border-[#1e2947] opacity-85'
              }`}
            >
              <div>
                <span className={`text-xs font-mono font-bold block mb-2 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-800 dark:text-slate-200'}`}>
                  {step.title}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                  {step.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 dark:border-[#1e2947] text-[10px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between">
                <span>{step.tech}</span>
                {isActive && !exportComplete && (
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between text-xs font-mono pt-2 border-t border-[#e2e8f4] dark:border-[#1e2947] gap-2">
        <span className="text-slate-500 dark:text-slate-400">
          Protocol: <strong className="text-[#0a0f1f] dark:text-slate-200">{protocol === 'GRAPHQL' ? 'Shopify GraphQL + Query Caching' : 'Legacy REST Polling'}</strong>
        </span>
        <span className={`flex items-center gap-1.5 font-semibold ${exportComplete ? 'text-emerald-600 dark:text-emerald-400' : 'text-blue-600 dark:text-blue-400'}`}>
          <Bell size={13} />
          {exportComplete
            ? 'Export Scheduler Job Complete — UI Status Alert Dispatched!'
            : 'Click "Simulate Sync" to step through the full-stack pipeline'}
        </span>
      </div>
    </div>
  );
}
