import React, { useState } from 'react';
import { FileCode, CheckCircle2, AlertCircle, RotateCcw, Edit3, Check } from 'lucide-react';

const PRESETS = {
  everywatch: {
    label: 'Everywatch CMS Article Schema',
    description: 'JSON schema-driven dynamic form engine with live validation & inline editing.',
    fields: [
      { key: 'title', label: 'Article Headline', type: 'text', required: true, minLength: 8, defaultValue: 'Luxury Watch Auction Index Q3' },
      { key: 'reference', label: 'Watch Reference Code', type: 'text', required: true, minLength: 4, defaultValue: 'REF-5711-1A' },
      { key: 'category', label: 'Editorial Section', type: 'select', options: ['Auction Insights', 'Market Report', 'Collector Guide'], required: true, defaultValue: 'Market Report' },
      { key: 'published', label: 'Publish Live on Portal', type: 'toggle', required: false, defaultValue: true }
    ]
  },
  syncware: {
    label: 'Syncware Integration Config Schema',
    description: 'API-driven dynamic form controls for Shopify GraphQL & C#/.NET export schedulers.',
    fields: [
      { key: 'channelName', label: 'Channel Identifier', type: 'text', required: true, minLength: 3, defaultValue: 'Shopify-US-Storefront' },
      { key: 'apiMode', label: 'Transport Protocol', type: 'select', options: ['Shopify GraphQL', 'WooCommerce REST', 'Legacy SOAP'], required: true, defaultValue: 'Shopify GraphQL' },
      { key: 'batchSize', label: 'Scheduler Batch Size', type: 'number', required: true, min: 50, max: 5000, defaultValue: 500 },
      { key: 'autoExport', label: 'Enable Background Export Worker', type: 'toggle', required: false, defaultValue: true }
    ]
  }
};

export default function DynamicFormLab() {
  const [presetKey, setPresetKey] = useState('everywatch');
  const [values, setValues] = useState({
    title: 'Luxury Watch Auction Index Q3',
    reference: 'REF-5711-1A',
    category: 'Market Report',
    published: true,
    channelName: 'Shopify-US-Storefront',
    apiMode: 'Shopify GraphQL',
    batchSize: 500,
    autoExport: true
  });
  const [inlineEditingKey, setInlineEditingKey] = useState(null);

  const schema = PRESETS[presetKey];

  const validateField = (field, val) => {
    if (field.required && (val === '' || val === undefined || val === null)) {
      return `${field.label} is required`;
    }
    if (field.minLength && String(val).length < field.minLength) {
      return `Must be at least ${field.minLength} characters`;
    }
    if (field.type === 'number') {
      const num = Number(val);
      if (Number.isNaN(num) || (field.min !== undefined && num < field.min) || (field.max !== undefined && num > field.max)) {
        return `Must be between ${field.min} and ${field.max}`;
      }
    }
    return null;
  };

  const errors = {};
  schema.fields.forEach((f) => {
    const err = validateField(f, values[f.key]);
    if (err) errors[f.key] = err;
  });

  const errorCount = Object.keys(errors).length;

  const currentPayload = {};
  schema.fields.forEach((f) => {
    currentPayload[f.key] = values[f.key];
  });

  const handleReset = () => {
    const resetValues = { ...values };
    schema.fields.forEach((f) => {
      resetValues[f.key] = f.defaultValue;
    });
    setValues(resetValues);
    setInlineEditingKey(null);
  };

  return (
    <div className="bento-card rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-start sm:items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/25 shrink-0">
            <FileCode size={18} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-sm sm:text-base text-[#0a0f1f] dark:text-slate-100">
                JSON Schema Dynamic Form Engine &amp; Inline Editor
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
                Live Engine
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {schema.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-slate-100 dark:bg-slate-900 border border-[#e2e8f4] dark:border-[#1e2947] rounded-xl p-0.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setPresetKey('everywatch')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                presetKey === 'everywatch'
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'text-slate-500 hover:text-[#0a0f1f] dark:hover:text-slate-200'
              }`}
            >
              Everywatch CMS
            </button>
            <button
              type="button"
              onClick={() => setPresetKey('syncware')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                presetKey === 'syncware'
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'text-slate-500 hover:text-[#0a0f1f] dark:hover:text-slate-200'
              }`}
            >
              Syncware API
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors"
            title="Reset schema defaults"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 space-y-3 p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/50 border border-[#e2e8f4] dark:border-[#1e2947]">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-[#1e2947]">
            <span>Rendered Form (Click text fields for Inline Edit)</span>
            {errorCount === 0 ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 size={12} /> Valid Schema
              </span>
            ) : (
              <span className="text-red-500 font-bold flex items-center gap-1">
                <AlertCircle size={12} /> {errorCount} Validation Error
              </span>
            )}
          </div>

          <div className="space-y-3">
            {schema.fields.map((field) => {
              const error = errors[field.key];
              const isInlineActive = inlineEditingKey === field.key;
              const fieldId = `dynamic-field-${field.key}`;

              return (
                <div key={field.key} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label htmlFor={fieldId} className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {field.label} {field.required && <span className="text-blue-600 dark:text-blue-400">*</span>}
                    </label>
                    <span className="text-[10px] font-mono text-slate-400">{field.type}</span>
                  </div>

                  {field.type === 'text' && (
                    isInlineActive ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          id={fieldId}
                          name={field.key}
                          type="text"
                          value={values[field.key]}
                          onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                          onBlur={() => setInlineEditingKey(null)}
                          onKeyDown={(e) => e.key === 'Enter' && setInlineEditingKey(null)}
                          autoFocus
                          className="flex-1 px-3 py-1.5 rounded-lg border border-blue-500 bg-white dark:bg-[#060812] text-xs text-[#0a0f1f] dark:text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setInlineEditingKey(null)}
                          className="p-1.5 rounded-lg bg-blue-600 text-white"
                          aria-label={`Save ${field.label}`}
                        >
                          <Check size={13} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setInlineEditingKey(field.key)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg border border-dashed flex items-center justify-between gap-2 bg-white dark:bg-[#060812]/70 transition-colors group ${
                          error
                            ? 'border-red-400 dark:border-red-600'
                            : 'border-slate-300 dark:border-slate-700 hover:border-blue-500'
                        }`}
                      >
                        <span className="text-xs text-[#0a0f1f] dark:text-slate-100 font-medium truncate">
                          {values[field.key] || <span className="text-slate-400 italic">Empty (click to edit)</span>}
                        </span>
                        <Edit3 size={12} className="text-slate-400 group-hover:text-blue-500 shrink-0" />
                      </button>
                    )
                  )}

                  {field.type === 'number' && (
                    <input
                      id={fieldId}
                      name={field.key}
                      type="number"
                      value={values[field.key]}
                      onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                      className={`w-full px-3 py-1.5 rounded-lg border bg-white dark:bg-[#060812] text-xs text-[#0a0f1f] dark:text-white focus:outline-none ${
                        error ? 'border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-500'
                      }`}
                    />
                  )}

                  {field.type === 'select' && (
                    <select
                      id={fieldId}
                      name={field.key}
                      value={values[field.key]}
                      onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#060812] text-xs text-[#0a0f1f] dark:text-white focus:outline-none focus:border-blue-500"
                    >
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  )}

                  {field.type === 'toggle' && (
                    <button
                      id={fieldId}
                      type="button"
                      onClick={() => setValues({ ...values, [field.key]: !values[field.key] })}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all ${
                        values[field.key]
                          ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-400 text-blue-800 dark:text-blue-300'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${values[field.key] ? 'bg-blue-500' : 'bg-slate-400'}`} />
                      <span>{values[field.key] ? 'Enabled (true)' : 'Disabled (false)'}</span>
                    </button>
                  )}

                  {error && (
                    <p className="text-[11px] font-mono text-red-500">{error}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-[#060812] border border-[#1e2947] p-4 font-mono text-xs text-slate-300 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-slate-800">
              <span className="text-blue-400 font-bold">live.validated.payload.json</span>
              <span>{schema.fields.length} Schema Fields</span>
            </div>
            <pre className="text-[11px] leading-relaxed text-blue-200 overflow-x-auto custom-scrollbar">
              {JSON.stringify(currentPayload, null, 2)}
            </pre>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
            <span>Pattern: Everywatch CMS & Syncware</span>
            <span className="text-emerald-400 font-semibold">Live Validation Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
