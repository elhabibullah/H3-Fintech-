import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ArrowUpDown, TrendingUp } from 'lucide-react';
import { AreaTrendChart } from './AreaTrendChart';
import { useH3 } from '../context/H3Context';
import { WalletLayout } from './WalletLayout';
import { CURRENCY_RATES_FROM_SAR, MARKET_INSTRUMENTS } from '../data/h3Data';
import { CurrencyCode } from '../types/h3';

type Timeframe = '1D' | '1W' | '1M' | '1Y';
const CURRENCIES: CurrencyCode[] = ['SAR', 'USD', 'AED', 'EUR', 'GBP', 'QAR'];

export const MarketView: React.FC = () => {
  const { user, t, executeFxConversion } = useH3();
  const [selectedId, setSelectedId] = useState(MARKET_INSTRUMENTS[0].id);
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');

  const [fromCur, setFromCur] = useState<CurrencyCode>('SAR');
  const [toCur, setToCur] = useState<CurrencyCode>('USD');
  const [amount, setAmount] = useState('5000');

  if (!user) return <Navigate to="/auth" replace />;

  const instrument =
    MARKET_INSTRUMENTS.find((m) => m.id === selectedId) || MARKET_INSTRUMENTS[0];
  const chartData = instrument.series[timeframe];

  const numericAmount = parseFloat(amount) || 0;
  const converted =
    (numericAmount / CURRENCY_RATES_FROM_SAR[fromCur].rate) *
    CURRENCY_RATES_FROM_SAR[toCur].rate;
  const effectiveRate =
    CURRENCY_RATES_FROM_SAR[toCur].rate / CURRENCY_RATES_FROM_SAR[fromCur].rate;

  const handleSwap = () => {
    setFromCur(toCur);
    setToCur(fromCur);
  };

  const handleConvertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeFxConversion(fromCur, toCur, numericAmount);
  };

  return (
    <WalletLayout title={t.market}>
      {() => (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MARKET_INSTRUMENTS.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-2xl border p-5 text-left transition-colors ${
                    active
                      ? 'border-emerald-500/50 bg-[#121720]'
                      : 'border-white/[0.08] bg-[#0E1117] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-white">
                      {item.symbol}
                    </span>
                    <span className="font-mono text-xs font-medium text-emerald-400 tabular-nums">
                      +{item.changePct.toFixed(2)}%
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-2xl font-semibold text-white tabular-nums">
                    {item.price.toLocaleString(undefined, {
                      minimumFractionDigits: item.price < 10 ? 4 : 2,
                    })}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-400">{item.shariaStatus}</p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 lg:col-span-7">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <TrendingUp className="h-4 w-4 text-emerald-400" />
                    <h2 className="font-display text-lg font-semibold text-white">
                      {instrument.symbol} — {instrument.name}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {instrument.shariaStatus} · Spot Mid-Market Reference
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#07080A] p-1">
                  {(['1D', '1W', '1M', '1Y'] as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                        timeframe === tf
                          ? 'bg-white/12 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              <AreaTrendChart
                data={chartData}
                height={270}
                unit={instrument.unit}
                primaryLabel={instrument.symbol}
                showYAxis
              />
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 lg:col-span-5">
              <div className="border-b border-white/[0.08] pb-4">
                <h2 className="font-display text-lg font-semibold text-white">
                  Spot FX Treasury Converter
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Immediate settlement against your SAR liquidity ({user.balance.toLocaleString()} SAR available)
                </p>
              </div>

              <form onSubmit={handleConvertSubmit} className="mt-5 space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">Sell Amount</label>
                  <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#07080A]">
                    <input
                      type="number"
                      min="1"
                      step="0.01"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-transparent px-3.5 py-3 font-mono text-base font-medium text-white tabular-nums outline-none"
                    />
                    <select
                      value={fromCur}
                      onChange={(e) => setFromCur(e.target.value as CurrencyCode)}
                      aria-label="Sell currency"
                      className="border-l border-white/10 bg-[#0E1117] px-3 font-mono text-xs font-semibold text-white outline-none"
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    1 {fromCur} = {effectiveRate.toFixed(4)} {toCur}
                  </span>
                  <button
                    type="button"
                    onClick={handleSwap}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-white/6 hover:text-white"
                  >
                    <ArrowUpDown className="h-3.5 w-3.5" />
                    <span>Swap</span>
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Receive Immediately
                  </label>
                  <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#07080A]">
                    <div className="flex-1 px-3.5 py-3 font-mono text-base font-semibold text-emerald-400 tabular-nums">
                      {converted.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                    <select
                      value={toCur}
                      onChange={(e) => setToCur(e.target.value as CurrencyCode)}
                      aria-label="Buy currency"
                      className="border-l border-white/10 bg-[#0E1117] px-3 font-mono text-xs font-semibold text-white outline-none"
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="rounded-xl border border-white/6 bg-[#07080A] px-4 py-3 text-xs text-slate-400 flex justify-between">
                  <span>Sharia Settlement Basis</span>
                  <span className="text-emerald-400 font-medium">Spot Taqabud · 0% Margin</span>
                </div>

                <button
                  type="submit"
                  disabled={fromCur === toCur}
                  className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:opacity-40"
                >
                  Execute Spot Conversion
                </button>
              </form>
            </section>
          </div>
        </div>
      )}
    </WalletLayout>
  );
};
