import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useH3 } from '../context/H3Context';
import { H3Mark } from './H3Logo';
import { PWAInstallButton } from './PWAInstallButton';
import { Language } from '../types/h3';

export const LanguagePage: React.FC = () => {
  const navigate = useNavigate();
  const { setLang } = useH3();

  const handleSelectLanguage = (selected: Language) => {
    setLang(selected);
    navigate('/home');
  };

  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen flex-col justify-between overflow-y-auto bg-[#050608] px-6 py-8 text-[#F4F5F7]">
      <header className="mx-auto flex w-full max-w-[1100px] items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/intro')}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Intro</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-slate-500 sm:inline">H3 Private Banking</span>
          <PWAInstallButton variant="compact" />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[780px] flex-1 flex-col items-center justify-center py-12">
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            onClick={() => navigate('/intro')}
            aria-label="Return to H3 Intro"
            className="rounded-full transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <H3Mark className="h-20 w-20 sm:h-24 sm:w-24" />
          </button>

          <h1
            className="mt-8 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Choose your language
          </h1>
          <p
            className="mt-2 text-xl text-slate-300 sm:text-2xl"
            style={{ fontFamily: "var(--font-arabic), 'Amiri', serif" }}
            dir="rtl"
          >
            اختر لغتك المفضلة
          </p>
        </div>

        <div className="mt-12 grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleSelectLanguage('en')}
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0F14] p-7 text-left transition-all duration-200 hover:border-emerald-500/50 hover:bg-[#10141C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-slate-400">EN</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  English
                </h2>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all duration-200 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/15 group-hover:text-emerald-300">
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>

            <div className="mt-8 border-t border-white/[0.07] pt-4 text-xs text-slate-400">
              Halal Digital Wallet · GCC & International
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectLanguage('ar')}
            dir="rtl"
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0F14] p-7 text-right transition-all duration-200 hover:border-emerald-500/50 hover:bg-[#10141C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-slate-400">AR</p>
                <h2
                  className="mt-1 text-3xl font-bold text-white"
                  style={{ fontFamily: "var(--font-arabic), 'Amiri', serif" }}
                >
                  العربية
                </h2>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all duration-200 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/15 group-hover:text-emerald-300">
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </span>
            </div>

            <div className="mt-8 border-t border-white/[0.07] pt-4 text-xs text-slate-400">
              محفظة رقمية إسلامية · الخليج والعالم
            </div>
          </button>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[1100px] border-t border-white/[0.06] pt-6 text-center text-xs text-slate-500">
        H3 Financial Technologies is a trademark of Banu Hashim Enterprise.
      </footer>
    </div>
  );
};
