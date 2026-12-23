import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ASSETS } from '../data/h3Data';
import { H3Mark } from './H3Logo';

export const IntroPage: React.FC = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay blocked in rare browser policy; poster stays cleanly visible.
    });
  }, []);

  const handleEnter = () => {
    navigate('/language');
  };

  return (
    <div className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-black px-4 py-6 text-white select-none">
      <div className="relative z-10 flex w-full max-w-[820px] flex-col items-center justify-center">
        <header className="relative z-20 mb-5 w-full max-w-[460px] px-2 sm:mb-7 sm:max-w-[560px]">
          <div
            aria-hidden="true"
            className="h3-title-living-glow pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse 68% 60% at 50% 52%, rgba(0, 108, 53, 0.62) 0%, rgba(0, 108, 53, 0.24) 48%, transparent 78%)',
            }}
          />
          <h1 className="sr-only">H3 Fintech</h1>
          <svg
            viewBox="0 0 560 92"
            className="relative z-10 h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="h3-silver-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="28%" stopColor="#CBD5E1" />
                <stop offset="52%" stopColor="#F8FAFC" />
                <stop offset="78%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
              <linearGradient id="h3-dark-metal-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2A2F3A" />
                <stop offset="48%" stopColor="#0D1015" />
                <stop offset="100%" stopColor="#1B2029" />
              </linearGradient>
              <linearGradient id="h3-saudi-green-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0D8A4B" />
                <stop offset="50%" stopColor="#006C35" />
                <stop offset="100%" stopColor="#004421" />
              </linearGradient>
              <filter id="h3-title-glow" x="-18%" y="-30%" width="136%" height="160%">
                <feDropShadow dx="0" dy="0" stdDeviation="7" floodColor="#006C35" floodOpacity="0.85" />
                <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#CBD5E1" floodOpacity="0.22" />
              </filter>
            </defs>

            <text
              x="280"
              y="66"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="66"
              fontWeight="800"
              letterSpacing="-1.5"
              stroke="url(#h3-silver-stroke)"
              strokeWidth="4.2"
              strokeLinejoin="round"
              paintOrder="stroke fill"
              filter="url(#h3-title-glow)"
            >
              <tspan fill="url(#h3-dark-metal-fill)">H</tspan>
              <tspan fill="url(#h3-saudi-green-fill)">3</tspan>
              <tspan fill="url(#h3-dark-metal-fill)"> Fintech</tspan>
            </text>
          </svg>
        </header>

        <div
          onClick={handleEnter}
          role="presentation"
          className="relative flex h-[54vh] min-h-[300px] max-h-[640px] w-full max-w-[760px] cursor-pointer items-center justify-center overflow-hidden sm:h-[58vh]"
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={ASSETS.metaballPoster}
            className="h-[215%] w-auto max-w-none object-cover brightness-[1.06] contrast-[1.08] sm:h-[228%]"
          >
            <source src={ASSETS.metaballVideo} type="video/mp4" />
            <source src={ASSETS.metaballRawFallback} type="video/mp4" />
          </video>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 58% 58% at 50% 50%, transparent 58%, #000000 98%)',
            }}
          />
        </div>

        <div className="relative z-20 mt-6 sm:mt-8">
          <button
            type="button"
            onClick={handleEnter}
            aria-label="Enter H3 Fintech"
            className="group relative flex h-[78px] w-[78px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006C35] focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:h-[86px] sm:w-[86px]"
          >
            <span
              aria-hidden="true"
              className="h3-living-ripple pointer-events-none absolute -inset-1 rounded-full border border-slate-200/45"
            />
            <span
              aria-hidden="true"
              className="h3-living-ripple-delay pointer-events-none absolute -inset-1 rounded-full border border-[#006C35]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-full opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(circle, rgba(0, 108, 53, 0.45) 0%, rgba(226, 232, 240, 0.16) 45%, transparent 74%)',
              }}
            />
            <span
              className="h3-living-medallion relative flex h-full w-full items-center justify-center rounded-full p-[3px] transition-all duration-200 ease-out group-hover:scale-105 group-active:translate-y-0.5 group-active:scale-95"
              style={{
                background:
                  'linear-gradient(145deg, #FFFFFF 0%, #94A3B8 38%, #1E293B 62%, #E2E8F0 100%)',
                boxShadow:
                  '0 12px 32px rgba(0, 0, 0, 0.95), 0 0 28px rgba(0, 108, 53, 0.42), inset 0 1px 1px rgba(255, 255, 255, 0.85)',
              }}
            >
              <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black p-[2px] shadow-[inset_0_4px_10px_rgba(0,0,0,0.9)]">
                <H3Mark className="h-full w-full" />
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
