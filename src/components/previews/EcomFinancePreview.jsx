import React, { useState } from 'react';
import { TrendingUp, FileSpreadsheet } from 'lucide-react';
import ProjectLogo from '../ProjectLogo';

const DATA_MAP = {
  meesho: {
    file: 'Meesho_Settlement.xlsx',
    rows: '1,240 rows · SheetJS + Zod',
    settlement: '₹3,48,200',
    growth: '+18.4%',
    margin: '24.8%',
    bars: [42, 58, 51, 74, 68, 89],
    products: [
      { name: 'Wireless Earbuds Pro', sales: '₹1,84,200', returns: '2.8%', status: 'KEEP', badge: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' },
      { name: 'Braided Type-C Cable', sales: '₹48,900', returns: '18.4%', status: 'REMOVE', badge: 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800' },
      { name: 'Bluetooth Speaker 20W', sales: '₹94,500', returns: '7.9%', status: 'WATCH', badge: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800' }
    ]
  },
  amazon: {
    file: 'Amazon_MTR_Settlement.xlsx',
    rows: '3,450 rows · SheetJS + Zod',
    settlement: '₹8,92,400',
    growth: '+24.1%',
    margin: '31.2%',
    bars: [54, 65, 72, 68, 86, 94],
    products: [
      { name: 'Gaming Headset Pro', sales: '₹4,12,000', returns: '1.9%', status: 'KEEP', badge: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' },
      { name: 'MagSafe PowerBank 10k', sales: '₹2,68,400', returns: '3.4%', status: 'KEEP', badge: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' },
      { name: 'Shockproof Phone Case', sales: '₹84,200', returns: '14.2%', status: 'WATCH', badge: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800' }
    ]
  },
  flipkart: {
    file: 'Flipkart_Orders_Report.xlsx',
    rows: '1,890 rows · SheetJS + Zod',
    settlement: '₹4,15,800',
    growth: '+12.7%',
    margin: '21.5%',
    bars: [38, 49, 62, 57, 71, 78],
    products: [
      { name: 'Smart Fitness Band 5', sales: '₹2,10,000', returns: '4.1%', status: 'KEEP', badge: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' },
      { name: 'RGB Mechanical Keyboard', sales: '₹1,32,500', returns: '8.7%', status: 'WATCH', badge: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800' },
      { name: 'Audio Adapter Cable', sales: '₹24,800', returns: '22.0%', status: 'REMOVE', badge: 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800' }
    ]
  }
};

export default function EcomFinancePreview() {
  const [platform, setPlatform] = useState('meesho');
  const current = DATA_MAP[platform];

  return (
    <div className="w-full rounded-xl border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#080c1a] overflow-hidden shadow-sm select-none text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-50 dark:bg-[#0d1224] border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-center gap-2">
          <ProjectLogo projectId="ecomfinance" size="xs" />
          <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
            ecomfinance.app
          </span>
        </div>

        <div className="flex items-center gap-1 text-[9px] font-mono">
          {['meesho', 'amazon', 'flipkart'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPlatform(p)}
              className={`px-2 py-0.5 rounded uppercase font-bold transition-all ${
                platform === p
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-slate-200'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 bg-slate-50/50 dark:bg-[#060812]/60 space-y-2.5">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
            <p className="text-[9px] font-mono text-slate-500 uppercase">Net Settlement</p>
            <p className="text-xs sm:text-sm font-extrabold text-[#0a0f1f] dark:text-slate-100">{current.settlement}</p>
            <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5 font-bold">
              <TrendingUp size={10} /> {current.growth}
            </span>
          </div>

          <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947]">
            <p className="text-[9px] font-mono text-slate-500 uppercase">Net Margin</p>
            <p className="text-xs sm:text-sm font-extrabold text-blue-600 dark:text-blue-400">{current.margin}</p>
            <span className="text-[9px] font-mono text-slate-500 block">Supabase RLS</span>
          </div>

          <div className="p-2 rounded-lg bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947] flex flex-col justify-between">
            <p className="text-[9px] font-mono text-slate-500 uppercase">P&L Trend</p>
            <div className="flex items-end gap-1 h-7 pt-1">
              {current.bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-indigo-400 transition-all duration-300"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-2 rounded-lg bg-blue-50/70 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/25 text-[10px] font-mono">
          <span className="flex items-center gap-1.5 text-blue-900 dark:text-blue-200 font-bold truncate">
            <FileSpreadsheet size={12} className="text-blue-600 dark:text-blue-400 shrink-0" />
            <span className="truncate">{current.file}</span>
          </span>
          <span className="text-blue-800 dark:text-blue-300 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-700 text-[9px] font-semibold shrink-0">
            {current.rows}
          </span>
        </div>

        <div className="rounded-lg border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#0d1224] overflow-hidden text-[10px]">
          <div className="grid grid-cols-12 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/80 border-b border-[#e2e8f4] dark:border-[#1e2947] font-mono text-slate-500 text-[9px] font-semibold">
            <span className="col-span-5">SKU / Product</span>
            <span className="col-span-3 text-right">Sales</span>
            <span className="col-span-2 text-right">Returns</span>
            <span className="col-span-2 text-right">Status</span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {current.products.map((p) => (
              <div key={p.name} className="grid grid-cols-12 px-2.5 py-1.5 items-center">
                <span className="col-span-5 font-bold text-slate-800 dark:text-slate-200 truncate pr-1">{p.name}</span>
                <span className="col-span-3 text-right font-mono text-slate-700 dark:text-slate-300">{p.sales}</span>
                <span className="col-span-2 text-right font-mono text-slate-500">{p.returns}</span>
                <div className="col-span-2 text-right">
                  <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-mono font-bold border ${p.badge}`}>
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
