import { useMemo, useState } from 'react';
import Marker from '../ui/Marker';

const MAX_YEARS = 50;
const RATE = 0.07;
const WIDTH = 600;
const HEIGHT = 240;
const PAD_X = 44;
const PAD_TOP = 26;
const PAD_BOTTOM = 46;

function valueAt(year: number): number {
  return Math.pow(1 + RATE, year);
}

function pointAt(year: number): [number, number] {
  const x = PAD_X + (year / MAX_YEARS) * (WIDTH - PAD_X * 2);
  const y =
    HEIGHT -
    PAD_BOTTOM -
    (valueAt(year) / valueAt(MAX_YEARS)) * (HEIGHT - PAD_TOP - PAD_BOTTOM);
  return [x, y];
}

function buildPath(): string {
  const segments: string[] = [];
  for (let t = 0; t <= MAX_YEARS; t += 0.5) {
    const [x, y] = pointAt(t);
    segments.push(`${t === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return segments.join(' ');
}

function approximateLength(path: string): number {
  const pairs = path
    .replace(/M/g, 'L')
    .split('L')
    .filter(Boolean)
    .map((pair) => pair.trim().split(' ').map(Number));
  let total = 0;
  for (let i = 1; i < pairs.length; i += 1) {
    const [x1 = 0, y1 = 0] = pairs[i - 1] ?? [];
    const [x2 = 0, y2 = 0] = pairs[i] ?? [];
    total += Math.hypot(x2 - x1, y2 - y1);
  }
  return total;
}

/**
 * The Compounding Curve: an interactive illustration of how value
 * compounds over time. The reader moves a slider from 1 to 50 years and
 * the curve draws itself to the selected horizon.
 *
 * The curve is a mathematical illustration (constant 7% compounding),
 * not a forecast and not a representation of ZyloHex performance.
 */
export default function CompoundingCurve() {
  const [years, setYears] = useState(25);

  const path = useMemo(buildPath, []);
  const length = useMemo(() => approximateLength(path), [path]);
  const drawOffset = length * (1 - years / MAX_YEARS);

  const milestoneYears = [10, 20, 30, 40, 50];

  return (
    <div className="mt-14 rounded-8 border border-mist bg-card p-6 shadow-panel md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-2xl text-charcoal">How value compounds</h3>
        <Marker>Conceptual</Marker>
      </div>
      <p className="mt-3 max-w-measure text-sm leading-relaxed text-slate">
        Drag the horizon. The curve draws the effect of time on patient capital. This is a mathematical
        illustration only: it assumes a constant 7% annual compounding rate and is not a forecast of
        ZyloHex Holdings performance.
      </p>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label="Compounding curve: an upward curve showing value growing with time. Current horizon selected at 25 years."
          className="h-auto w-full min-w-[480px]"
        >
          {/* Grid lines */}
          {[0.25, 0.5, 0.75].map((fraction) => (
            <line
              key={fraction}
              x1={PAD_X}
              x2={WIDTH - PAD_X}
              y1={PAD_TOP + (HEIGHT - PAD_TOP - PAD_BOTTOM) * fraction}
              y2={PAD_TOP + (HEIGHT - PAD_TOP - PAD_BOTTOM) * fraction}
              stroke="#D9E2EC"
              strokeWidth="1"
            />
          ))}

          {/* Full path (ghost) */}
          <path d={path} fill="none" stroke="#D9E2EC" strokeWidth="2" strokeLinecap="round" />

          {/* Drawn path up to the selected horizon */}
          <path
            d={path}
            fill="none"
            stroke="url(#compound-gradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={length}
            strokeDashoffset={drawOffset}
            style={{ transition: 'stroke-dashoffset 350ms cubic-bezier(0.25, 1, 0.5, 1)' }}
          />

          {/* Milestone markers */}
          {milestoneYears.map((year) => {
            const [x, y] = pointAt(year);
            const reached = year <= years;
            return (
              <g key={year}>
                <circle
                  cx={x}
                  cy={y}
                  r="4"
                  fill={reached ? '#1F5FBF' : '#D9E2EC'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text x={x} y={HEIGHT - 16} textAnchor="middle" fontSize="11" fill="#64748B">
                  {year}y
                </text>
              </g>
            );
          })}

          {/* Current position */}
          <circle cx={pointAt(years)[0]} cy={pointAt(years)[1]} r="6" fill="#0A2F6B" stroke="#FFFFFF" strokeWidth="2" />

          <defs>
            <linearGradient id="compound-gradient" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#0A2F6B" />
              <stop offset="100%" stopColor="#2EA8FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full max-w-sm">
          <label htmlFor="compound-years" className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
            Time horizon: <span className="text-royal">{years} years</span>
          </label>
          <input
            id="compound-years"
            type="range"
            min={1}
            max={MAX_YEARS}
            value={years}
            onChange={(event) => setYears(Number(event.target.value))}
            className="mt-3 w-full accent-[#0A2F6B]"
          />
          <div className="mt-1 flex justify-between text-[0.65rem] uppercase tracking-[0.16em] text-slate">
            <span>1 year</span>
            <span>50 years</span>
          </div>
        </div>
        <p aria-live="polite" className="rounded-2 border border-royal/35 bg-royal/10 px-5 py-3 text-sm font-semibold text-royal">
          Illustrative index value at {years} years: {valueAt(years).toFixed(1)}x
        </p>
      </div>
    </div>
  );
}
