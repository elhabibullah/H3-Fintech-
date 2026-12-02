import React, { useState } from 'react';
import { X, ArrowUpRight, ArrowDownLeft, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { useH3 } from '../context/H3Context';

export type WalletActionMode = 'send' | 'deposit' | 'zakat' | null;

interface ActionModalProps {
  mode: WalletActionMode;
  onClose: () => void;
}

const CHARITIES = [
  'Ehsan National Charity Platform',
  'King Salman Humanitarian Relief (KSRelief)',
  'Qatar Charity Zakat Fund',
  'Dubai Islamic Affairs Zakat Desk',
];

export const ActionModal: React.FC<ActionModalProps> = ({ mode, onClose }) => {
  const { user, executeTransfer, executeDeposit, executeZakat } = useH3();
  const [recipient, setRecipient] = useState('Tariq Al-Mansour');
  const [iban, setIban] = useState('SA44 2000 0001 2345 6789 9940');
  const [source, setSource] = useState('Al Rajhi Bank — Linked Account');
  const [charity, setCharity] = useState(CHARITIES[0]);
  const [amount, setAmount] = useState('1500');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  if (!mode || !user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const numeric = parseFloat(amount);
    if (isNaN(numeric) || numeric <= 0) {
      setError('Enter a valid positive amount in SAR.');
      return;
    }

    if (mode === 'send') {
      if (!recipient.trim() || iban.trim().length < 8) {
        setError('Enter recipient name and a valid GCC IBAN.');
        return;
      }
      const ok = executeTransfer(recipient.trim(), iban.trim(), numeric, note);
      if (!ok) {
        setError('Amount exceeds your available SAR balance.');
        return;
      }
    } else if (mode === 'deposit') {
      executeDeposit(source, numeric);
    } else if (mode === 'zakat') {
      const ok = executeZakat(numeric, charity);
      if (!ok) {
        setError('Amount exceeds your available SAR balance.');
        return;
      }
    }

    setDone(true);
    window.setTimeout(() => {
      setDone(false);
      onClose();
    }, 1100);
  };

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101319] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/8 pb-4">
          <div className="flex items-center gap-2.5">
            {mode === 'send' && <ArrowUpRight className="h-5 w-5 text-emerald-400" />}
            {mode === 'deposit' && <ArrowDownLeft className="h-5 w-5 text-emerald-400" />}
            {mode === 'zakat' && <HeartHandshake className="h-5 w-5 text-emerald-400" />}
            <h2 className="font-display text-lg font-semibold text-white">
              {mode === 'send' && 'Send GCC Transfer'}
              {mode === 'deposit' && 'Add Wallet Liquidity'}
              {mode === 'zakat' && 'Distribute Zakat Al-Mal'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/8 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-400 mb-3" />
            <p className="font-display text-lg font-semibold text-white">Settlement Verified</p>
            <p className="mt-1 text-sm text-slate-400">
              Your ledger and available balance have been updated.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-[#090B0F] px-4 py-3 text-xs border border-white/6">
              <span className="text-slate-400">Available Liquidity</span>
              <span className="font-mono font-semibold text-white tabular-nums">
                {user.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR
              </span>
            </div>

            {mode === 'send' && (
              <>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">Recipient Name</label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#090B0F] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-emerald-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">Destination IBAN</label>
                  <input
                    type="text"
                    value={iban}
                    onChange={(e) => setIban(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#090B0F] px-3.5 py-2.5 font-mono text-sm text-white outline-none transition-colors focus:border-emerald-500"
                  />
                </div>
              </>
            )}

            {mode === 'deposit' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">Funding Source</label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#090B0F] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                >
                  <option value="Al Rajhi Bank — Linked Account">Al Rajhi Bank — Linked Account</option>
                  <option value="SNB Private Wire (SAMA)">SNB Private Wire (SAMA)</option>
                  <option value="Dubai Islamic Bank Transfer">Dubai Islamic Bank Transfer</option>
                  <option value="Qatar Islamic Bank (QIB)">Qatar Islamic Bank (QIB)</option>
                </select>
              </div>
            )}

            {mode === 'zakat' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">Verified Zakat Channel</label>
                <select
                  value={charity}
                  onChange={(e) => setCharity(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#090B0F] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                >
                  {CHARITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">Amount (SAR)</label>
              <input
                type="number"
                step="0.01"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-[#090B0F] px-3.5 py-2.5 font-mono text-base font-medium text-white tabular-nums outline-none transition-colors focus:border-emerald-500"
              />
              <div className="flex gap-2 pt-1">
                {['500', '1500', '5000'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300 hover:bg-white/10 hover:text-white"
                  >
                    {Number(preset).toLocaleString()} SAR
                  </button>
                ))}
              </div>
            </div>

            {mode === 'send' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">Reference Note (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Consulting invoice settlement"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#090B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-500"
                />
              </div>
            )}

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/6 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
              >
                {mode === 'send' && 'Confirm Transfer'}
                {mode === 'deposit' && 'Confirm Deposit'}
                {mode === 'zakat' && 'Confirm Zakat'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
