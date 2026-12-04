import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Copy,
  Check,
  ArrowUpRight,
  Clock,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import EditableText from './EditableText';

export default function ContactBento() {
  const { data, updatePersonal } = usePortfolio();
  const { personal, education } = data;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [times, setTimes] = useState({ ist: '', est: '', cet: '' });

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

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

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(form.subject.trim() || 'Engineering Opportunity');
    const bodyText = form.message.trim()
      ? `${form.message.trim()}\n\n— ${form.name.trim() || 'Visitor'}${form.email.trim() ? ` (${form.email.trim()})` : ''}`
      : '';
    return `mailto:${personal.email}?subject=${subj}${bodyText ? `&body=${encodeURIComponent(bodyText)}` : ''}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.honey) return; // Honeypot spam guard

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill in your name, email address, and message.');
      setStatus('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          _subject: form.subject.trim() || `Portfolio Inquiry from ${trimmedName}`,
          _template: 'table',
          message: trimmedMessage
        })
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.success === 'false' || payload.success === false) {
        throw new Error(payload.message || 'Direct submission could not be completed.');
      }

      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '', honey: '' });
    } catch {
      setErrorMsg('Could not send directly right now. Use your email app below to send your pre-filled message.');
      setStatus('error');
    }
  };

  const inputClasses =
    'w-full px-3 py-2 rounded-lg border border-[#cfd9ea] dark:border-[#1f2c4d] bg-white/90 dark:bg-[#080d1c]/90 text-xs sm:text-[13px] text-[#0a0f1f] dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors';

  return (
    <div id="remote-readiness" className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
      {/* Direct Email Inquiry Form */}
      <div className="lg:col-span-7 surface-static rounded-2xl p-4 sm:p-7 space-y-5">
        <div>
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium block mb-1">
            05 / Contact
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a0f1f] dark:text-white">
            Get in touch
          </h2>
          <p className="font-editorial text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed max-w-lg">
            Open to Senior Frontend (SDE 2) and Full-Stack roles. Send an email directly below or reach out via my direct channels.
          </p>
        </div>

        {status === 'sent' ? (
          <div className="p-5 rounded-xl border border-blue-200 dark:border-blue-500/30 bg-blue-50/70 dark:bg-blue-500/10 space-y-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#0a0f1f] dark:text-white">
                  Message dispatched to {personal.email}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Thank you for reaching out. Note: on the very first submission to a newly deployed FormSubmit endpoint, check your inbox for a one-time activation link.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0d1224] border border-[#cfd9ea] dark:border-[#1f2c4d] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/60 transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {/* Spam honeypot */}
            <input
              type="text"
              name="_honey"
              value={form.honey}
              onChange={(e) => setForm({ ...form, honey: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="contact-name" className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Alex Mercer"
                  className={inputClasses}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-email" className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="alex@company.com"
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-subject" className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Senior Frontend (SDE 2) / Full-Stack Opportunity"
                className={inputClasses}
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-message" className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="Share role details, team context, or project scope..."
                className={`${inputClasses} resize-y min-h-[96px]`}
              />
            </div>

            {status === 'error' && errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50/75 dark:bg-red-500/10 text-xs text-red-700 dark:text-red-300"
              >
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-xs sm:text-[13px] font-semibold transition-colors shadow-xs min-h-[42px]"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <a
                href={buildMailtoHref()}
                className="inline-flex items-center justify-center sm:justify-end gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1"
              >
                <span>Open in email app</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </form>
        )}
      </div>

      {/* Direct Channels, Education & Availability */}
      <div className="lg:col-span-5 surface-static rounded-2xl p-4 sm:p-7 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 block">
            Direct channels
          </span>

          <div className="divide-y divide-slate-200/70 dark:divide-[#1e2947] border-y border-slate-200/70 dark:border-[#1e2947] font-mono text-xs">
            <div className="flex items-center justify-between gap-2 py-3">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200 min-w-0 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Mail size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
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

            <div className="flex items-center justify-between gap-2 py-3">
              <div className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200">
                <Phone size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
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

            <div className="flex items-center gap-6 py-3">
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

        <div className="space-y-4">
          <div className="space-y-1">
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

          <div className="space-y-1.5 pt-4 border-t border-slate-200/75 dark:border-[#1e2947]">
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
    </div>
  );
}
