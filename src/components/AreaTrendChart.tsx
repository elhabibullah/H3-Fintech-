import React, { useState, useId } from 'react';

export interface ChartPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

interface AreaTrendChartProps {
  data: ChartPoint[];
  height?: number;
  unit?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  showYAxis?: boolean;
}

export const AreaTrendChart: React.FC<AreaTrendChartProps> = ({
  data,
  height = 190,
  unit = '',
  primaryLabel = 'Value',
  secondaryLabel = 'Cash',
  showYAxis = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <div
        style={{ height }}
        className="flex items-center justify-center rounded-xl border border-white/[0.06] bg-[#07080A] text-xs text-slate-400"
      >
        No data points available
      </div>
    );
  }

  const width = 600;
  const padLeft = showYAxis ? 52 : 14;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 28;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allVals = data.flatMap((d) =>
    typeof d.secondaryValue === 'number' ? [d.value, d.secondaryValue] : [d.value]
  );
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const span = rawMax - rawMin || 1;
  const minVal = rawMin - span * 0.12;
  const maxVal = rawMax + span * 0.08;
  const range = maxVal - minVal || 1;

  const xFor = (i: number) =>
    data.length === 1 ? padLeft + plotW / 2 : padLeft + (i / (data.length - 1)) * plotW;
  const yFor = (v: number) => padTop + plotH - ((v - minVal) / range) * plotH;

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return '';
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
    let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = ((p0.x + p1.x) / 2).toFixed(2);
      d += ` C ${cx} ${p0.y.toFixed(2)}, ${cx} ${p1.y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
    }
    return d;
  };

  const primaryPts = data.map((d, i) => ({ x: xFor(i), y: yFor(d.value) }));
  const primaryLine = buildSmoothPath(primaryPts);
  const primaryArea = `${primaryLine} L ${primaryPts[primaryPts.length - 1].x.toFixed(2)} ${(
    padTop + plotH
  ).toFixed(2)} L ${primaryPts[0].x.toFixed(2)} ${(padTop + plotH).toFixed(2)} Z`;

  const hasSecondary = data.every((d) => typeof d.secondaryValue === 'number');
  const secondaryPts = hasSecondary
    ? data.map((d, i) => ({ x: xFor(i), y: yFor(d.secondaryValue as number) }))
    : [];
  const secondaryLine = hasSecondary ? buildSmoothPath(secondaryPts) : '';
  const secondaryArea = hasSecondary
    ? `${secondaryLine} L ${secondaryPts[secondaryPts.length - 1].x.toFixed(2)} ${(
        padTop + plotH
      ).toFixed(2)} L ${secondaryPts[0].x.toFixed(2)} ${(padTop + plotH).toFixed(2)} Z`
    : '';

  const gridTicks = [0, 0.33, 0.66, 1].map((t) => {
    const val = maxVal - t * range;
    return { y: padTop + t * plotH, val };
  });

  const hovered = activeIndex !== null ? data[activeIndex] : null;
  const hoveredPt = activeIndex !== null ? primaryPts[activeIndex] : null;

  const formatTick = (v: number) => {
    if (Math.abs(v) >= 1000) return `${Math.round(v / 1000)}k`;
    if (Math.abs(v) < 10) return v.toFixed(3);
    return v.toFixed(0);
  };

  const formatTooltipVal = (v: number) => {
    const formatted = v.toLocaleString(undefined, {
      minimumFractionDigits: v < 10 ? 4 : 2,
      maximumFractionDigits: v < 10 ? 4 : 2,
    });
    return unit ? `${formatted} ${unit}` : formatted;
  };

  return (
    <div className="relative w-full select-none">
      {hovered && (
        <div className="pointer-events-none absolute top-1 right-2 z-10 rounded-lg border border-white/12 bg-[#101319]/95 px-3 py-1.5 text-xs shadow-lg backdrop-blur">
          <div className="flex items-center gap-3 font-mono tabular-nums">
            <span className="text-slate-400">{hovered.label}</span>
            <span className="font-semibold text-emerald-400">
              {primaryLabel}: {formatTooltipVal(hovered.value)}
            </span>
            {typeof hovered.secondaryValue === 'number' && (
              <span className="text-slate-200">
                {secondaryLabel}: {formatTooltipVal(hovered.secondaryValue)}
              </span>
            )}
          </div>
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        style={{ height }}
        role="img"
        aria-label={`${primaryLabel} trend chart`}
        onMouseLeave={() => setActiveIndex(null)}
      >
        <defs>
          <linearGradient id={`prim-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`sec-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {gridTicks.map((tick, idx) => (
          <g key={idx}>
            <line
              x1={padLeft}
              y1={tick.y}
              x2={width - padRight}
              y2={tick.y}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 4"
            />
            {showYAxis && (
              <text
                x={padLeft - 8}
                y={tick.y + 4}
                textAnchor="end"
                fill="#9CA3AF"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatTick(tick.val)}
              </text>
            )}
          </g>
        ))}

        {hasSecondary && (
          <>
            <path d={secondaryArea} fill={`url(#sec-${uid})`} />
            <path d={secondaryLine} fill="none" stroke="#CBD5E1" strokeWidth="1.6" />
          </>
        )}

        <path d={primaryArea} fill={`url(#prim-${uid})`} />
        <path d={primaryLine} fill="none" stroke="#10B981" strokeWidth="2.2" />

        {hoveredPt && (
          <g>
            <line
              x1={hoveredPt.x}
              y1={padTop}
              x2={hoveredPt.x}
              y2={padTop + plotH}
              stroke="rgba(16,185,129,0.45)"
              strokeDasharray="3 3"
            />
            <circle cx={hoveredPt.x} cy={hoveredPt.y} r="4.5" fill="#10B981" stroke="#07080A" strokeWidth="2" />
          </g>
        )}

        {data.map((d, i) => {
          const cx = xFor(i);
          const colW = plotW / Math.max(data.length, 1);
          return (
            <g key={d.label + i}>
              <text
                x={cx}
                y={height - 6}
                textAnchor="middle"
                fill={activeIndex === i ? '#FFFFFF' : '#9CA3AF'}
                fontSize="11"
                fontFamily="DM Sans, sans-serif"
              >
                {d.label}
              </text>
              <rect
                x={cx - colW / 2}
                y={padTop}
                width={colW}
                height={plotH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
