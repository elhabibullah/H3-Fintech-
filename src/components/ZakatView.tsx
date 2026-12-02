import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { HeartHandshake, CheckCircle2 } from 'lucide-react';
import { useH3 } from '../context/H3Context';
import { WalletLayout } from './WalletLayout';

const GOLD_NISAB_SAR = 27850;

const CHARITIES = [
  'Ehsan National Charity Platform',
  'King Salman Humanitarian Relief (KSRelief)',
  'Qatar Charity Zakat Fund',
  'Dubai Islamic Affairs Zakat Desk',
];

export const ZakatView: React.FC = () => {
  const { user, t, executeZakat } = useH3();
  const [cashHolding, setCashHolding] = useState(() =>
    user ? String(user.balance) : '85400'
  );
  const [sukukHolding, setSukukHolding] = useState(() =>
    user ? String(user.sukukHoldings) : '142000'
  );
  const [goldSilverValue, setGoldSilverValue] = useState('18500');
  const [liabilities, setLiabilities] = useState('0');
  const [selectedCharity, setSelectedCharity] = useState(CHARITIES[0]);

  if (!user) return <Navigate to="/auth" replace />;

  const totalAssets =
    (parseFloat(cashHolding) || 0) +
    (parseFloat(sukukHolding) || 0) +
    (parseFloat(goldSilverValue) || 0);
  const netZakatable = Math.max(0, totalAssets - (parseFloat(liabilities) || 0));
  const meetsNisab = netZakatable >= GOLD_NISAB_SAR;
  const zakatDue = meetsNisab ? Number((netZakatable * 0.025).toFixed(2)) : 0;
  const remainingDue = Math.max(0, Number((zakatDue - user.zakatContributedYTD).toFixed(2)));

  const handlePayNow = () => {
    if (remainingDue <= 0) return;
    executeZakat(remainingDue, selectedCharity);
  };

  return (
    <WalletLayout title={t.zakat}>
      {() => (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-8 lg:col-span-7">
              <div className="border-b border-white/[0.08] pb-5">
                <h2 className="font-display text-lg font-semibold text-white">
                  AAOIFI Zakat Al-Mal Calculator
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Pre-filled from your live H3 cash and Sukuk balances · 85g Gold Nisab Threshold ({GOLD_NISAB_SAR.toLocaleString()} SAR)
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Cash & Wadiah Balance (SAR)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={cashHolding}
                    onChange={(e) => setCashHolding(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Sovereign & Corporate Sukuk (SAR)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={sukukHolding}
                    onChange={(e) => setSukukHolding(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Physical Gold & Silver Value (SAR)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={goldSilverValue}
                    onChange={(e) => setGoldSilverValue(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Short-Term Liabilities Due (SAR)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={liabilities}
                    onChange={(e) => setLiabilities(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">
                  Certified Distribution Channel
                </label>
                <select
                  value={selectedCharity}
                  onChange={(e) => setSelectedCharity(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                >
                  {CHARITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-5">
                <div className="flex items-center gap-2.5 text-emerald-400">
                  <HeartHandshake className="h-5 w-5" />
                  <h2 className="font-display text-lg font-semibold text-white">
                    Annual Zakat Summary
                  </h2>
                </div>

                <dl className="space-y-3.5 border-y border-white/[0.08] py-5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Net Zakatable Wealth</dt>
                    <dd className="font-mono font-medium text-white tabular-nums">
                      {netZakatable.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Nisab Threshold (85g Gold)</dt>
                    <dd className="font-mono text-slate-300 tabular-nums">
                      {GOLD_NISAB_SAR.toLocaleString()} SAR · {meetsNisab ? 'Eligible' : 'Below Nisab'}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Total 2.5% Obligation</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {zakatDue.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Already Distributed (YTD)</dt>
                    <dd className="font-mono font-medium text-emerald-400 tabular-nums">
                      -{user.zakatContributedYTD.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR
                    </dd>
                  </div>
                </dl>

                <div>
                  <p className="text-xs text-slate-400">Remaining Annual Zakat Due</p>
                  <p className="mt-1 font-mono text-3xl font-semibold text-emerald-400 tabular-nums">
                    {remainingDue.toLocaleString(undefined, { minimumFractionDigits: 2 })}{' '}
                    <span className="text-base font-medium text-slate-300">SAR</span>
                  </p>
                </div>
              </div>

              <div className="mt-6">
                {remainingDue <= 0 ? (
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>Your annual Zakat Al-Mal obligation for this Hawl is fulfilled.</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handlePayNow}
                    className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                  >
                    Distribute {remainingDue.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR Now
                  </button>
                )}
              </div>
            </section>
          </div>
        </div>
      )}
    </WalletLayout>
  );
};
