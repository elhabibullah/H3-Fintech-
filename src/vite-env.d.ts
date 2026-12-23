/// <reference types="vite/client" />

interface H3BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    __h3DeferredInstallPrompt?: H3BeforeInstallPromptEvent | null;
    __h3AppInstalled?: boolean;
  }
}

export {};
