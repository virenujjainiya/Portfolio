import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import EditableText from './EditableText';
import ProjectLogo from './ProjectLogo';

const SYNCWARE_NODES = [
  {
    id: 'core',
    title: 'Integration Core',
    meta: '100+ screens · 6k→2k',
    detail: 'Virtualized orders/inventory grid, Play/Pause concurrency hook & Shopify GraphQL migration.'
  },
  {
    id: 'admin',
    title: 'Admin App',
    meta: '~20 screens · Vite',
    detail: 'Tenant configuration, connector health monitoring, and role-based operations console.'
  },
  {
    id: 'retailer',
    title: 'Retailer App',
    meta: '~30–40 screens · Auth',
    detail: 'Self-service merchant onboarding, order sync rules, and fulfillment telemetry.'
  },
  {
    id: 'backend',
    title: 'Channel & API Layer',
    meta: 'C# .NET · GraphQL · SOAP',
    detail: 'Extended .NET Web API endpoints, background export scheduler alerts & SQL tuning.'
  }
];

function SyncwareSchematic() {
  const [activeNode, setActiveNode] = useState(SYNCWARE_NODES[0]);

  return (
    <div className="rounded-xl border border-[#d8e1f0] dark:border-[#1e2947] bg-slate-50/70 dark:bg-[#080d1c]/70 p-4 space-y-3">
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
        <span>System topology · 3 apps</span>
        <span className="text-blue-600 dark:text-blue-400 font-semibold">4.2 yrs ownership</span>
      </div>

      {/* Interactive Wireframe Node Graph */}
      <div className="space-y-2">
        <button
          type="button"
          onMouseEnter={() => setActiveNode(SYNCWARE_NODES[0])}
          onClick={() => setActiveNode(SYNCWARE_NODES[0])}
          className={`w-full text-left px-3 py-2 rounded-lg border transition-colors ${
            activeNode.id === 'core'
              ? 'border-blue-500 bg-white dark:bg-[#0d1428] shadow-2xs'
              : 'border-[#d8e1f0] dark:border-[#1e2947] bg-white/70 dark:bg-[#0b1021]/70 hover:border-blue-400/50'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#0a0f1f] dark:text-white">
              {SYNCWARE_NODES[0].title}
            </span>
            <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400">
              {SYNCWARE_NODES[0].meta}
            </span>
          </div>
        </button>

        {/* Branching hairline connector */}
        <div className="flex items-center justify-around h-3 px-10" aria-hidden="true">
          <div className="w-px h-full bg-[#cbd5e1] dark:bg-[#1e2947]" />
          <div className="flex-1 h-px bg-[#cbd5e1] dark:bg-[#1e2947] -mt-3" />
          <div className="w-px h-full bg-[#cbd5e1] dark:bg-[#1e2947]" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {SYNCWARE_NODES.slice(1, 3).map((node) => {
            const isSelected = activeNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveNode(node)}
                onClick={() => setActiveNode(node)}
                className={`text-left px-2.5 py-2 rounded-lg border transition-colors ${
                  isSelected
                    ? 'border-blue-500 bg-white dark:bg-[#0d1428] shadow-2xs'
                    : 'border-[#d8e1f0] dark:border-[#1e2947] bg-white/70 dark:bg-[#0b1021]/70 hover:border-blue-400/50'
                }`}
              >
                <div className="text-[11px] font-bold text-[#0a0f1f] dark:text-white">
                  {node.title}
                </div>
                <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {node.meta}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-center h-2" aria-hidden="true">
          <div className="w-px h-full bg-[#cbd5e1] dark:bg-[#1e2947]" />
        </div>

        <button
          type="button"
          onMouseEnter={() => setActiveNode(SYNCWARE_NODES[3])}
          onClick={() => setActiveNode(SYNCWARE_NODES[3])}
          className={`w-full text-left px-3 py-2 rounded-lg border transition-colors ${
            activeNode.id === 'backend'
              ? 'border-blue-500 bg-white dark:bg-[#0d1428] shadow-2xs'
              : 'border-[#d8e1f0] dark:border-[#1e2947] bg-white/70 dark:bg-[#0b1021]/70 hover:border-blue-400/50'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#0a0f1f] dark:text-white">
              {SYNCWARE_NODES[3].title}
            </span>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
              {SYNCWARE_NODES[3].meta}
            </span>
          </div>
        </button>
      </div>

      {/* Live readout of hovered/selected node */}
      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-[#d8e1f0]/80 dark:border-[#1e2947]">
        <span className="font-mono font-semibold text-blue-600 dark:text-blue-400 mr-1.5">
          {activeNode.title}:
        </span>
        {activeNode.detail}
      </p>
    </div>
  );
}

export default function ProjectsBento({ onSelectProject }) {
  const { data, updateProject, updateProjectHighlight } = usePortfolio();
  const { projects } = data;
  const [filter, setFilter] = useState('all');

  const filteredProjects = projects.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  const enterpriseCount = projects.filter((p) => p.category === 'enterprise').length;
  const productCount = projects.filter((p) => p.category === 'product').length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[#d8e1f0] dark:border-[#1e2947]">
        <div>
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium block mb-1">
            01 / Selected Work
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a0f1f] dark:text-white">
            Featured Projects
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Production systems architected and shipped end-to-end. Open any project for interactive UI previews and full work breakdowns.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono self-start sm:self-auto pb-1">
          {[
            { id: 'all', label: `All (${projects.length})` },
            { id: 'enterprise', label: `Enterprise (${enterpriseCount})` },
            { id: 'product', label: `Live Apps (${productCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`pb-1 transition-colors whitespace-nowrap border-b-2 ${
                filter === tab.id
                  ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-bold'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((project, idx) => {
          const isFeatured = project.id === 'syncware';
          const visibleHighlights = isFeatured
            ? project.highlights.slice(0, 4)
            : project.highlights.slice(0, 3);
          const visibleTech = project.tech.slice(0, isFeatured ? 7 : 5);
          const remainingTech = project.tech.length - visibleTech.length;
          const inlineMetrics = (project.metrics || [])
            .map((m) => m.value)
            .join(' · ');

          return (
            <article
              key={project.id}
              className={`bento-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 group relative ${
                isFeatured ? 'md:col-span-2' : ''
              }`}
            >
              <div className={isFeatured ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start' : 'space-y-4'}>
                <div className={isFeatured ? 'lg:col-span-7 space-y-4' : 'space-y-4'}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <ProjectLogo projectId={project.id} size={isFeatured ? 'lg' : 'md'} />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400 dark:text-slate-500">
                          <span className="text-blue-600 dark:text-blue-400 font-semibold">
                            [0{idx + 1}]
                          </span>
                          <span>·</span>
                          <span className="truncate">{project.company}</span>
                          <span>·</span>
                          <span>{project.period}</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#0a0f1f] dark:text-white mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          <EditableText
                            value={project.name}
                            onSave={(val) => updateProject(project.id, 'name', val)}
                          />
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {project.role}
                        </p>
                      </div>
                    </div>

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                      >
                        <span>{project.linkLabel || 'Live'}</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 shrink-0 hidden sm:inline">
                        {project.statusLabel}
                      </span>
                    )}
                  </div>

                  {inlineMetrics && (
                    <p className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 py-2 border-y border-slate-200/75 dark:border-[#1e2947]/80">
                      {inlineMetrics}
                    </p>
                  )}

                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <EditableText
                      value={project.description}
                      onSave={(val) => updateProject(project.id, 'description', val)}
                      multiline={true}
                      className="w-full"
                    />
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {visibleHighlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span className="text-blue-600 dark:text-blue-400 font-bold select-none mt-0.5">
                          ›
                        </span>
                        <div className="flex-1">
                          <EditableText
                            value={h}
                            onSave={(val) => updateProjectHighlight(project.id, i, val)}
                            multiline={true}
                            className="w-full"
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {isFeatured && (
                  <div className="lg:col-span-5">
                    <SyncwareSchematic />
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-200/70 dark:border-[#1e2947] flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {visibleTech.join(' · ')}
                  {remainingTech > 0 ? ` · +${remainingTech} more` : ''}
                </p>

                <button
                  type="button"
                  data-cursor-label="Preview ↗"
                  onClick={() => onSelectProject && onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors shrink-0 ml-auto"
                >
                  <span>Preview &amp; Work Breakdown</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
