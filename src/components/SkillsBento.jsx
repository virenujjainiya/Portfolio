import React, { useState } from 'react';
import { Layers, Server, Database, Shield, Wrench, Cpu, Plus, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const CATEGORY_META = {
  frontend: { label: 'Core Frontend', icon: Layers },
  stateAndUi: { label: 'UI Systems & State', icon: Cpu },
  performanceAndArch: { label: 'Performance & Architecture', icon: Database },
  backendAndData: { label: 'Backend, APIs & DB', icon: Server },
  integrationsAndAuth: { label: 'Auth, Mobile & Integrations', icon: Shield },
  deliveryAndAi: { label: 'Delivery & AI Tooling', icon: Wrench }
};

export default function SkillsBento() {
  const { data, addSkill, removeSkill, isEditing } = usePortfolio();
  const { skills } = data;
  const [activeCat, setActiveCat] = useState('all');
  const [newSkillInput, setNewSkillInput] = useState({});

  const categories = Object.keys(skills);

  const handleAddSkill = (category) => {
    const text = newSkillInput[category]?.trim();
    if (text) {
      addSkill(category, text);
      setNewSkillInput({ ...newSkillInput, [category]: '' });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-2 border-b border-slate-200/70 dark:border-slate-800/70">
        <div>
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium block mb-1">
            04 / Technical Stack
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0a0f1f] dark:text-white">
            Core Skills
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tools and frameworks used in production across frontend, backend, and mobile.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-xs font-mono pb-1">
          <button
            type="button"
            onClick={() => setActiveCat('all')}
            className={`pb-1 transition-colors border-b-2 ${
              activeCat === 'all'
                ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-bold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`pb-1 transition-colors border-b-2 whitespace-nowrap ${
                activeCat === cat
                  ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-bold'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white'
              }`}
            >
              {CATEGORY_META[cat]?.label || cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(skills).map(([category, items]) => {
          if (activeCat !== 'all' && activeCat !== category) return null;
          const meta = CATEGORY_META[category] || { label: category, icon: Layers };
          const Icon = meta.icon;

          return (
            <div
              key={category}
              className="surface-static rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/75 dark:border-[#1e2947]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0a0f1f] dark:text-slate-100">
                  <Icon size={14} className="text-blue-600 dark:text-blue-400" />
                  <span>{meta.label}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{items.length}</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {items.map((skill, idx) => (
                  <span
                    key={skill + idx}
                    className="px-2 py-0.5 rounded border border-slate-200/75 dark:border-[#1e2947] bg-slate-50/70 dark:bg-slate-900/50 text-[11px] font-mono text-slate-600 dark:text-slate-300 flex items-center gap-1"
                  >
                    <span>{skill}</span>
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => removeSkill(category, idx)}
                        className="text-red-500 hover:text-red-700 ml-0.5"
                        title="Remove skill"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isEditing && (
                <div className="flex items-center gap-1.5 pt-1">
                  <input
                    id={`new-skill-${category}`}
                    name={`newSkill-${category}`}
                    aria-label={`Add skill to ${meta.label}`}
                    type="text"
                    value={newSkillInput[category] || ''}
                    onChange={(e) =>
                      setNewSkillInput({ ...newSkillInput, [category]: e.target.value })
                    }
                    onKeyDown={(e) => e.key === 'Enter' && handleAddSkill(category)}
                    placeholder="Add new skill..."
                    className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded px-2 py-1 text-xs text-[#0a0f1f] dark:text-slate-100 focus:outline-none focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSkill(category)}
                    className="p-1 rounded bg-blue-600 hover:bg-blue-700 text-white text-xs"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
