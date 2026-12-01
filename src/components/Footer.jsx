import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-16 py-6 border-t border-slate-200/70 dark:border-slate-800/70 text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
      <span>© {new Date().getFullYear()} Viren Ujjainiya</span>

      <div className="flex flex-wrap items-center gap-5">
        {onNavigate && (
          <>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Work
            </button>
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Experience
            </button>
          </>
        )}
        <a
          href="https://github.com/virenujjainiya"
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#0a0f1f] dark:hover:text-white transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/ujjainiya-viren"
          target="_blank"
          rel="noreferrer"
          className="hover:text-[#0a0f1f] dark:hover:text-white transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="mailto:ujjainiyaviren2019@gmail.com"
          className="hover:text-[#0a0f1f] dark:hover:text-white transition-colors"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
