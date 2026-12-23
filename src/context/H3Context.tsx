import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CardBrand,
  CardCategory,
  CardTheme,
  CurrencyCode,
  H3Card,
  H3Transaction,
  H3User,
  Language,
} from '../types/h3';
import {
  CURRENCY_RATES_FROM_SAR,
  DEMO_USER,
  INITIAL_TRANSACTIONS,
  TRANSLATIONS,
} from '../data/h3Data';

interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'danger';
}

interface H3ContextValue {
  user: H3User | null;
  transactions: H3Transaction[];
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof TRANSLATIONS.en;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'danger') => void;
  loginDemo: (phone?: string) => void;
  registerUser: (newUser: Omit<H3User, 'uid' | 'balance' | 'sukukHoldings' | 'zakatContributedYTD' | 'cards'>) => void;
  updateProfile: (updated: H3User) => void;
  logout: () => void;
  deleteAccount: () => void;
  addCard: (brand: CardBrand, category: CardCategory, theme: CardTheme, label?: string) => H3Card | null;
  toggleFreezeCard: (cardId: string) => void;
  deleteCard: (cardId: string) => void;
  executeTransfer: (recipient: string, ibanOrAccount: string, amountSar: number, note?: string) => boolean;
  executeDeposit: (source: string, amountSar: number) => void;
  executeZakat: (amountSar: number, charity: string) => boolean;
  executeFxConversion: (from: CurrencyCode, to: CurrencyCode, amountFrom: number) => boolean;
}

const H3Context = createContext<H3ContextValue | null>(null);

const USER_STORAGE_KEY = 'h3_fintech_user_v2';
const LEGACY_USER_KEY = 'h3_user_data';
const SIGNED_OUT_KEY = 'h3_fintech_signed_out_v2';
const TXN_STORAGE_KEY = 'h3_fintech_txns_v2';
const LANG_STORAGE_KEY = 'h3_fintech_lang_v2';

const safeStorage = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Storage blocked in restricted iframe context — continue with in-memory state
    }
  },
  remove(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Storage blocked in restricted iframe context
    }
  },
};

const getUrlLang = (): Language | null => {
  try {
    const searchParams = new URLSearchParams(window.location.search);
    const fromSearch = searchParams.get('lang')?.toLowerCase();
    if (fromSearch === 'ar' || fromSearch === 'en') return fromSearch;

    const hashQueryIdx = window.location.hash.indexOf('?');
    if (hashQueryIdx !== -1) {
      const hashParams = new URLSearchParams(window.location.hash.slice(hashQueryIdx + 1));
      const fromHash = hashParams.get('lang')?.toLowerCase();
      if (fromHash === 'ar' || fromHash === 'en') return fromHash;
    }
  } catch {
    // Ignore URL parsing errors in restricted environments
  }
  return null;
};

export const H3Provider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<H3User | null>(() => {
    try {
      if (safeStorage.get(SIGNED_OUT_KEY) === '1') return null;
      const saved = safeStorage.get(USER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<H3User>;
        if (parsed && parsed.firstName) {
          return {
            ...DEMO_USER,
            ...parsed,
            cards: Array.isArray(parsed.cards) ? parsed.cards : DEMO_USER.cards,
            balance: typeof parsed.balance === 'number' ? parsed.balance : DEMO_USER.balance,
            sukukHoldings:
              typeof parsed.sukukHoldings === 'number'
                ? parsed.sukukHoldings
                : DEMO_USER.sukukHoldings,
            zakatContributedYTD:
              typeof parsed.zakatContributedYTD === 'number'
                ? parsed.zakatContributedYTD
                : DEMO_USER.zakatContributedYTD,
          };
        }
      }
      const legacy = safeStorage.get(LEGACY_USER_KEY);
      if (legacy) {
        const parsed = JSON.parse(legacy) as Partial<H3User>;
        if (parsed && parsed.firstName) {
          return {
            ...DEMO_USER,
            ...parsed,
            cards: Array.isArray(parsed.cards) && parsed.cards.length > 0 ? parsed.cards : DEMO_USER.cards,
            balance: typeof parsed.balance === 'number' ? parsed.balance : DEMO_USER.balance,
          };
        }
      }
      return DEMO_USER;
    } catch {
      return DEMO_USER;
    }
  });

  const [transactions, setTransactions] = useState<H3Transaction[]>(() => {
    try {
      const saved = safeStorage.get(TXN_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as H3Transaction[]) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [lang, setLangState] = useState<Language>(() => {
    const urlLang = getUrlLang();
    if (urlLang) {
      safeStorage.set(LANG_STORAGE_KEY, urlLang);
      return urlLang;
    }
    const saved = safeStorage.get(LANG_STORAGE_KEY);
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string, tone: 'success' | 'info' | 'danger' = 'success') => {
    const id = Date.now().toString();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3400);
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    safeStorage.set(LANG_STORAGE_KEY, nextLang);
    try {
      document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = nextLang;
    } catch {}
  }, []);

  useEffect(() => {
    try {
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    } catch {}
  }, [lang]);

  useEffect(() => {
    if (user) {
      safeStorage.set(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      safeStorage.remove(USER_STORAGE_KEY);
    }
  }, [user]);

  useEffect(() => {
    safeStorage.set(TXN_STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const loginDemo = useCallback(
    (phone?: string) => {
      safeStorage.remove(SIGNED_OUT_KEY);
      const authenticatedUser: H3User = {
        ...DEMO_USER,
        telephone: phone && phone.trim().length > 4 ? phone.trim() : DEMO_USER.telephone,
      };
      setUser(authenticatedUser);
      setTransactions((prev) => (prev.length > 0 ? prev : INITIAL_TRANSACTIONS));
      showToast(lang === 'ar' ? 'تم تسجيل الدخول إلى محفظة H3 بنجاح' : 'Signed in to H3 Private Wallet', 'success');
    },
    [lang, showToast]
  );

  const registerUser = useCallback(
    (newProfile: Omit<H3User, 'uid' | 'balance' | 'sukukHoldings' | 'zakatContributedYTD' | 'cards'>) => {
      safeStorage.remove(SIGNED_OUT_KEY);
      const created: H3User = {
        ...newProfile,
        uid: `h3_member_${Date.now()}`,
        balance: 15000.0,
        sukukHoldings: 25000.0,
        zakatContributedYTD: 0,
        cards: [
          {
            id: `card_${Date.now()}`,
            number: `4000 ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`,
            expiry: '11/30',
            cvv: Math.floor(100 + Math.random() * 899).toString(),
            type: 'VISA',
            category: 'DEBIT',
            theme: 'silver',
            frozen: false,
            label: 'H3 Platinum Welcome',
          },
        ],
      };
      setUser(created);
      setTransactions([
        {
          id: `txn_${Date.now()}`,
          title: 'H3 Account Opening Funding',
          titleAr: 'إيداع افتتاح حساب H3',
          counterparty: 'SAMA Instant Rail',
          date: 'Today',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          amount: 15000.0,
          currency: 'SAR',
          type: 'in',
          category: 'transfer',
          status: 'Verified',
          reference: `H3-NEW-${Math.floor(100000 + Math.random() * 900000)}`,
          shariaNote: 'Zero-Riba Wadiah Current Account',
        },
        ...INITIAL_TRANSACTIONS.slice(0, 3),
      ]);
      showToast(lang === 'ar' ? 'تم إنشاء حساب H3 الخاص بك' : 'Your H3 Private Account is active', 'success');
    },
    [lang, showToast]
  );

  const updateProfile = useCallback(
    (updated: H3User) => {
      setUser(updated);
      showToast(lang === 'ar' ? 'تم حفظ التغييرات بنجاح' : 'Profile settings saved', 'success');
    },
    [lang, showToast]
  );

  const logout = useCallback(() => {
    safeStorage.set(SIGNED_OUT_KEY, '1');
    setUser(null);
    showToast(lang === 'ar' ? 'تم تسجيل الخروج بأمان' : 'Signed out safely', 'info');
  }, [lang, showToast]);

  const deleteAccount = useCallback(() => {
    safeStorage.set(SIGNED_OUT_KEY, '1');
    safeStorage.remove(USER_STORAGE_KEY);
    safeStorage.remove(LEGACY_USER_KEY);
    safeStorage.remove(TXN_STORAGE_KEY);
    setUser(null);
    setTransactions(INITIAL_TRANSACTIONS);
    showToast(lang === 'ar' ? 'تم حذف بيانات الحساب' : 'Account data removed', 'danger');
  }, [lang, showToast]);

  const addCard = useCallback(
    (brand: CardBrand, category: CardCategory, theme: CardTheme, label?: string): H3Card | null => {
      if (!user) return null;
      const prefix = brand === 'VISA' ? '4000' : '5500';
      const newCard: H3Card = {
        id: `card_${Date.now()}`,
        number: `${prefix} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`,
        expiry: '12/30',
        cvv: Math.floor(100 + Math.random() * 899).toString(),
        type: brand,
        category,
        theme,
        frozen: false,
        label: label || `H3 ${theme.charAt(0).toUpperCase() + theme.slice(1)} ${category === 'DEBIT' ? 'Debit' : 'Murabaha'}`,
      };
      setUser({ ...user, cards: [newCard, ...user.cards] });
      showToast(
        lang === 'ar' ? `تم إصدار بطاقة ${brand} جديدة بنجاح` : `Issued new ${theme} ${brand} card`,
        'success'
      );
      return newCard;
    },
    [user, lang, showToast]
  );

  const toggleFreezeCard = useCallback(
    (cardId: string) => {
      if (!user) return;
      const target = user.cards.find((c) => c.id === cardId);
      const nextFrozen = !target?.frozen;
      setUser({
        ...user,
        cards: user.cards.map((c) => (c.id === cardId ? { ...c, frozen: nextFrozen } : c)),
      });
      showToast(
        nextFrozen
          ? lang === 'ar'
            ? 'تم تجميد البطاقة مؤقتاً'
            : 'Card temporarily frozen'
          : lang === 'ar'
          ? 'تم إعادة تفعيل البطاقة'
          : 'Card reactivated',
        'info'
      );
    },
    [user, lang, showToast]
  );

  const deleteCard = useCallback(
    (cardId: string) => {
      if (!user) return;
      setUser({
        ...user,
        cards: user.cards.filter((c) => c.id !== cardId),
      });
      showToast(lang === 'ar' ? 'تم إلغاء البطاقة نهائياً' : 'Digital card permanently closed', 'info');
    },
    [user, lang, showToast]
  );

  const executeTransfer = useCallback(
    (recipient: string, ibanOrAccount: string, amountSar: number, note?: string): boolean => {
      if (!user || amountSar <= 0 || amountSar > user.balance) {
        showToast(lang === 'ar' ? 'الرصيد غير كافٍ لإتمام التحويل' : 'Insufficient balance for transfer', 'danger');
        return false;
      }
      const nextBalance = Number((user.balance - amountSar).toFixed(2));
      setUser({ ...user, balance: nextBalance });
      const newTxn: H3Transaction = {
        id: `txn_${Date.now()}`,
        title: note?.trim() ? note.trim() : `Transfer to ${recipient}`,
        titleAr: `تحويل إلى ${recipient}`,
        counterparty: `${recipient} · ${ibanOrAccount.slice(-6)}`,
        date: 'Today',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amount: amountSar,
        currency: 'SAR',
        type: 'out',
        category: 'transfer',
        status: 'Completed',
        reference: `H3-TRF-${Math.floor(100000 + Math.random() * 900000)}`,
        shariaNote: 'Zero-Fee Sharia Instant Transfer',
      };
      setTransactions((prev) => [newTxn, ...prev]);
      showToast(
        lang === 'ar'
          ? `تم تحويل ${amountSar.toLocaleString()} ر.س إلى ${recipient}`
          : `Sent ${amountSar.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR to ${recipient}`,
        'success'
      );
      return true;
    },
    [user, lang, showToast]
  );

  const executeDeposit = useCallback(
    (source: string, amountSar: number) => {
      if (!user || amountSar <= 0) return;
      const nextBalance = Number((user.balance + amountSar).toFixed(2));
      setUser({ ...user, balance: nextBalance });
      const newTxn: H3Transaction = {
        id: `txn_${Date.now()}`,
        title: `Deposit from ${source}`,
        titleAr: `إيداع من ${source}`,
        counterparty: source,
        date: 'Today',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amount: amountSar,
        currency: 'SAR',
        type: 'in',
        category: 'transfer',
        status: 'Verified',
        reference: `H3-DEP-${Math.floor(100000 + Math.random() * 900000)}`,
        shariaNote: 'Instant Wadiah Liquidity Credit',
      };
      setTransactions((prev) => [newTxn, ...prev]);
      showToast(
        lang === 'ar'
          ? `تم إضافة ${amountSar.toLocaleString()} ر.س إلى رصيدك`
          : `Added ${amountSar.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR to wallet`,
        'success'
      );
    },
    [user, lang, showToast]
  );

  const executeZakat = useCallback(
    (amountSar: number, charity: string): boolean => {
      if (!user || amountSar <= 0 || amountSar > user.balance) {
        showToast(lang === 'ar' ? 'الرصيد غير كافٍ لمساهمة الزكاة' : 'Insufficient balance for Zakat payment', 'danger');
        return false;
      }
      setUser({
        ...user,
        balance: Number((user.balance - amountSar).toFixed(2)),
        zakatContributedYTD: Number((user.zakatContributedYTD + amountSar).toFixed(2)),
      });
      const newTxn: H3Transaction = {
        id: `txn_${Date.now()}`,
        title: `Zakat Al-Mal — ${charity}`,
        titleAr: `زكاة المال — ${charity}`,
        counterparty: charity,
        date: 'Today',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amount: amountSar,
        currency: 'SAR',
        type: 'out',
        category: 'zakat',
        status: 'Verified',
        reference: `H3-ZKT-${Math.floor(100000 + Math.random() * 900000)}`,
        shariaNote: '100% Direct Zakat Distribution · Zero Platform Fee',
      };
      setTransactions((prev) => [newTxn, ...prev]);
      showToast(
        lang === 'ar'
          ? `تقبل الله زكاتك بقيمة ${amountSar.toLocaleString()} ر.س`
          : `Zakat contribution of ${amountSar.toLocaleString(undefined, { minimumFractionDigits: 2 })} SAR verified`,
        'success'
      );
      return true;
    },
    [user, lang, showToast]
  );

  const executeFxConversion = useCallback(
    (from: CurrencyCode, to: CurrencyCode, amountFrom: number): boolean => {
      if (!user || amountFrom <= 0 || from === to) return false;
      const amountInSar = amountFrom / CURRENCY_RATES_FROM_SAR[from].rate;
      const convertedTo = amountInSar * CURRENCY_RATES_FROM_SAR[to].rate;
      if (amountInSar > user.balance) {
        showToast(lang === 'ar' ? 'الرصيد المتاح غير كافٍ للتحويل' : 'Insufficient SAR liquidity for conversion', 'danger');
        return false;
      }
      const newTxn: H3Transaction = {
        id: `txn_${Date.now()}`,
        title: `Spot FX ${from} → ${to} (${convertedTo.toFixed(2)} ${to})`,
        titleAr: `تحويل فوري ${from} ← ${to}`,
        counterparty: 'H3 Spot Treasury Desk',
        date: 'Today',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amount: Number(amountInSar.toFixed(2)),
        currency: 'SAR',
        type: 'out',
        category: 'fx',
        status: 'Verified',
        reference: `H3-FXS-${Math.floor(100000 + Math.random() * 900000)}`,
        shariaNote: 'Spot Taqabud Exchange · Interbank Mid-Rate',
      };
      setUser({ ...user, balance: Number((user.balance - amountInSar).toFixed(2)) });
      setTransactions((prev) => [newTxn, ...prev]);
      showToast(
        `Converted ${amountFrom.toLocaleString()} ${from} → ${convertedTo.toFixed(2)} ${to}`,
        'success'
      );
      return true;
    },
    [user, lang, showToast]
  );

  return (
    <H3Context.Provider
      value={{
        user,
        transactions,
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        toast,
        showToast,
        loginDemo,
        registerUser,
        updateProfile,
        logout,
        deleteAccount,
        addCard,
        toggleFreezeCard,
        deleteCard,
        executeTransfer,
        executeDeposit,
        executeZakat,
        executeFxConversion,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[200] max-w-sm rounded-xl border border-white/10 bg-[#12151C]/95 px-4 py-3 text-sm text-[#F4F5F7] shadow-2xl backdrop-blur-xl transition-all"
        >
          <div className="flex items-center gap-3">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                toast.tone === 'danger'
                  ? 'bg-red-400'
                  : toast.tone === 'info'
                  ? 'bg-slate-300'
                  : 'bg-emerald-400'
              }`}
              aria-hidden="true"
            />
            <p className="font-medium leading-snug">{toast.text}</p>
          </div>
        </div>
      )}
    </H3Context.Provider>
  );
};

export const useH3 = () => {
  const ctx = useContext(H3Context);
  if (!ctx) throw new Error('useH3 must be used within H3Provider');
  return ctx;
};
