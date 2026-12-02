import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Plus, AlertTriangle } from 'lucide-react';
import { useH3 } from '../context/H3Context';
import { WalletLayout } from './WalletLayout';
import { MetalCard3D, CARD_THEME_META } from './MetalCard3D';
import { CardBrand, CardCategory, CardTheme, H3Card } from '../types/h3';

const CARD_THEMES: CardTheme[] = ['gold', 'silver', 'black', 'green', 'white'];

export const CardsView: React.FC = () => {
  const { user, t, addCard, toggleFreezeCard, deleteCard } = useH3();
  const [selectedBrand, setSelectedBrand] = useState<CardBrand>('VISA');
  const [selectedCategory, setSelectedCategory] = useState<CardCategory>('DEBIT');
  const [selectedTheme, setSelectedTheme] = useState<CardTheme>('gold');
  const [customLabel, setCustomLabel] = useState('');
  const [pendingDelete, setPendingDelete] = useState<H3Card | null>(null);

  if (!user) return <Navigate to="/auth" replace />;

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    addCard(
      selectedBrand,
      selectedCategory,
      selectedTheme,
      customLabel.trim() || undefined
    );
    setCustomLabel('');
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    deleteCard(pendingDelete.id);
    setPendingDelete(null);
  };

  const previewCard: H3Card = {
    id: 'preview-studio',
    number: selectedBrand === 'VISA' ? '4000 5821 9044 7210' : '5500 3910 8824 6190',
    expiry: '12/30',
    cvv: '731',
    type: selectedBrand,
    category: selectedCategory,
    theme: selectedTheme,
    label: customLabel || CARD_THEME_META[selectedTheme].name,
  };

  return (
    <WalletLayout title={t.cards}>
      {() => (
        <div className="space-y-10">
          <section className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Active Digital & Metal Cards
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {user.cards.length} active cards · Click any card face to inspect CVV and full card number
                </p>
              </div>
            </div>

            {user.cards.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#0E1117] p-12 text-center">
                <p className="text-sm font-medium text-white">Your card vault is empty</p>
                <p className="mt-1 text-xs text-slate-400">
                  Configure a finish below to issue an instant Sharia-compliant Visa or Mastercard.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {user.cards.map((card) => (
                  <div
                    key={card.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-5 sm:p-6"
                  >
                    <MetalCard3D
                      card={card}
                      holderName={`${user.firstName} ${user.lastName}`}
                      interactiveControls
                      onToggleFreeze={toggleFreezeCard}
                      onRequestDelete={(c) => setPendingDelete(c)}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-8">
            <div className="border-b border-white/[0.08] pb-5">
              <h2 className="font-display text-lg font-semibold text-white">
                {t.issueNewCard}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Instant issuance with Apple Pay provisioning, zero annual Riba, and instant spend freeze controls.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <form onSubmit={handleIssue} className="space-y-5 lg:col-span-6">
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Card Network
                  </label>
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#07080A] p-1">
                    {(['VISA', 'MASTERCARD'] as CardBrand[]).map((brand) => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => setSelectedBrand(brand)}
                        className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                          selectedBrand === brand
                            ? 'bg-emerald-600 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Product Structure
                  </label>
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#07080A] p-1">
                    {(['DEBIT', 'CREDIT'] as CardCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                          selectedCategory === cat
                            ? 'bg-white/12 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {cat === 'DEBIT' ? 'Wadiah Debit' : 'Murabaha Credit'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Finish — <span className="text-white">{CARD_THEME_META[selectedTheme].name}</span>
                  </label>
                  <div className="flex items-center gap-3 pt-1">
                    {CARD_THEMES.map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        onClick={() => setSelectedTheme(theme)}
                        aria-label={`Select ${CARD_THEME_META[theme].name}`}
                        className={`h-10 w-10 rounded-full border transition-transform ${
                          CARD_THEME_META[theme].swatch
                        } ${
                          selectedTheme === theme
                            ? 'scale-110 ring-2 ring-emerald-400 ring-offset-2 ring-offset-[#0E1117]'
                            : 'border-white/20 opacity-75 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Card Nickname (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dubai Travel Reserve"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <Plus className="h-4 w-4" />
                  <span>Issue Instant Digital Card</span>
                </button>
              </form>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-white/[0.08] bg-[#07080A] p-6">
                  <p className="mb-4 text-xs font-medium text-slate-400">
                    Live Issuance Preview
                  </p>
                  <MetalCard3D
                    card={previewCard}
                    holderName={`${user.firstName} ${user.lastName}`}
                    compact
                  />
                </div>
              </div>
            </div>
          </section>

          {pendingDelete && (
            <div
              className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
              role="dialog"
              aria-modal="true"
            >
              <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#101319] p-6 shadow-2xl">
                <div className="flex items-center gap-3 text-red-400">
                  <AlertTriangle className="h-5 w-5" />
                  <h3 className="font-display text-base font-semibold text-white">
                    Close Digital Card?
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Card ending in <span className="font-mono text-white">{pendingDelete.number.slice(-4)}</span> ({pendingDelete.type}) will be permanently deactivated.
                </p>
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setPendingDelete(null)}
                    className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/6 hover:text-white"
                  >
                    Keep Card
                  </button>
                  <button
                    type="button"
                    onClick={confirmDelete}
                    className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500"
                  >
                    Close Permanently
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
