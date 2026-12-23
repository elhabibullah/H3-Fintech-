import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpDown,
  Fingerprint,
  RotateCw,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { AreaTrendChart } from './AreaTrendChart';
import { useH3 } from '../context/H3Context';
import { H3Mark, SmartImage } from './H3Logo';
import { MetalCard3D, CARD_THEME_META } from './MetalCard3D';
import { PWAInstallButton } from './PWAInstallButton';
import {
  ASSETS,
  CURRENCY_RATES_FROM_SAR,
  PORTFOLIO_CHART_DATA,
} from '../data/h3Data';
import { CardBrand, CardCategory, CardTheme, CurrencyCode } from '../types/h3';

const CARD_THEMES: CardTheme[] = ['gold', 'black', 'silver', 'green', 'white'];
const CURRENCIES: CurrencyCode[] = ['SAR', 'USD', 'AED', 'EUR', 'GBP', 'QAR'];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, lang, setLang, t, loginDemo } = useH3();

  const [previewTheme, setPreviewTheme] = useState<CardTheme>('gold');
  const [previewBrand, setPreviewBrand] = useState<CardBrand>('VISA');
  const [previewCategory, setPreviewCategory] = useState<CardCategory>('DEBIT');

  const [fxFrom, setFxFrom] = useState<CurrencyCode>('SAR');
  const [fxTo, setFxTo] = useState<CurrencyCode>('USD');
  const [fxAmount, setFxAmount] = useState<string>('10000');

  const [contactEmail, setContactEmail] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const numericFx = parseFloat(fxAmount) || 0;
  const convertedValue =
    (numericFx / CURRENCY_RATES_FROM_SAR[fxFrom].rate) *
    CURRENCY_RATES_FROM_SAR[fxTo].rate;

  const handleOpenWallet = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      loginDemo();
      navigate('/dashboard');
    }
  };

  const handleIssueCardFromShowcase = () => {
    if (!user) {
      loginDemo();
    }
    navigate('/cards');
  };

  const handleSwapCurrencies = () => {
    setFxFrom(fxTo);
    setFxTo(fxFrom);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.includes('@')) return;
    setContactSubmitted(true);
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const previewCard = {
    id: 'showcase-preview',
    number: previewBrand === 'VISA' ? '4000 8492 1039 9010' : '5500 7218 4401 3829',
    expiry: '09/30',
    cvv: '842',
    type: previewBrand,
    category: previewCategory,
    theme: previewTheme,
    label: CARD_THEME_META[previewTheme].name,
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F5F7]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#07080A]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10">
          <button
            type="button"
            onClick={() => navigate('/intro')}
            aria-label="Return to H3 Intro"
            className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            <H3Mark className="h-7 w-7" />
            <span>
              H<span className="text-emerald-400">3</span> Fintech
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button
              type="button"
              onClick={() => scrollToSection('cards-studio')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {t.navCards}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('wealth-architecture')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {t.navCapabilities}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('markets-preview')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {t.navMarkets}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gcc-trust')}
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {t.navZakat}
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleOpenWallet}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
            >
              {t.openWallet}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-[1360px] px-6 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 py-2">
              <div className="space-y-6">
                <p className="text-xs font-medium tracking-wide text-slate-400">
                  {t.shariaSubtitle}
                </p>

                <h1
                  className="font-display font-semibold tracking-tight text-white"
                  style={{
                    fontSize: 'clamp(2.35rem, 4.1vw, 3.75rem)',
                    lineHeight: 1.08,
                    textWrap: 'balance',
                  }}
                >
                  {lang === 'ar'
                    ? 'مصرفية إسلامية بلا حدود، مصممة لثروات الخليج الحديثة.'
                    : 'Borderless Halal banking, engineered for modern GCC wealth.'}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-slate-300">
                  {lang === 'ar'
                    ? 'محفظة رقمية متوافقة مع الشريعة تجمع بين البطاقات المعدنية الفاخرة، والتحويل الفوري بست عملات خليجية، وتتبع عوائد الصكوك وحساب الزكاة الآلي.'
                    : 'Manage SAR liquidity, issue brushed-metal Visa and Mastercard cards, settle spot GCC currencies without Riba, and calculate Zakat directly from one audited ledger.'}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={handleOpenWallet}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 whitespace-nowrap shrink-0"
                  >
                    <span>{lang === 'ar' ? 'ادخل إلى محفظة H3 التفاعلية' : 'Launch H3 Wallet'}</span>
                    <ArrowRight className={`h-4 w-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </button>

                  <PWAInstallButton variant="hero" />

                  <button
                    type="button"
                    onClick={() => navigate('/auth')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline whitespace-nowrap shrink-0"
                  >
                    <Fingerprint className="h-4 w-4 text-emerald-400" />
                    <span>{lang === 'ar' ? 'الدخول بالبصمة أو رمز التحقق' : 'Biometric & OTP Sign In'}</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <span>Riyadh</span>
                  <span aria-hidden="true">·</span>
                  <span>Dubai</span>
                  <span aria-hidden="true">·</span>
                  <span>Doha</span>
                  <span aria-hidden="true">·</span>
                  <span>Manama</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-slate-400" />
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`transition-colors ${
                      lang === 'en' ? 'font-semibold text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => setLang('ar')}
                    className={`transition-colors ${
                      lang === 'ar' ? 'font-semibold text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    العربية
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E13] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(16, 185, 129, 0.16) 0%, rgba(148, 163, 184, 0.08) 42%, rgba(7, 8, 10, 0) 76%)',
                  }}
                />
                <div className="relative z-10 flex flex-1 items-center justify-center py-4">
                  <SmartImage
                    src={ASSETS.bankCardsPng}
                    alt="Official H3 Brushed Silver and Radial Emerald VISA PREMIUM Metal Bank Cards with Shahada calligraphy"
                    fallbackLabel="H3 VISA PREMIUM Metal Cards"
                    className="max-h-[340px] w-full max-w-[420px] object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.85)]"
                  />
                </div>
                <div className="relative z-10 mt-4 flex items-end justify-between gap-4 border-t border-white/[0.08] pt-4">
                  <div>
                    <p className="text-xs text-slate-400">H3 Private Edition</p>
                    <p className="font-display text-base font-medium text-white">
                      {lang === 'ar'
                        ? 'بطاقات H3 المعدنية — فضي وأخضر زمردي'
                        : 'Brushed Silver & Sharia Emerald · VISA PREMIUM'}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-emerald-300 tabular-nums whitespace-nowrap">
                    18g Stainless Steel
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 border-y border-white/[0.08] lg:grid-cols-4">
            {[
              {
                metric: '0.00%',
                label: 'Interest & Riba Exposure',
                detail: 'Independently audited against AAOIFI Sharia standards',
              },
              {
                metric: '6 GCC',
                label: 'Instant Spot Currencies',
                detail: 'SAR, AED, QAR, KWD, BHD, and OMR at interbank mid-rate',
              },
              {
                metric: '2.50%',
                label: 'Automated Annual Zakat',
                detail: 'Live Nisab threshold tracking with direct Ehsan settlement',
              },
              {
                metric: '5 Finishes',
                label: '3D Digital & Metal Cards',
                detail: 'Instant Visa & Mastercard issuance with instant freeze',
              },
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`py-7 ${
                  idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6 lg:pr-8'
                } ${idx > 0 ? 'lg:border-l lg:border-white/[0.08] lg:px-8' : 'lg:pr-8'} ${
                  idx >= 2 ? 'border-t border-white/[0.08] lg:border-t-0' : ''
                }`}
              >
                <p className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums lg:text-3xl">
                  {item.metric}
                </p>
                <p className="mt-1.5 text-sm font-medium text-slate-200">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="cards-studio"
          className="border-t border-white/[0.08] bg-[#0B0D12] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="space-y-8 lg:col-span-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-emerald-400">01. Signature Metal & Digital Cards</p>
                  <h2
                    className="font-display text-3xl font-semibold tracking-tight text-white lg:text-4xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Five tactile finishes, crafted with classical calligraphy.
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Customize your card finish, select Visa or Mastercard, and flip the card to inspect
                    its reverse magnetic stripe and CVV before issuing it instantaneously inside your H3 wallet.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-400">
                    Finish — <span className="text-white">{CARD_THEME_META[previewTheme].name}</span>
                  </p>
                  <div className="flex items-center gap-3">
                    {CARD_THEMES.map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        onClick={() => setPreviewTheme(theme)}
                        aria-label={`Select ${CARD_THEME_META[theme].name} finish`}
                        className={`h-10 w-10 rounded-full border transition-transform ${
                          CARD_THEME_META[theme].swatch
                        } ${
                          previewTheme === theme
                            ? 'scale-110 ring-2 ring-emerald-400 ring-offset-2 ring-offset-[#0B0D12]'
                            : 'border-white/20 opacity-75 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex rounded-xl border border-white/10 bg-[#07080A] p-1">
                    {(['VISA', 'MASTERCARD'] as CardBrand[]).map((brand) => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => setPreviewBrand(brand)}
                        className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          previewBrand === brand
                            ? 'bg-white/12 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>

                  <div className="flex rounded-xl border border-white/10 bg-[#07080A] p-1">
                    {(['DEBIT', 'CREDIT'] as CardCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPreviewCategory(cat)}
                        className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          previewCategory === cat
                            ? 'bg-white/12 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {cat === 'DEBIT' ? 'Debit' : 'Murabaha'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleIssueCardFromShowcase}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
                  >
                    <span>Issue This Card in Wallet</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-white/[0.08] bg-[#07080A] p-6 sm:p-10 lg:p-14">
                  <div className="mx-auto max-w-[480px]">
                    <MetalCard3D
                      card={previewCard}
                      holderName="ABDELWAHID HABIBULLAH"
                    />
                    <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <RotateCw className="h-3.5 w-3.5 text-emerald-400" />
                        Click card surface to inspect reverse CVV & number
                      </span>
                      <span className="font-mono tabular-nums">Apple Pay · Mada Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="wealth-architecture" className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-emerald-400">02. Sharia Wealth & Spot Treasury</p>
            <h2
              className="font-display text-3xl font-semibold tracking-tight text-white lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Real-time GCC FX settlement and Sukuk portfolio clarity.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Every exchange follows immediate hand-to-hand Taqabud spot rules with transparent interbank pricing and zero hidden rollover interest.
            </p>
          </div>

          <div id="markets-preview" className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      Interactive GCC Spot Converter
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Immediate Taqabud Spot Rate · Zero Overnight Financing
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!user) loginDemo();
                      navigate('/market');
                    }}
                    className="text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300 whitespace-nowrap"
                  >
                    Open Full FX Desk →
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                  <div className="space-y-1.5">
                    <label className="block text-xs text-slate-400">You Convert</label>
                    <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#07080A]">
                      <input
                        type="number"
                        min="0"
                        value={fxAmount}
                        onChange={(e) => setFxAmount(e.target.value)}
                        className="w-full bg-transparent px-3.5 py-3 font-mono text-base font-medium text-white tabular-nums outline-none"
                      />
                      <select
                        value={fxFrom}
                        onChange={(e) => setFxFrom(e.target.value as CurrencyCode)}
                        aria-label="From currency"
                        className="border-l border-white/10 bg-[#0E1117] px-3 font-mono text-xs font-semibold text-white outline-none"
                      >
                        {CURRENCIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSwapCurrencies}
                    aria-label="Swap currencies"
                    className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#07080A] text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-white"
                  >
                    <ArrowUpDown className="h-4 w-4" />
                  </button>

                  <div className="space-y-1.5">
                    <label className="block text-xs text-slate-400">Recipient Receives</label>
                    <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#07080A]">
                      <div className="flex-1 px-3.5 py-3 font-mono text-base font-semibold text-emerald-400 tabular-nums">
                        {convertedValue.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </div>
                      <select
                        value={fxTo}
                        onChange={(e) => setFxTo(e.target.value as CurrencyCode)}
                        aria-label="To currency"
                        className="border-l border-white/10 bg-[#0E1117] px-3 font-mono text-xs font-semibold text-white outline-none"
                      >
                        {CURRENCIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <p className="text-xs text-slate-400">6-Month Audited Sukuk & Cash Growth</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                      227,400.00 SAR{' '}
                      <span className="text-xs font-medium text-emerald-400">+16.8% YoY</span>
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">Jun – Nov 2026</span>
                </div>

                <AreaTrendChart
                  data={PORTFOLIO_CHART_DATA.map((d) => ({
                    label: d.month,
                    value: d.sukuk,
                  }))}
                  height={176}
                  unit="SAR"
                  primaryLabel="Sukuk"
                />
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-5">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E1117]">
                <SmartImage
                  src={ASSETS.sukukWealth}
                  alt="Fluted obsidian marble and brushed satin gold geometric panels representing Sharia architectural craft"
                  fallbackLabel="AAOIFI Sharia Governance"
                  className="h-64 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Dedicated Sharia Supervisory Board
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Deposits are held in ring-fenced Wadiah accounts, Sukuk allocations are 100% asset-backed, and Zakat liabilities compute continuously against live gold Nisab prices.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E1117]">
                <SmartImage
                  src={ASSETS.walletCraft}
                  alt="Minimalist obsidian wallet flatlay with brushed titanium card on slate"
                  fallbackLabel="H3 Private Hardware & Mobile"
                  className="h-44 w-full object-cover"
                />
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-sm font-semibold text-white">Instant Biometric Vault</p>
                    <p className="text-xs text-slate-400">Gregorian & Hijri ledger records</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/setup')}
                    className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 whitespace-nowrap"
                  >
                    Create Profile →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="gcc-trust"
          className="border-t border-white/[0.08] bg-[#0B0D12] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/10">
                  <SmartImage
                    src={ASSETS.gccArchitecture}
                    alt="Contemporary Riyadh financial district towers reflected in calm twilight plaza water"
                    fallbackLabel="GCC Financial Infrastructure"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080A]/85 via-black/20 to-transparent" />
                  <div className="absolute right-6 bottom-6 left-6">
                    <p className="text-xs text-slate-300">03. Regional GCC Clearing</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                      Built for Riyadh, Dubai, and Doha private capital.
                    </h3>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div className="space-y-6 rounded-2xl border border-white/[0.08] bg-[#07080A] p-6 sm:p-8">
                  <blockquote className="space-y-4">
                    <p className="text-sm leading-relaxed text-slate-200">
                      “Moving our family office operating cash to H3 cut cross-border Riyadh-to-Dubai settlement time from 2 business days to under 4 minutes, while generating automated annual Zakat schedules for our auditors.”
                    </p>
                    <footer className="text-xs text-slate-400">
                      <span className="font-semibold text-white">Faisal Al-Qahtani</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>Managing Director, Al-Noor Family Ventures, Riyadh</span>
                    </footer>
                  </blockquote>

                  <div className="border-t border-white/[0.08] pt-5">
                    <blockquote className="space-y-3">
                      <p className="text-sm leading-relaxed text-slate-200">
                        “Having five customizable metal cards with instant freeze controls and transparent Sukuk dividend tracking replaced three separate legacy banking apps.”
                      </p>
                      <footer className="text-xs text-slate-400">
                        <span className="font-semibold text-white">Noura Al-Suwaidi</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>Principal Architect, Gulf Urban Studio, Abu Dhabi</span>
                      </footer>
                    </blockquote>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 sm:p-8">
                  <h3 className="font-display text-base font-semibold text-white">
                    Request Physical 18g Metal Card Dispatch
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Reserve priority GCC courier delivery for Champagne Gold or Matte Obsidian stainless steel cards.
                  </p>
                  {contactSubmitted ? (
                    <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>Invitation confirmed for {contactEmail}. You can start using your digital wallet immediately.</span>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
                      <input
                        type="email"
                        required
                        placeholder="name@company.sa"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="flex-1 rounded-xl border border-white/10 bg-[#07080A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-500"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07080A] transition-colors hover:bg-slate-200 whitespace-nowrap shrink-0"
                      >
                        Reserve Card
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#07080A] py-12">
        <div className="mx-auto max-w-[1360px] space-y-6 px-6 text-xs text-slate-400 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/intro')}
                className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-85"
              >
                <H3Mark className="h-6 w-6" />
                <span className="font-display font-semibold text-white">
                  H<span className="text-emerald-400">3</span> Fintech
                </span>
              </button>
              <span aria-hidden="true">·</span>
              <span>Halal Digital Wallet & Private Neobank</span>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => navigate('/intro')}
                className="transition-colors hover:text-white"
              >
                {lang === 'ar' ? 'المقدمة' : 'Intro'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/language')}
                className="transition-colors hover:text-white"
              >
                {lang === 'ar' ? 'اللغة' : 'Language'}
              </button>
              <button
                type="button"
                onClick={handleOpenWallet}
                className="transition-colors hover:text-white"
              >
                Interactive Wallet
              </button>
              <button
                type="button"
                onClick={() => navigate('/auth')}
                className="transition-colors hover:text-white"
              >
                Biometric Login
              </button>
              <button
                type="button"
                onClick={() => navigate('/setup')}
                className="transition-colors hover:text-white"
              >
                Open Account
              </button>
              <PWAInstallButton variant="inline" />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-slate-500 sm:flex-row sm:items-center">
            <p className="text-slate-400">
              {lang === 'ar'
                ? 'H3 Financial Technologies علامة تجارية مسجلة لمؤسسة بنو هاشم (Banu Hashim Enterprise).'
                : 'H3 Financial Technologies is a trademark of Banu Hashim Enterprise.'}
            </p>
            <span>© 2026 Banu Hashim Enterprise</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
