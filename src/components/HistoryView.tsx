import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useH3 } from '../context/H3Context';
import { WalletLayout } from './WalletLayout';
import { H3Transaction } from '../types/h3';

type FilterTab = 'all' | 'in' | 'out' | 'sharia';

export const HistoryView: React.FC = () => {
  const { transactions, lang, t, showToast } = useH3();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [selectedTxn, setSelectedTxn] = useState<H3Transaction | null>(null);

  const filtered = useMemo(() => {
    return transactions.filter((txn) => {
      if (filter === 'in' && txn.type !== 'in') return false;
      if (filter === 'out' && txn.type !== 'out') return false;
      if (filter === 'sharia' && txn.category !== 'sukuk' && txn.category !== 'zakat') return false;

      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          txn.title.toLowerCase().includes(q) ||
          txn.counterparty.toLowerCase().includes(q) ||
          txn.reference.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [transactions, filter, query]);

  const handleExportCsv = () => {
    const header = ['Reference', 'Date', 'Title', 'Counterparty', 'Type', 'Amount', 'Currency', 'Status'];
    const rows = filtered.map((tx) => [
      tx.reference,
      `${tx.date} ${tx.timestamp}`,
      `"${tx.title.replace(/"/g, '""')}"`,
      `"${tx.counterparty.replace(/"/g, '""')}"`,
      tx.type === 'in' ? 'Credit' : 'Debit',
      tx.amount.toFixed(2),
      tx.currency,
      tx.status,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'h3-sharia-ledger.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported audited ledger CSV', 'success');
  };

  return (
    <WalletLayout title={t.history}>
      {() => (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search merchant, counterparty, or reference..."
                className="w-full rounded-xl border border-white/10 bg-[#0E1117] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#0E1117] p-1">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'in', label: 'Incoming' },
                  { id: 'out', label: 'Outgoing' },
                  { id: 'sharia', label: 'Zakat & Sukuk' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as FilterTab)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      filter === tab.id
                        ? 'bg-white/12 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E1117] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CSV</span>
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E1117]">
            {filtered.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-sm font-medium text-white">No transactions match your filter</p>
                <p className="mt-1 text-xs text-slate-400">
                  Clear your search query or switch category tabs to view all ledger entries.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setFilter('all');
                  }}
                  className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/6"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-xs font-medium text-slate-400">
                      <th className="py-3.5 px-6">Transaction</th>
                      <th className="py-3.5 px-4 hidden md:table-cell">Reference</th>
                      <th className="py-3.5 px-4 hidden sm:table-cell">Date</th>
                      <th className="py-3.5 px-4 hidden lg:table-cell">Status</th>
                      <th className="py-3.5 px-6 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-sm">
                    {filtered.map((txn) => (
                      <tr
                        key={txn.id}
                        onClick={() => setSelectedTxn(txn)}
                        className="cursor-pointer transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                                txn.type === 'in'
                                  ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                                  : 'border-white/10 bg-white/[0.04] text-slate-300'
                              }`}
                            >
                              {txn.type === 'in' ? (
                                <ArrowDownLeft className="h-4 w-4" />
                              ) : (
                                <ArrowUpRight className="h-4 w-4" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-medium text-white">
                                {lang === 'ar' ? txn.titleAr : txn.title}
                              </p>
                              <p className="truncate text-xs text-slate-400">{txn.counterparty}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 hidden md:table-cell font-mono text-xs text-slate-400">
                          {txn.reference}
                        </td>
                        <td className="py-4 px-4 hidden sm:table-cell text-xs text-slate-300 tabular-nums whitespace-nowrap">
                          {txn.date} · {txn.timestamp}
                        </td>
                        <td className="py-4 px-4 hidden lg:table-cell">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{txn.status}</span>
                          </span>
                        </td>
                        <td
                          className={`py-4 px-6 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                            txn.type === 'in' ? 'text-emerald-400' : 'text-white'
                          }`}
                        >
                          {txn.type === 'in' ? '+' : '-'}
                          {txn.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}{' '}
                          <span className="text-xs font-normal text-slate-400">{txn.currency}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {selectedTxn && (
            <div
              className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
              role="dialog"
              aria-modal="true"
            >
              <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101319] p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-display text-base font-semibold text-white">
                    Sharia Settlement Receipt
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedTxn(null)}
                    aria-label="Close receipt"
                    className="rounded-lg p-1 text-slate-400 hover:bg-white/8 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="py-6 text-center border-b border-white/10">
                  <p className="text-xs text-slate-400">{selectedTxn.counterparty}</p>
                  <p
                    className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${
                      selectedTxn.type === 'in' ? 'text-emerald-400' : 'text-white'
                    }`}
                  >
                    {selectedTxn.type === 'in' ? '+' : '-'}
                    {selectedTxn.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}{' '}
                    {selectedTxn.currency}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{selectedTxn.status} · {selectedTxn.date}, {selectedTxn.timestamp}</span>
                  </p>
                </div>

                <dl className="mt-5 space-y-3 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Reference ID</dt>
                    <dd className="font-mono text-white">{selectedTxn.reference}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Description</dt>
                    <dd className="text-right text-white">{selectedTxn.title}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Sharia Audit Note</dt>
                    <dd className="text-right text-emerald-300">{selectedTxn.shariaNote}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedTxn(null)}
                    className="w-full rounded-xl bg-white/10 py-2.5 text-xs font-semibold text-white hover:bg-white/15"
                  >
                    Close Receipt
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </WalletLayout>
  );
};
