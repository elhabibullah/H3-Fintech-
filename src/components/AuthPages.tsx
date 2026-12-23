import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Fingerprint,
  ArrowLeft,
  Camera,
  User,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { useH3 } from '../context/H3Context';
import { H3Mark, SmartImage } from './H3Logo';
import { ASSETS, GCC_COUNTRIES } from '../data/h3Data';

export const AuthPage: React.FC = () => {
  const { lang, setLang, loginDemo } = useH3();
  const navigate = useNavigate();
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [phone, setPhone] = useState('+966 50 482 1972');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'PHONE') {
      setStep('OTP');
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      loginDemo(phone);
      setLoading(false);
      navigate('/dashboard');
    }, 650);
  };

  const handleBiometricUnlock = () => {
    setLoading(true);
    window.setTimeout(() => {
      loginDemo();
      setLoading(false);
      navigate('/dashboard');
    }, 450);
  };

  return (
    <div
      className="min-h-screen bg-[#07080A] text-[#F4F5F7] grid grid-cols-1 lg:grid-cols-12"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="relative hidden lg:flex lg:col-span-6 flex-col justify-between overflow-hidden border-r border-white/[0.08] bg-[#0B0E13] p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(16, 185, 129, 0.14) 0%, rgba(148, 163, 184, 0.06) 45%, rgba(7, 8, 10, 0) 78%)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/intro')}
            aria-label="Return to H3 Intro"
            className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-white transition-opacity hover:opacity-85"
          >
            <H3Mark className="h-7 w-7" />
            <span>
              H<span className="text-emerald-400">3</span> Fintech
            </span>
          </button>
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="text-xs font-medium text-slate-300 hover:text-white"
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center py-8">
          <SmartImage
            src={ASSETS.bankCardsPng}
            alt="Official H3 Silver and Emerald VISA PREMIUM Cards"
            fallbackLabel="H3 VISA PREMIUM Metal Cards"
            className="max-h-[320px] w-full max-w-[390px] object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.85)]"
          />
        </div>

        <div className="relative z-10 max-w-md space-y-3">
          <p className="text-xs font-medium text-emerald-400">
            AAOIFI Sharia Certified · Passkey Protected
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white">
            Private GCC liquidity, accessible in under two seconds.
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Authenticate with biometric passkey or SMS one-time verification to manage your metal cards, spot currencies, and Zakat records.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-12 lg:col-span-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className={`h-4 w-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            <span>{lang === 'ar' ? 'العودة للموقع' : 'Back to Showcase'}</span>
          </button>
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="text-xs font-medium text-slate-400 hover:text-white lg:hidden"
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10 space-y-8">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-white">
              {step === 'PHONE'
                ? lang === 'ar'
                  ? 'تسجيل الدخول إلى H3'
                  : 'Sign in to H3'
                : lang === 'ar'
                ? 'أدخل رمز التحقق'
                : 'Enter 6-digit SMS code'}
            </h1>
            <p className="text-sm text-slate-400">
              {step === 'PHONE'
                ? 'Use your registered GCC mobile number or instant biometric entry.'
                : `Enter any 6-digit code sent to ${phone} to complete verification.`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBiometricUnlock}
            disabled={loading}
            className="flex w-full items-center justify-between rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] px-5 py-4 text-left transition-colors hover:bg-emerald-500/[0.14]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Fingerprint className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Instant Biometric Sign In</p>
                <p className="text-xs text-slate-300">Enter Abdelwahid’s H3 Private Wallet</p>
              </div>
            </div>
            <ArrowRight className={`h-4 w-4 text-emerald-400 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            <div className="h-px flex-1 bg-white/10" />
            <span>or verify by SMS</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 'PHONE' ? (
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">
                  Mobile Number (GCC)
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 50 000 0000"
                  className="w-full rounded-xl border border-white/10 bg-[#0E1117] px-4 py-3 font-mono text-sm text-white outline-none transition-colors focus:border-emerald-500"
                />
              </div>
            ) : (
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">
                  6-Digit Verification Code
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="482910"
                  className="w-full rounded-xl border border-white/10 bg-[#0E1117] px-4 py-3 font-mono text-lg tracking-[0.35em] text-white outline-none transition-colors focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => setStep('PHONE')}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Change mobile number
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-white py-3.5 text-sm font-semibold text-[#07080A] transition-colors hover:bg-slate-200 disabled:opacity-50"
            >
              {loading
                ? 'Verifying...'
                : step === 'PHONE'
                ? 'Send Verification Code'
                : 'Verify & Enter Wallet'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400">
            New to H3 Fintech?{' '}
            <button
              type="button"
              onClick={() => navigate('/setup')}
              className="font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Open a Private Account
            </button>
          </p>
        </div>

        <div className="flex flex-col items-center gap-1.5 text-center text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-500/80" />
            <span>256-bit Encrypted Session · Zero Interest Guarantee</span>
          </div>
          <p className="text-[11px] text-slate-500">
            H3 Financial Technologies is a trademark of Banu Hashim Enterprise.
          </p>
        </div>
      </div>
    </div>
  );
};

export const ProfileSetupPage: React.FC = () => {
  const { registerUser, lang, t } = useH3();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    dob: '1990-05-14',
    calendarType: 'Gregorian' as 'Gregorian' | 'Hijri',
    telephone: '+966 ',
    address: '',
    city: 'Riyadh',
    province: 'Riyadh Province',
    country: 'Saudi Arabia',
    postalCode: '11564',
    iban: 'SA',
    profileImage: '',
  });

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((prev) => ({ ...prev, profileImage: ev.target?.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser(form);
    navigate('/dashboard');
  };

  return (
    <div
      className="min-h-screen bg-[#07080A] px-6 py-10 text-[#F4F5F7]"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/auth')}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white"
          >
            <ArrowLeft className={`h-4 w-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            <span>Back to Sign In</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/intro')}
            aria-label="Return to H3 Intro"
            className="flex items-center gap-2 transition-opacity hover:opacity-85"
          >
            <H3Mark className="h-6 w-6" />
            <span className="font-display text-sm font-semibold">
              H<span className="text-emerald-400">3</span> Onboarding
            </span>
          </button>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-10">
          <div className="mb-8 space-y-1.5">
            <h1 className="font-display text-2xl font-semibold text-white">
              Open Your Sharia-Compliant Account
            </h1>
            <p className="text-sm text-slate-400">
              Complete your GCC identity details to activate your instant IBAN and initial digital card.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-5 border-b border-white/[0.08] pb-6">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#07080A]">
                  {form.profileImage ? (
                    <img
                      src={form.profileImage}
                      alt="Member portrait preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 text-slate-500" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  aria-label="Upload portrait"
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
                <p className="text-sm font-medium text-white">{t.uploadPortrait}</p>
                <p className="text-xs text-slate-400">Optional portrait shown in your private wallet header.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.firstName}</label>
                <input
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  placeholder="Omar"
                  className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">{t.lastName}</label>
                <input
                  required
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  placeholder="Al-Harbi"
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
                placeholder="King Fahd Road, District 4"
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
                placeholder="SA57 8020 8145 7942 2212 1011"
                className="w-full rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => navigate('/auth')}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 hover:bg-white/6 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                Activate H3 Wallet
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
