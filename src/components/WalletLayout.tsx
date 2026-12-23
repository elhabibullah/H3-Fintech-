import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation, Navigate } from 'react-router-dom';
import {
  LayoutGrid,
  CreditCard,
  ReceiptText,
  TrendingUp,
  HeartHandshake,
  Settings,
  LogOut,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';
import { useH3 } from '../context/H3Context';
import { H3Mark, SmartImage } from './H3Logo';
import { ActionModal, WalletActionMode } from './ActionModal';
import { PWAInstallButton } from './PWAInstallButton';
import { ASSETS } from '../data/h3Data';

interface WalletLayoutProps {
  title: string;
  children: (openAction: (mode: WalletActionMode) => void) => React.ReactNode;
}

export const WalletLayout: React.FC<WalletLayoutProps> = ({ title, children }) => {
  const { user, lang, setLang, t, logout } = useH3();
  const navigate = useNavigate();
  const location = useLocation();
  const [actionMode, setActionMode] = useState<WalletActionMode>(null);

  if (!user) return <Navigate to="/auth" replace />;

  const navItems = [
    { to: '/dashboard', label: t.overview, icon: LayoutGrid },
    { to: '/cards', label: t.cards, icon: CreditCard },
    { to: '/history', label: t.history, icon: ReceiptText },
    { to: '/market', label: t.market, icon: TrendingUp },
    { to: '/zakat', label: t.zakat, icon: HeartHandshake },
    { to: '/settings', label: t.settings, icon: Settings },
  ];

  const handleSignOut = () => {
    logout();
    navigate('/home');
  };

  return (
    <div
      className="min-h-screen bg-[#07080A] text-[#F4F5F7] flex"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <aside className="hidden lg:flex lg:w-[248px] lg:shrink-0 lg:flex-col lg:justify-between border-r border-white/[0.08] bg-[#0A0C10] px-4 py-6 sticky top-0 h-screen">
        <div className="space-y-8">
          <button
            type="button"
            onClick={() => navigate('/intro')}
            aria-label="Return to H3 Intro"
            className="flex items-center gap-2.5 px-3 font-display text-lg font-semibold tracking-tight text-white transition-opacity hover:opacity-85"
          >
            <H3Mark className="h-7 w-7" />
            <span>
              H<span className="text-emerald-400">3</span> Fintech
            </span>
          </button>

          <nav className="space-y-1" aria-label="Wallet navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-white/[0.08] text-white'
                        : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/[0.08] pt-4">
          <div className="flex items-center gap-3 px-2">
            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#12151C]">
              <SmartImage
                src={user.profileImage || ASSETS.memberPortrait}
                alt={`${user.firstName} ${user.lastName}`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                {user.firstName}
              </p>
              <p className="truncate font-mono text-[11px] text-slate-400">
                {user.city}, {user.country}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 px-2 pt-1 text-xs">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="text-slate-400 transition-colors hover:text-white"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white"
            >
              <span>{t.backToSite}</span>
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-white/[0.05] hover:text-red-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#07080A]/90 px-5 backdrop-blur-xl lg:px-10">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/intro')}
              className="lg:hidden shrink-0"
              aria-label="Return to H3 Intro"
            >
              <H3Mark className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-slate-500">H3 Wallet</span>
              <span className="hidden sm:inline text-slate-600">/</span>
              <h1 className="truncate font-display font-semibold text-white">{title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton variant="compact" />
            <button
              type="button"
              onClick={() => setActionMode('send')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span>{t.sendMoney}</span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-7 lg:px-10 lg:py-9">
          {children((mode) => setActionMode(mode))}
        </main>

        <footer className="mx-auto w-full max-w-[1200px] border-t border-white/[0.06] px-5 py-5 text-xs text-slate-500 lg:px-10">
          <p>
            {lang === 'ar'
              ? 'H3 Financial Technologies علامة تجارية مسجلة لمؤسسة بنو هاشم (Banu Hashim Enterprise).'
              : 'H3 Financial Technologies is a trademark of Banu Hashim Enterprise.'}
          </p>
        </footer>
      </div>

      <nav
        aria-label="Mobile wallet navigation"
        className="fixed right-0 bottom-0 left-0 z-50 grid grid-cols-5 border-t border-white/[0.08] bg-[#0A0C10]/95 px-2 py-2 backdrop-blur-xl lg:hidden"
      >
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                active ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate max-w-full">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <ActionModal mode={actionMode} onClose={() => setActionMode(null)} />
    </div>
  );
};
