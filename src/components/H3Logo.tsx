import React, { useState } from 'react';

interface H3MarkProps {
  className?: string;
  invert?: boolean;
}

export const H3Mark: React.FC<H3MarkProps> = ({ className = 'w-7 h-7', invert = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/media/H3_logo.png"
        alt="H3"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`rounded-full object-contain select-none ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        stroke={invert ? '#090B0E' : '#F4F5F7'}
        strokeOpacity={invert ? '0.28' : '0.22'}
        strokeWidth="1.5"
      />
      <path
        d="M11 12V28M19 12V28M11 20H19"
        stroke={invert ? '#090B0E' : '#F4F5F7'}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M23.5 13.5H29.5L26.2 19.2C28.4 19.6 30 21.4 30 23.8C30 26.4 27.9 28 25.2 28C23.7 28 22.6 27.5 21.8 26.8"
        stroke="#10B981"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'H3 Fintech',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#12161F] via-[#0B0D12] to-[#081A14] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <H3Mark className="w-10 h-10 mb-3 opacity-80" />
        <span className="text-xs font-medium text-slate-400 tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
