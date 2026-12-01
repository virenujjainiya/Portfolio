import React, { useState } from 'react';
import { Table, FileCode, Network } from 'lucide-react';
import DataGridLab from './DataGridLab';
import DynamicFormLab from './DynamicFormLab';
import PipelineVisualizer from './PipelineVisualizer';

const LABS = [
  {
    id: 'datagrid',
    label: '10k Virtualized Grid',
    badge: '6k → 2k LOC',
    icon: Table,
    description: 'Modularized grid with virtualization, persistent filters & multi-row Play/Pause sync hook.'
  },
  {
    id: 'dynamicform',
    label: 'JSON Schema Form Engine',
    badge: 'Everywatch / Syncware',
    icon: FileCode,
    description: 'Interactive JSON schema-driven dynamic form engine with live validation & inline editing.'
  },
  {
    id: 'pipeline',
    label: 'Shopify GraphQL & .NET Export',
    badge: 'Full-Stack Flow',
    icon: Network,
    description: 'Shopify REST-to-GraphQL migration, query caching & background export scheduler alerts.'
  }
];

export default function EngineeringLabs() {
  const [activeLab, setActiveLab] = useState('datagrid');
  const current = LABS.find((l) => l.id === activeLab) || LABS[0];

  return (
    <div id="engineering-labs" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-slate-200/70 dark:border-slate-800/70">
        <div>
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium block mb-1">
            03 / Interactive Labs
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a0f1f] dark:text-white">
            Architecture Sandboxes
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            {current.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-[#0d1224]/60 self-start sm:self-auto">
          {LABS.map((lab) => {
            const Icon = lab.icon;
            const isActive = activeLab === lab.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setActiveLab(lab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white'
                }`}
              >
                <Icon size={13} />
                <span>{lab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        {activeLab === 'datagrid' && <DataGridLab />}
        {activeLab === 'dynamicform' && <DynamicFormLab />}
        {activeLab === 'pipeline' && <PipelineVisualizer />}
      </div>
    </div>
  );
}
