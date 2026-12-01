import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, GraduationCap, Copy, Check, ArrowUpRight, Clock } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import EditableText from './EditableText';

export default function ContactBento() {
  const { data, updatePersonal } = usePortfolio();
  const { personal, education } = data;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [times, setTimes] = useState({ ist: '', est: '', cet: '' });

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setTimes({
        ist: now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }),
        est: now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true }),
        cet: now.toLocaleTimeString('en-US', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hour12: true })
      });
    };
    updateTimes();
    const timer = setInterval(updateTimes, 15000);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(`+91-${personal.phone}`);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div id="remote-readiness" className="grid grid-cols-1 md:grid-cols-12 gap-5">
      <div className="md:col-span-7 surface-static rounded-2xl p-6 sm:p-7 space-y-5">
        <div>
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium block mb-1">
            05 / Contact
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a0f1f] dark:text-white">
            Get in touch
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed max-w-lg">
            Open to Senior Frontend (SDE 2) and Full-Stack roles building complex, reliable products end to end.
          </p>
        </div>

        <div className="divide-y divide-slate-200/70 dark:divide-[#1e2947] border-y border-slate-200/70 dark:border-[#1e2947] font-mono text-xs">
          <div className="flex items-center justify-between gap-2 py-3.5">
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200 min-w-0 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Mail size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <EditableText
                value={personal.email}
                onSave={(val) => updatePersonal('email', val)}
                className="font-medium truncate"
              />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shrink-0"
            >
              {copiedEmail ? <Check size={12} className="text-blue-600 dark:text-blue-400" /> : <Copy size={12} />}
              <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 py-3.5">
            <div className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200">
              <Phone size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <span className="text-slate-400">+91-</span>
              <EditableText
                value={personal.phone}
                onSave={(val) => updatePersonal('phone', val)}
                className="font-medium"
              />
            </div>
            <button
              type="button"
              onClick={copyPhone}
              className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shrink-0"
            >
              {copiedPhone ? <Check size={12} className="text-blue-600 dark:text-blue-400" /> : <Copy size={12} />}
              <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="flex items-center gap-6 py-3.5">
            <a
              href={`https://${personal.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href={`https://${personal.github}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>

      <div className="md:col-span-5 surface-static rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0a0f1f] dark:text-white">
            <GraduationCap size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />
            <span>{education?.[0]?.degree || 'B.E. in Computer Engineering'}</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 pl-6">
            {education?.[0]?.institution || 'Government Engineering College, Rajkot'}
          </p>
          <p className="text-[11px] text-slate-400 font-mono pl-6">
            {education?.[0]?.period || 'Apr 2018 – Apr 2022'}
          </p>
        </div>

        <div className="space-y-2 pt-5 border-t border-slate-200/75 dark:border-[#1e2947]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0a0f1f] dark:text-white">
            <MapPin size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />
            <EditableText
              value={personal.location}
              onSave={(val) => updatePersonal('location', val)}
            />
          </div>
          <div className="pl-6 space-y-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <Clock size={12} className="text-blue-600 dark:text-blue-400 shrink-0" />
              <span>IST {times.ist || '--:--'} · EST {times.est || '--:--'} (4h) · CET {times.cet || '--:--'} (5h)</span>
            </div>
            <p>4–5h daily US East / EU remote overlap · English, Hindi, Gujarati</p>
          </div>
        </div>
      </div>
    </div>
  );
}
