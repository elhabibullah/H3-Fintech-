import React, { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useH3 } from '../context/H3Context';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'compact' | 'inline' | 'settings';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const { isInstalled, isIOS, install } = usePWAInstall();
  const { lang, showToast } = useH3();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [installing, setInstalling] = useState(false);

  if (isInstalled) {
    return null;
  }

  const label =
    variant === 'compact'
      ? lang === 'ar'
        ? 'تثبيت'
        : 'Install'
      : lang === 'ar'
      ? 'تثبيت التطبيق'
      : 'Install App';

  const handleClick = async () => {
    setInstalling(true);
    const result = await install();
    setInstalling(false);

    if (result === 'accepted') {
      showToast(
        lang === 'ar' ? 'تم تثبيت تطبيق H3 Fintech بنجاح' : 'H3 Fintech installed successfully',
        'success'
      );
      return;
    }

    if (result === 'dismissed') {
      return;
    }

    if (isIOS) {
      setShowIOSGuide(true);
      return;
    }

    showToast(
      lang === 'ar'
        ? 'افتح قائمة المتصفح (⋮) واختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".'
        : 'Open your browser menu (⋮) and choose "Install app" or "Add to Home screen".',
      'info'
    );
  };

  const buttonClasses =
    variant === 'hero'
      ? 'inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/15 whitespace-nowrap shrink-0'
      : variant === 'settings'
      ? 'inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0'
      : variant === 'inline'
      ? 'inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300 whitespace-nowrap shrink-0'
      : 'inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/15 whitespace-nowrap shrink-0';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={installing}
        aria-label={lang === 'ar' ? 'تثبيت تطبيق H3 Fintech' : 'Install H3 Fintech app'}
        className={`${buttonClasses} disabled:opacity-60 ${className}`}
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span>{installing ? (lang === 'ar' ? 'جارٍ التثبيت...' : 'Installing...') : label}</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-[220] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="w-full max-w-sm rounded-2xl border border-white/12 bg-[#0E1117] p-6 text-[#F4F5F7] shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-white">
                {lang === 'ar' ? 'تثبيت H3 على iPhone' : 'Install H3 on iPhone / iPad'}
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-emerald-400">
                  <Share className="h-4 w-4" />
                </span>
                <span>
                  {lang === 'ar'
                    ? 'اضغط على زر المشاركة في شريط Safari.'
                    : 'Tap the Share button in the Safari toolbar.'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/8 text-emerald-400">
                  <PlusSquare className="h-4 w-4" />
                </span>
                <span>
                  {lang === 'ar'
                    ? 'اختر «إضافة إلى الشاشة الرئيسية».'
                    : 'Scroll down and tap "Add to Home Screen".'}
                </span>
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-6 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              {lang === 'ar' ? 'حسناً' : 'Done'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
