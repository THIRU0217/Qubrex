import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { TECH_STACKS, type TechStackItem } from '../data/techStacks';

function renderBrandSymbol(item: TechStackItem) {
  if (item.svgPath) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
        fill={item.color}
        aria-hidden="true"
      >
        <path d={item.svgPath} />
      </svg>
    );
  }

  switch (item.customIcon) {
    case 'powerbi':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <rect x="3" y="13" width="4" height="8" rx="1" fill="#E6A100" />
          <rect x="9.5" y="8" width="4" height="13" rx="1" fill="#F2C811" />
          <rect x="16" y="3" width="4" height="18" rx="1" fill="#F7DA47" />
        </svg>
      );
    case 'oracle':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <rect
            x="2"
            y="7"
            width="20"
            height="10"
            rx="5"
            fill="none"
            stroke="#F80000"
            strokeWidth="3.2"
          />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <path
            d="M4.2 14.8c4.6 3.1 10.6 3.3 15.2.6M17.2 13.7l3 .7-.9 2.9"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="12"
            y="11.5"
            textAnchor="middle"
            fontSize="7.2"
            fontWeight="800"
            fill="#232F3E"
            fontFamily="sans-serif"
          >
            aws
          </text>
        </svg>
      );
    case 'dbt':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <path
            d="M4.5 4.5L9.5 12L4.5 19.5L12 14.5L19.5 19.5L14.5 12L19.5 4.5L12 9.5Z"
            fill="#FF694B"
          />
        </svg>
      );
    case 'illustrator':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#330000" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#FF9A00"
            fontFamily="sans-serif"
          >
            Ai
          </text>
        </svg>
      );
    case 'photoshop':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#001E36" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#31A8FF"
            fontFamily="sans-serif"
          >
            Ps
          </text>
        </svg>
      );
    case 'indesign':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#49021F" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#FF3366"
            fontFamily="sans-serif"
          >
            Id
          </text>
        </svg>
      );
    case 'freertos':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="12"
            height="12"
            rx="2"
            fill="none"
            stroke="#009E60"
            strokeWidth="2"
          />
          <path
            d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"
            stroke="#009E60"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#009E60" />
        </svg>
      );
    case 'playwright':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
          <path d="M3.5 5.5 11 4v9.5c0 3.2-2.2 5.4-5.2 5.7-1.4-.9-2.3-2.6-2.3-4.6V5.5Z" fill="#E2574C" />
          <path d="M20.5 6.5 12.5 5v9.8c0 3.4 2.4 5.7 5.5 6 1.5-.9 2.5-2.7 2.5-4.8V6.5Z" fill="#2EAD33" />
        </svg>
      );
    default:
      return null;
  }
}

function TechPillTile({ item }: { item: TechStackItem }) {
  return (
    <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-50/90 hover:bg-white border border-slate-200/80 hover:border-[#016FEA]/45 shadow-[0_1px_4px_rgba(15,23,42,0.03)] hover:shadow-[0_6px_16px_rgba(1,111,234,0.1)] hover:-translate-y-0.5 transition-all duration-150 shrink-0">
      {renderBrandSymbol(item)}
      <span className="text-xs sm:text-sm font-semibold text-slate-800 whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );
}

function splitIntoRows<T>(items: T[], rowCount: number): T[][] {
  const rows: T[][] = [];
  const baseSize = Math.floor(items.length / rowCount);
  const remainder = items.length % rowCount;
  let cursor = 0;

  for (let i = 0; i < rowCount; i++) {
    const size = baseSize + (i < remainder ? 1 : 0);
    rows.push(items.slice(cursor, cursor + size));
    cursor += size;
  }
  return rows;
}

const TECH_ROWS = splitIntoRows(TECH_STACKS, 3);

interface SmartMarqueeRowProps {
  items: TechStackItem[];
  /** Pixels per second. Negative moves left, positive moves right. */
  velocity: number;
  globalPaused: boolean;
}

function SmartMarqueeRow({ items, velocity, globalPaused }: SmartMarqueeRowProps) {
  const segmentRef = useRef<HTMLDivElement | null>(null);
  const segmentWidthRef = useRef(0);
  const x = useMotionValue(0);

  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragLastXRef = useRef(0);
  const currentVelocityRef = useRef(velocity);

  useEffect(() => {
    const el = segmentRef.current;
    if (!el) return;

    const measure = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        segmentWidthRef.current = width;
        if (velocity > 0 && x.get() === 0) {
          x.set(-width);
        }
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [velocity, x]);

  const wrapOffset = (next: number, width: number): number => {
    if (width <= 0) return next;
    let wrapped = next % width;
    if (wrapped > 0) wrapped -= width;
    if (wrapped <= -width) wrapped += width;
    return wrapped;
  };

  useAnimationFrame((_time, delta) => {
    const width = segmentWidthRef.current;
    if (width <= 0) return;

    const clampedDelta = Math.min(delta, 50) / 1000;
    const targetVelocity =
      globalPaused || isHoveredRef.current || isDraggingRef.current ? 0 : velocity;

    const easingFactor = 1 - Math.exp(-clampedDelta * 8);
    currentVelocityRef.current +=
      (targetVelocity - currentVelocityRef.current) * easingFactor;

    if (Math.abs(currentVelocityRef.current) < 0.05 && targetVelocity === 0) {
      return;
    }

    const nextX = x.get() + currentVelocityRef.current * clampedDelta;
    x.set(wrapOffset(nextX, width));
  });

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragLastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const width = segmentWidthRef.current;
    const dx = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    x.set(wrapOffset(x.get() + dx, width));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      className="overflow-hidden py-0.5 select-none cursor-grab active:cursor-grabbing"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        <div ref={segmentRef} className="flex items-center gap-3 pr-3 shrink-0">
          {items.map((item) => (
            <TechPillTile key={item.id} item={item} />
          ))}
        </div>
        <div className="flex items-center gap-3 pr-3 shrink-0" aria-hidden="true">
          {items.map((item) => (
            <TechPillTile key={`${item.id}-wrap`} item={item} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function TechStackStrip() {
  const [paused, setPaused] = useState(false);

  const rowVelocities = [-42, 36, -40];

  return (
    <section
      aria-label="Technologies and Tools Covered"
      className="py-10 sm:py-12 bg-white border-b border-slate-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="text-sm font-semibold text-[#016FEA]">
              Tech Stacks Across All Programs
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {TECH_STACKS.length} unique industry technologies · hover to slow or drag horizontally
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#016FEA] bg-slate-50 hover:bg-white border border-slate-200 rounded-lg transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            {paused ? (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden space-y-2.5 py-1">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10"
            aria-hidden="true"
          />

          {TECH_ROWS.map((rowItems, rowIndex) => (
            <SmartMarqueeRow
              key={rowIndex}
              items={rowItems}
              velocity={rowVelocities[rowIndex] ?? -38}
              globalPaused={paused}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
