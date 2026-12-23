import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { H3Provider } from './context/H3Context';
import { IntroPage } from './components/IntroPage';
import { LanguagePage } from './components/LanguagePage';
import { LandingPage } from './components/LandingPage';
import { AuthPage, ProfileSetupPage } from './components/AuthPages';
import { DashboardView } from './components/DashboardView';
import { CardsView } from './components/CardsView';
import { HistoryView } from './components/HistoryView';
import { MarketView } from './components/MarketView';
import { ZakatView } from './components/ZakatView';
import { SettingsView } from './components/SettingsView';

const hasExplicitUrlLang = (): boolean => {
  try {
    const searchLang = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (searchLang === 'en' || searchLang === 'ar') return true;
    const hashQueryIdx = window.location.hash.indexOf('?');
    if (hashQueryIdx !== -1) {
      const hashLang = new URLSearchParams(window.location.hash.slice(hashQueryIdx + 1))
        .get('lang')
        ?.toLowerCase();
      if (hashLang === 'en' || hashLang === 'ar') return true;
    }
  } catch {
    // Ignore URL parsing issues
  }
  return false;
};

interface LandingWithOverlayProps {
  overlay?: 'intro' | 'language';
}

const LandingWithOverlay: React.FC<LandingWithOverlayProps> = ({ overlay }) => {
  if (!overlay) return <LandingPage />;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden">
      <LandingPage />
      {overlay === 'intro' && <IntroPage />}
      {overlay === 'language' && <LanguagePage />}
    </div>
  );
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  declare props: { children: React.ReactNode };
  state: { hasError: boolean; message: string } = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#07080A] text-[#F4F5F7] flex items-center justify-center p-6">
          <div className="max-w-md rounded-2xl border border-white/10 bg-[#0E1117] p-6 space-y-4">
            <h1 className="font-display text-lg font-semibold text-white">H3 Fintech — Reload Required</h1>
            <p className="text-sm text-slate-300">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const App: React.FC = () => {
  const skipOverlayOnRoot = hasExplicitUrlLang();

  return (
    <AppErrorBoundary>
      <H3Provider>
        <HashRouter>
          <Routes>
            <Route
              path="/"
              element={<LandingWithOverlay overlay={skipOverlayOnRoot ? undefined : 'intro'} />}
            />
            <Route path="/intro" element={<LandingWithOverlay overlay="intro" />} />
            <Route path="/language" element={<LandingWithOverlay overlay="language" />} />
            <Route path="/home" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/setup" element={<ProfileSetupPage />} />
            <Route path="/dashboard" element={<DashboardView />} />
            <Route path="/cards" element={<CardsView />} />
            <Route path="/history" element={<HistoryView />} />
            <Route path="/market" element={<MarketView />} />
            <Route path="/zakat" element={<ZakatView />} />
            <Route path="/settings" element={<SettingsView />} />
            <Route
              path="*"
              element={<LandingWithOverlay overlay={skipOverlayOnRoot ? undefined : 'intro'} />}
            />
          </Routes>
        </HashRouter>
      </H3Provider>
    </AppErrorBoundary>
  );
};

export default App;
