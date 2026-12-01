import React, { useState } from 'react';
import { Play, Pause, Bookmark, Clock, RefreshCw } from 'lucide-react';
import ProjectLogo from '../ProjectLogo';

export default function SolarTubePreview() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNote, setActiveNote] = useState(0);

  const notes = [
    { time: '04:12', percent: '22%', text: 'Custom YouTube IFrame player & timestamp state' },
    { time: '08:35', percent: '46%', text: 'Fastify API + Firebase Client/Admin Auth' },
    { time: '14:20', percent: '76%', text: 'node-cron sync via YouTube Data API v3' }
  ];

  const current = notes[activeNote];

  return (
    <div className="w-full rounded-xl border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#080c1a] overflow-hidden shadow-sm select-none text-left">
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-[#0d1224] border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-center gap-2">
          <ProjectLogo projectId="solartube" size="xs" />
          <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
            solartube.pwa
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-500/30 text-[9px] font-mono font-bold">
          <RefreshCw size={9} /> Fastify + Supabase + node-cron
        </span>
      </div>

      <div className="p-3 bg-slate-50/50 dark:bg-[#060812]/60 grid grid-cols-12 gap-2.5">
        <div className="col-span-12 sm:col-span-7 flex flex-col space-y-2">
          <div
            onClick={() => setIsPlaying(!isPlaying)}
            className="relative aspect-video rounded-lg bg-gradient-to-br from-slate-900 via-[#080c1a] to-black overflow-hidden flex flex-col justify-between p-3 text-white shadow-inner group cursor-pointer border border-[#1e2947]"
          >
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="px-2 py-0.5 rounded bg-orange-500/90 text-white font-semibold">SolarTube PWA</span>
              <span className="px-1.5 py-0.5 rounded bg-black/60 text-slate-300">Zero Recommendations</span>
            </div>

            <div className="self-center w-10 h-10 rounded-full bg-orange-500/25 hover:bg-orange-500/40 border border-orange-400/50 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              {isPlaying ? <Pause size={17} /> : <Play size={17} fill="currentColor" className="ml-0.5" />}
            </div>

            <div className="space-y-1.5 bg-gradient-to-t from-black/90 to-transparent p-1 rounded">
              <div className="w-full h-1 bg-white/25 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-300"
                  style={{ width: current.percent }}
                />
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-slate-300">
                <span>{current.time} / 18:45</span>
                <span className="flex items-center gap-1 text-amber-300 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  {isPlaying ? 'Playing • Watch History Saved' : 'Click to Play'}
                </span>
              </div>
            </div>
          </div>

          <div>
            <p className="font-bold text-xs text-[#0a0f1f] dark:text-slate-100">Distraction-Free Learning Workspace</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">React + Zustand + React Query + Firebase Auth</p>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-5 flex flex-col rounded-lg border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#0d1224] p-2.5 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#1e2947] pb-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0a0f1f] dark:text-slate-100">
              <Bookmark size={12} className="text-orange-500" />
              <span>Timestamp Notes</span>
            </div>
            <span className="text-[9px] font-mono text-orange-700 dark:text-orange-300 bg-orange-50 dark:bg-orange-500/15 px-1.5 py-0.5 rounded border border-orange-200 dark:border-orange-500/30">
              Jump
            </span>
          </div>

          <div className="space-y-1.5">
            {notes.map((n, idx) => {
              const isSelected = activeNote === idx;
              return (
                <button
                  key={n.time}
                  type="button"
                  onClick={() => {
                    setActiveNote(idx);
                    setIsPlaying(true);
                  }}
                  className={`w-full text-left p-2 rounded-lg border text-[10px] space-y-0.5 transition-all ${
                    isSelected
                      ? 'bg-orange-50/80 dark:bg-orange-950/35 border-orange-300 dark:border-orange-700'
                      : 'bg-slate-50/60 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-bold text-[9px]">
                    <span className={`flex items-center gap-1 ${isSelected ? 'text-orange-700 dark:text-orange-300' : 'text-slate-500'}`}>
                      <Clock size={10} /> {n.time}
                    </span>
                    <span className={isSelected ? 'text-orange-600 dark:text-orange-300' : 'text-slate-400'}>
                      {isSelected ? 'Active' : 'Seek'}
                    </span>
                  </div>
                  <p className={`line-clamp-1 ${isSelected ? 'text-[#0a0f1f] dark:text-slate-100 font-medium' : 'text-slate-600 dark:text-slate-400'}`}>
                    {n.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
