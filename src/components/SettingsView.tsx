import React, { useState, useRef } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Camera, AlertTriangle, LogOut, Globe } from 'lucide-react';
import { useH3 } from '../context/H3Context';
import { WalletLayout } from './WalletLayout';
import { SmartImage } from './H3Logo';
import { PWAInstallButton } from './PWAInstallButton';
import { ASSETS, GCC_COUNTRIES } from '../data/h3Data';
import { H3User } from '../types/h3';

export const SettingsView: React.FC = () => {
  const { user, lang, setLang, t, updateProfile, logout, deleteAccount } = useH3();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<H3User | null>(user);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  if (!user || !form) return <Navigate to="/auth" replace />;

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((prev) => (prev ? { ...prev, profileImage: ev.target?.result as string } : prev));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  const handleConfirmDelete = () => {
    setConfirmDeleteOpen(false);
    deleteAccount();
    navigate('/');
  };

  return (
    <WalletLayout title={t.settings}>
      {() => (
        <div className="max-w-3xl space-y-8">
          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="h-20 w-20 overflow-hidden rounded-2xl border border-white/10 bg-[#07080A]">
                    <SmartImage
                      src={form.profileImage || ASSETS.memberPortrait}
                      alt={`${form.firstName} ${form.lastName}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    aria-label={t.uploadPortrait}
                    className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-lg hover:bg-emerald-500"
                  >
                    <Camera className="h-4 w-4" />
                  </button>
                  <input
                    type="file"
                    ref={fileRef}
                    onChange={handleUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">
                    {form.firstName} {form.lastName}
                  </h2>
                  <p className="font-mono text-xs text-slate-400">{form.iban}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                <Globe className="h-3.5 w-3.5 text-emerald-400" />
                <span>{lang === 'en' ? 'Switch to العربية (RTL)' : 'Switch to English (LTR)'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.firstName}</label>
                <input
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.lastName}</label>
                <input
                  required
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.dob}</label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    required
                    value={form.dob}
                    onChange={(e) => setForm({ ...form, dob: e.target.value })}
                    className="flex-1 rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                  />
                  <select
                    value={form.calendarType}
                    onChange={(e) =>
                      setForm({ ...form, calendarType: e.target.value as 'Gregorian' | 'Hijri' })
                    }
                    className="rounded-xl border border-white/10 bg-[#07080A] px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                  >
                    <option value="Gregorian">{t.gregorian}</option>
                    <option value="Hijri">{t.hijri}</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.telephone}</label>
                <input
                  type="tel"
                  required
                  value={form.telephone}
                  onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">{t.address}</label>
              <input
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.city}</label>
                <input
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.country}</label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                >
                  {GCC_COUNTRIES[lang].map((c, idx) => (
                    <option key={GCC_COUNTRIES.en[idx]} value={GCC_COUNTRIES.en[idx]}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.postalCode}</label>
                <input
                  required
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">{t.iban}</label>
              <input
                required
                value={form.iban}
                onChange={(e) => setForm({ ...form, iban: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                {t.save}
              </button>
            </div>
          </form>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Session & Account Security
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Sign out of this device or permanently clear your local H3 profile data.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <PWAInstallButton variant="settings" />
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.logout}</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(true)}
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-300 transition-colors hover:bg-red-600 hover:text-white"
              >
                {t.deleteAccount}
              </button>
            </div>
          </section>

          {confirmDeleteOpen && (
            <div
              className="fixed inset-0 z-[160] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
              role="dialog"
              aria-modal="true"
            >
              <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#101319] p-6 shadow-2xl">
                <div className="flex items-center gap-3 text-red-400">
                  <AlertTriangle className="h-5 w-5" />
                  <h3 className="font-display text-base font-semibold text-white">
                    Delete Local Account Data?
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  This action removes your saved H3 profile, custom cards, and ledger history from this browser.
                </p>
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteOpen(false)}
                    className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/6 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmDelete}
                    className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500"
                  >
                    Delete Permanently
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
