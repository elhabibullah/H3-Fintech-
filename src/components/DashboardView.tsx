import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  HeartHandshake,
  Copy,
  Check,
  ChevronRight,
} from 'lucide-react';
import { AreaTrendChart } from './AreaTrendChart';
import { useH3 } from '../context/H3Context';
import { WalletLayout } from './WalletLayout';
import { MetalCard3D } from './MetalCard3D';
import { CURRENCY_RATES_FROM_SAR, PORTFOLIO_CHART_DATA } from '../data/h3Data';
import { CurrencyCode } from '../types/h3';

const DISPLAY_CURRENCIES: CurrencyCode[] = ['SAR', 'USD', 'AED', 'EUR'];

export const DashboardView: React.FC = () => {
  const { user, transactions, lang, t } = useH3();
  const navigate = useNavigate();
  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>('SAR');
  const [copiedIban, setCopiedIban] = useState(false);

  if (!user) return <Navigate to="/auth" replace />;

  const rate = CURRENCY_RATES_FROM_SAR[displayCurrency].rate;
  const convertedBalance = user.balance * rate;
  const convertedSukuk = user.sukukHoldings * rate;
  const convertedZakat = user.zakatContributedYTD * rate;

  const handleCopyIban = () => {
    navigator.clipboard?.writeText(user.iban.replace(/\s+/g, '')).catch(() => {});
    setCopiedIban(true);
    window.setTimeout(() => setCopiedIban(false), 1800);
  };

  return (
    <WalletLayout title={t.overview}>
      {(openAction) => (
        <div className="space-y-8">
          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="font-mono text-slate-300">{user.iban}</span>
                <button
                  type="button"
                  onClick={handleCopyIban}
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
                >
                  {copiedIban ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedIban ? 'Copied' : 'Copy IBAN'}</span>
                </button>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#07080A] p-1">
                {DISPLAY_CURRENCIES.map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => setDisplayCurrency(cur)}
                    className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                      displayCurrency === cur
                        ? 'bg-white/12 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {cur}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="p-6">
                <p className="text-xs font-medium text-slate-400">{t.availableBalance}</p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {convertedBalance.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{' '}
                  <span className="text-base font-medium text-emerald-400">{displayCurrency}</span>
                </p>
                <p className="mt-1.5 text-xs text-slate-400">
                  Wadiah Current Account · 0% Interest
                </p>
              </div>

              <div className="p-6">
                <p className="text-xs font-medium text-slate-400">{t.sukukPortfolio}</p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {convertedSukuk.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{' '}
                  <span className="text-base font-medium text-slate-400">{displayCurrency}</span>
                </p>
                <p className="mt-1.5 text-xs text-emerald-400">
                  +5.4% Annualized Sovereign Sukuk Yield
                </p>
              </div>

              <div className="p-6">
                <p className="text-xs font-medium text-slate-400">{t.zakatYtd}</p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {convertedZakat.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{' '}
                  <span className="text-base font-medium text-slate-400">{displayCurrency}</span>
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/zakat')}
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-emerald-400"
                >
                  <span>Open Zakat Nisab Calculator</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-white/[0.08] p-4 sm:grid-cols-4">
              <button
                type="button"
                onClick={() => openAction('send')}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07080A] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-emerald-500/40 hover:bg-white/[0.04]"
              >
                <ArrowUpRight className="h-4 w-4 text-emerald-400" />
                <span>{t.sendMoney}</span>
              </button>
              <button
                type="button"
                onClick={() => openAction('deposit')}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07080A] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-emerald-500/40 hover:bg-white/[0.04]"
              >
                <ArrowDownLeft className="h-4 w-4 text-emerald-400" />
                <span>{t.addFunds}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/market')}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07080A] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-emerald-500/40 hover:bg-white/[0.04]"
              >
                <RefreshCw className="h-4 w-4 text-emerald-400" />
                <span>{t.convertFx}</span>
              </button>
              <button
                type="button"
                onClick={() => openAction('zakat')}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07080A] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-emerald-500/40 hover:bg-white/[0.04]"
              >
                <HeartHandshake className="h-4 w-4 text-emerald-400" />
                <span>{t.payZakat}</span>
              </button>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 lg:col-span-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-base font-semibold text-white">
                    Liquidity & Sukuk Trajectory
                  </h2>
                  <p className="text-xs text-slate-400">
                    Monthly Sharia-audited closing balances (SAR)
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    Sukuk Holdings
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-slate-300" aria-hidden="true" />
                    Cash Liquidity
                  </span>
                </div>
              </div>

              <AreaTrendChart
                data={PORTFOLIO_CHART_DATA.map((d) => ({
                  label: d.month,
                  value: d.sukuk,
                  secondaryValue: d.balance,
                }))}
                height={240}
                unit="SAR"
                primaryLabel="Sukuk"
                secondaryLabel="Cash"
                showYAxis
              />
            </section>

            <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-base font-semibold text-white">Primary Metal Card</h2>
                  <p className="text-xs text-slate-400">Click card to flip for CVV & number</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/cards')}
                  className="text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  Manage ({user.cards.length}) →
                </button>
              </div>

              {user.cards[0] ? (
                <MetalCard3D
                  card={user.cards[0]}
                  holderName={`${user.firstName} ${user.lastName}`}
                  compact
                />
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/15 p-8 text-center">
                  <p className="text-sm text-slate-300">No active cards issued yet.</p>
                  <button
                    type="button"
                    onClick={() => navigate('/cards')}
                    className="mt-3 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    Issue Your First Card
                  </button>
                </div>
              )}
            </section>
          </div>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div>
                <h2 className="font-display text-base font-semibold text-white">
                  {t.recentActivity}
                </h2>
                <p className="text-xs text-slate-400">
                  Latest cleared settlements across GCC rails and Sukuk distributions
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/history')}
                className="text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
              >
                {t.viewAll} →
              </button>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {transactions.slice(0, 5).map((txn) => (
                <div
                  key={txn.id}
                  onClick={() => navigate('/history')}
                  className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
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
                      <p className="truncate text-sm font-medium text-white">
                        {lang === 'ar' ? txn.titleAr : txn.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-400">
                        {txn.counterparty} · {txn.date}, {txn.timestamp}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p
                      className={`font-mono text-sm font-semibold tabular-nums ${
                        txn.type === 'in' ? 'text-emerald-400' : 'text-white'
                      }`}
                    >
                      {txn.type === 'in' ? '+' : '-'}
                      {txn.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}{' '}
                      <span className="text-xs font-normal text-slate-400">{txn.currency}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{txn.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </WalletLayout>
  );
};
