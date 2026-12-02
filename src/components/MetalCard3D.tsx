import React, { useState } from 'react';
import { Copy, Check, Snowflake, Trash2, RotateCw } from 'lucide-react';
import { H3Card, CardTheme } from '../types/h3';
import { H3Mark } from './H3Logo';

interface MetalCard3DProps {
  card: H3Card;
  holderName: string;
  compact?: boolean;
  interactiveControls?: boolean;
  onToggleFreeze?: (id: string) => void;
  onRequestDelete?: (card: H3Card) => void;
}

export const CARD_THEME_META: Record<
  CardTheme,
  {
    name: string;
    surface: string;
    text: string;
    muted: string;
    isLight: boolean;
    swatch: string;
  }
> = {
  gold: {
    name: 'Champagne Gold',
    surface:
      'bg-gradient-to-br from-[#C8A24B] via-[#EAD497] to-[#AE862E] border border-[#F5E4B2]/50',
    text: 'text-[#12100B]',
    muted: 'text-[#12100B]/65',
    isLight: true,
    swatch: 'bg-gradient-to-br from-[#C8A24B] via-[#EAD497] to-[#AE862E]',
  },
  silver: {
    name: 'Brushed Platinum',
    surface:
      'bg-gradient-to-br from-[#E2E6EC] via-[#F7F8FA] to-[#BFC6D1] border border-white/60',
    text: 'text-[#0E1116]',
    muted: 'text-[#0E1116]/60',
    isLight: true,
    swatch: 'bg-gradient-to-br from-[#E2E6EC] via-[#F7F8FA] to-[#BFC6D1]',
  },
  black: {
    name: 'Matte Obsidian',
    surface:
      'bg-gradient-to-br from-[#171A21] via-[#0B0D11] to-[#13171F] border border-white/14',
    text: 'text-[#F4F5F7]',
    muted: 'text-[#F4F5F7]/60',
    isLight: false,
    swatch: 'bg-gradient-to-br from-[#1B1F27] to-[#08090C]',
  },
  green: {
    name: 'Sharia Emerald',
    surface:
      'bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#022C22] border border-emerald-400/25',
    text: 'text-[#F4F5F7]',
    muted: 'text-emerald-100/70',
    isLight: false,
    swatch: 'bg-gradient-to-br from-[#065F46] to-[#022C22]',
  },
  white: {
    name: 'Pearl Ceramic',
    surface:
      'bg-gradient-to-br from-[#FFFFFF] via-[#F4F5F7] to-[#E5E7EB] border border-white',
    text: 'text-[#0D1014]',
    muted: 'text-[#0D1014]/60',
    isLight: true,
    swatch: 'bg-gradient-to-br from-[#FFFFFF] to-[#E5E7EB]',
  },
};

export const MetalCard3D: React.FC<MetalCard3DProps> = ({
  card,
  holderName,
  compact = false,
  interactiveControls = false,
  onToggleFreeze,
  onRequestDelete,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const style = CARD_THEME_META[card.theme] || CARD_THEME_META.black;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(card.number.replace(/\s+/g, '')).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-3">
      <div className="card-perspective relative aspect-[1.586/1] w-full">
        <div
          role="button"
          tabIndex={0}
          aria-label={`Flip ${card.label || card.type} card to inspect details`}
          onClick={() => setFlipped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((prev) => !prev);
            }
          }}
          className={`card-inner-3d h-full w-full cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
            flipped ? 'is-flipped' : ''
          }`}
        >
          <div
            className={`card-face-3d absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl ${
              compact ? 'p-5' : 'p-6 sm:p-7'
            } ${style.surface} ${style.text} shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]`}
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-20 blur-2xl"
              style={{
                background: style.isLight
                  ? 'radial-gradient(circle, rgba(255,255,255,0.9), transparent 70%)'
                  : 'radial-gradient(circle, rgba(16,185,129,0.55), transparent 70%)',
              }}
            />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden">
              <span
                className={`whitespace-nowrap font-bold ${
                  compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
                } ${style.isLight ? 'text-black/[0.08]' : 'text-white/[0.09]'}`}
                style={{
                  fontFamily: "var(--font-arabic), 'Amiri', serif",
                  direction: 'rtl',
                  transform: 'scaleY(1.45)',
                }}
              >
                لا إله إلا الله محمد رسول الله
              </span>
            </div>

            {card.frozen && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/55 backdrop-blur-[2px]">
                <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-black/75 px-3.5 py-2 text-xs font-medium text-white">
                  <Snowflake className="h-3.5 w-3.5 text-sky-300" />
                  <span>Card Frozen</span>
                </div>
              </div>
            )}

            <div className="relative z-10 flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <H3Mark className={compact ? 'h-6 w-6' : 'h-7 w-7'} invert={style.isLight} />
                <span className="font-display text-sm font-semibold tracking-tight">H3 Private</span>
              </div>
              <div className={`flex items-center gap-2 text-xs font-medium ${style.muted}`}>
                <span>{card.category === 'DEBIT' ? 'Debit' : 'Murabaha Credit'}</span>
              </div>
            </div>

            <div className="relative z-10 my-auto flex items-center justify-between pt-2">
              <svg
                viewBox="0 0 44 32"
                className={compact ? 'h-7 w-9' : 'h-8 w-11'}
                aria-hidden="true"
              >
                <rect
                  x="1"
                  y="1"
                  width="42"
                  height="30"
                  rx="5"
                  fill={style.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)'}
                  stroke={style.isLight ? 'rgba(0,0,0,0.28)' : 'rgba(255,255,255,0.32)'}
                  strokeWidth="1.2"
                />
                <path
                  d="M1 11H15M29 11H43M1 21H15M29 21H43M15 1V31M29 1V31"
                  stroke={style.isLight ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.24)'}
                  strokeWidth="1"
                />
              </svg>
              <span className="font-mono text-xs sm:text-sm tracking-[0.2em] tabular-nums opacity-85">
                •••• {card.number.slice(-4)}
              </span>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className={`text-[11px] ${style.muted}`}>Cardholder</p>
                <p className="truncate text-xs sm:text-sm font-medium tracking-wide">
                  {holderName}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="font-display text-sm sm:text-base font-bold tracking-tight">
                  {card.type}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`card-face-3d card-back-3d absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl ${style.surface} ${style.text} shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]`}
          >
            <div className="mt-6 h-10 w-full bg-[#090B0E]/90" />

            <div className={`flex flex-1 flex-col justify-center gap-4 ${compact ? 'px-5 py-3' : 'px-7 py-4'}`}>
              <div className="flex items-center gap-3">
                <div className="flex h-9 flex-1 items-center justify-end rounded-md bg-white/90 px-3 font-mono text-sm font-semibold tracking-[0.22em] text-slate-900 tabular-nums">
                  {card.cvv}
                </div>
                <span className={`text-xs font-medium ${style.muted}`}>CVV</span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className={`text-[11px] ${style.muted}`}>Card Number</p>
                  <p className="font-mono text-xs sm:text-sm font-medium tracking-[0.16em] tabular-nums">
                    {card.number}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-[11px] ${style.muted}`}>Expires</p>
                  <p className="font-mono text-xs sm:text-sm font-medium tabular-nums">
                    {card.expiry}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {interactiveControls && (
        <div className="flex items-center justify-between gap-2 border-t border-white/8 pt-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="font-medium text-slate-200">{card.label || style.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{card.expiry}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/6 hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>{flipped ? 'Front' : 'Flip'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/6 hover:text-white whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            {onToggleFreeze && (
              <button
                type="button"
                onClick={() => onToggleFreeze(card.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  card.frozen
                    ? 'border-sky-400/30 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
                    : 'border-white/10 text-slate-300 hover:bg-white/6 hover:text-white'
                }`}
              >
                <Snowflake className="h-3.5 w-3.5" />
                <span>{card.frozen ? 'Unfreeze' : 'Freeze'}</span>
              </button>
            )}
            {onRequestDelete && (
              <button
                type="button"
                onClick={() => onRequestDelete(card)}
                aria-label="Close card"
                className="inline-flex items-center justify-center rounded-lg border border-white/10 p-1.5 text-slate-400 transition-colors hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
