import { useCallback, useEffect, useState } from 'react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type InstallResult = 'accepted' | 'dismissed' | 'unavailable';

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(() => {
    if (typeof window === 'undefined') return null;
    return (window.__h3DeferredInstallPrompt as BeforeInstallPromptEvent | null) ?? null;
  });

  const [isInstalled, setIsInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const standalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    return standalone || window.__h3AppInstalled === true;
  });

  const [isIOS, setIsIOS] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
  });

  useEffect(() => {
    const syncStandalone = () => {
      const standalone =
        window.matchMedia?.('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      if (standalone || window.__h3AppInstalled === true) {
        setIsInstalled(true);
      }
    };

    const syncPrompt = () => {
      const captured = window.__h3DeferredInstallPrompt as BeforeInstallPromptEvent | null;
      if (captured) {
        setDeferredPrompt(captured);
      }
    };

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__h3DeferredInstallPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handleAppInstalled = () => {
      window.__h3DeferredInstallPrompt = null;
      window.__h3AppInstalled = true;
      setDeferredPrompt(null);
      setIsInstalled(true);
    };

    syncStandalone();
    syncPrompt();
    setIsIOS(/iphone|ipad|ipod/i.test(window.navigator.userAgent));

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('h3-pwa-install-ready', syncPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('h3-pwa-installed', handleAppInstalled);

    const mediaQuery = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayChange = () => syncStandalone();
    mediaQuery?.addEventListener?.('change', handleDisplayChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('h3-pwa-install-ready', syncPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('h3-pwa-installed', handleAppInstalled);
      mediaQuery?.removeEventListener?.('change', handleDisplayChange);
    };
  }, []);

  const install = useCallback(async (): Promise<InstallResult> => {
    const promptEvent =
      deferredPrompt ||
      (typeof window !== 'undefined'
        ? (window.__h3DeferredInstallPrompt as BeforeInstallPromptEvent | null)
        : null);

    if (!promptEvent) {
      return 'unavailable';
    }

    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      window.__h3DeferredInstallPrompt = null;
      setDeferredPrompt(null);
      if (outcome === 'accepted') {
        window.__h3AppInstalled = true;
        setIsInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      return 'unavailable';
    }
  }, [deferredPrompt]);

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}
