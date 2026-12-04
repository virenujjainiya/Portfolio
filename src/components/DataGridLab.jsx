import React, { useState, useMemo } from 'react';
import { Table, Search, ArrowUpDown, Cpu, CheckCircle2, Play, Pause } from 'lucide-react';

function generateRows(count = 10000) {
  const statuses = ['PROCESSED', 'SETTLED', 'SYNCED', 'QUEUED'];
  const platforms = ['Shopify GraphQL', 'WooCommerce', 'Amazon', 'EDI / SOAP'];
  const rows = [];
  for (let i = 1; i <= count; i++) {
    rows.push({
      id: `ORD-${100000 + i}`,
      source: platforms[i % platforms.length],
      status: statuses[i % statuses.length],
      amount: `$${((i * 17.35) % 850 + 12.5).toFixed(2)}`,
      syncRunning: i % 2 === 0
    });
  }
  return rows;
}

const ALL_DATA = generateRows(10000);

export default function DataGridLab() {
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [sortField, setSortField] = useState('id');
  const [sortAsc, setSortAsc] = useState(true);
  const [scrollTop, setScrollTop] = useState(0);
  const [syncOverrides, setSyncOverrides] = useState({});

  const filteredData = useMemo(() => {
    const q = search.toLowerCase();
    return ALL_DATA.filter((row) => {
      const matchSearch =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.source.toLowerCase().includes(q) ||
        row.amount.includes(q);
      const matchStatus = selectedStatus === 'ALL' || row.status === selectedStatus;
      return matchSearch && matchStatus;
    });
  }, [search, selectedStatus]);

  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (sortField === 'amount') {
        valA = parseFloat(valA.replace('$', ''));
        valB = parseFloat(valB.replace('$', ''));
      }
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortField, sortAsc]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const toggleRowSync = (row) => {
    const current = syncOverrides[row.id] ?? row.syncRunning;
    setSyncOverrides((prev) => ({ ...prev, [row.id]: !current }));
  };

  const ROW_HEIGHT = 42;
  const VIEWPORT_HEIGHT = 270;
  const totalCount = sortedData.length;
  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - 3);
  const endIndex = Math.min(totalCount, Math.floor((scrollTop + VIEWPORT_HEIGHT) / ROW_HEIGHT) + 3);
  const visibleRows = sortedData.slice(startIndex, endIndex);
  const offsetY = startIndex * ROW_HEIGHT;

  return (
    <div className="bento-card rounded-2xl p-4 sm:p-6 flex flex-col space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e2e8f4] dark:border-[#1e2947]">
        <div className="flex items-start sm:items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/25 shrink-0">
            <Table size={18} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-sm sm:text-base text-[#0a0f1f] dark:text-slate-100">
                10,000-Row Virtualized Grid &amp; Multi-Row Sync Hook
              </h3>
              <span className="text-[10px] font-mono text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 px-2 py-0.5 rounded-full font-bold">
                6k → 2k LOC Modular Pattern
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Separating filters, search, virtualized grid &amp; per-row Play/Pause background sync concurrency.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
          <Cpu size={14} className="text-blue-600 dark:text-blue-400" />
          <span>10,000 Records • Memoized Windowing</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="relative flex-1 min-w-0">
          <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            id="datagrid-search"
            name="datagridSearch"
            aria-label="Search 10,000 orders"
            type="text"
            placeholder="Search 10,000 orders (e.g., Shopify, ORD-100025)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900/80 border border-[#e2e8f4] dark:border-[#1e2947] rounded-xl pl-8 pr-3 py-2 text-xs text-[#0a0f1f] dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-blue-500 font-mono"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          {['ALL', 'PROCESSED', 'SETTLED', 'SYNCED'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setSelectedStatus(st)}
              className={`px-2.5 py-1.5 sm:py-1 rounded-lg text-[11px] font-semibold transition-all ${
                selectedStatus === st
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-[#0a0f1f] dark:hover:text-slate-200 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#e2e8f4] dark:border-[#1e2947] bg-white dark:bg-[#060812] overflow-x-auto custom-scrollbar shadow-xs">
        <div className="min-w-[540px]">
        <div className="grid grid-cols-12 px-4 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-b border-[#e2e8f4] dark:border-[#1e2947] text-[11px] font-mono text-slate-600 dark:text-slate-400 select-none">
          <div
            onClick={() => handleSort('id')}
            className="col-span-3 flex items-center gap-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-300"
          >
            <span>ORDER ID</span>
            <ArrowUpDown size={11} />
          </div>
          <div
            onClick={() => handleSort('source')}
            className="col-span-3 flex items-center gap-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-300"
          >
            <span>CHANNEL</span>
            <ArrowUpDown size={11} />
          </div>
          <div className="col-span-2">STATUS</div>
          <div
            onClick={() => handleSort('amount')}
            className="col-span-2 text-right flex items-center justify-end gap-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-300"
          >
            <span>AMOUNT</span>
            <ArrowUpDown size={11} />
          </div>
          <div className="col-span-2 text-right">SYNC HOOK</div>
        </div>

        <div
          onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
          style={{ height: VIEWPORT_HEIGHT }}
          className="overflow-y-auto relative custom-scrollbar font-mono text-xs"
        >
          <div style={{ height: totalCount * ROW_HEIGHT, position: 'relative' }}>
            <div style={{ transform: `translateY(${offsetY}px)`, position: 'absolute', width: '100%' }}>
              {visibleRows.map((row) => {
                const isRunning = syncOverrides[row.id] ?? row.syncRunning;
                return (
                  <div
                    key={row.id}
                    className="grid grid-cols-12 px-4 items-center border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-slate-700 dark:text-slate-300"
                    style={{ height: ROW_HEIGHT }}
                  >
                    <div className="col-span-3 font-semibold text-blue-600 dark:text-blue-400 truncate pr-1">{row.id}</div>
                    <div className="col-span-3 text-slate-800 dark:text-slate-300 font-medium truncate pr-1">{row.source}</div>
                    <div className="col-span-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          row.status === 'PROCESSED'
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : row.status === 'SETTLED'
                            ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300'
                            : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                    <div className="col-span-2 text-right font-medium text-[#0a0f1f] dark:text-slate-100">{row.amount}</div>
                    <div className="col-span-2 text-right">
                      <button
                        type="button"
                        onClick={() => toggleRowSync(row)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${
                          isRunning
                            ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {isRunning ? <Pause size={10} /> : <Play size={10} />}
                        <span>{isRunning ? 'Syncing' : 'Paused'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pt-1 gap-2">
        <span>Matching records: <strong className="text-[#0a0f1f] dark:text-slate-200">{sortedData.length.toLocaleString()}</strong> of 10,000</span>
        <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-medium">
          <CheckCircle2 size={14} /> Virtualized windowing + concurrency state isolation
        </span>
      </div>
    </div>
  );
}
