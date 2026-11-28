import { useEffect, useRef, type PointerEvent } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'motion/react';
import { TRAINER_COMPANIES, type CompanyLogoItem } from '../data/companies';

function CompanyMark({ item }: { item: CompanyLogoItem }) {
  if (item.svgPath) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 shrink-0"
        fill={item.color}
        aria-hidden="true"
      >
        <path d={item.svgPath} />
      </svg>
    );
  }

  switch (item.customIcon) {
    case 'cts':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            d="M14.5 4.5C9.3 4.5 5 7.9 5 12s4.3 7.5 9.5 7.5c2 0 3.8-.5 5.2-1.4l-2.6-3.1c-.8.4-1.7.7-2.6.7-2.8 0-5-1.6-5-3.7s2.2-3.7 5-3.7c1 0 1.9.3 2.7.7l2.5-3.1c-1.4-.9-3.2-1.4-5.2-1.4Z"
            fill="#1A4CA1"
          />
        </svg>
      );
    case 'htc':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#0B4F9C" />
          <path
            d="M6.5 8v8M6.5 12h4M10.5 8v8M14 8v8M17.5 9.5a2.5 2.5 0 0 0 0 5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'apa':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <polygon points="12,3 21,19.5 3,19.5" fill="none" stroke="#0F4C81" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M8.5 14.5h7" stroke="#016FEA" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'freshworks':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            d="M12 3a9 9 0 0 0-9 9v6.2A2.8 2.8 0 0 0 5.8 21H12a9 9 0 0 0 0-18Z"
            fill="#00A651"
          />
          <circle cx="12" cy="12" r="3.4" fill="#FFFFFF" />
        </svg>
      );
    case 'hexaware':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <polygon
            points="12,2.5 20,7.2 20,16.8 12,21.5 4,16.8 4,7.2"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="12,7 16,9.5 16,14.5 12,17 8,14.5 8,9.5" fill="#2563EB" />
        </svg>
      );
    case 'mphasis':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            d="M3.5 17.5V6.5l4.8 6.2 3.7-4.8 3.7 4.8 4.8-6.2v11"
            fill="none"
            stroke="#003A70"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cyient':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            d="M17.5 7.5A7 7 0 1 0 17.5 16.5"
            fill="none"
            stroke="#0073CE"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="12" r="2.2" fill="#00A8E8" />
        </svg>
      );
    case 'capgemini':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            d="M4 13.5c2.5-4.5 7.8-6.8 12.6-5.2 1.8.6 3.1 1.7 3.4 3.1-.7-.5-2-.9-3.6-.8-4 .3-6.8 2.9-8 6.4-1.5-.7-3.1-1.9-4.4-3.5Z"
            fill="#0070AD"
          />
          <circle cx="15.5" cy="14.5" r="3" fill="#12ABDB" />
        </svg>
      );
    case 'birlasoft':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#E31837" strokeWidth="2.4" />
          <path d="M9.5 7.5v9M9.5 12h3.2a2.2 2.2 0 0 1 0 4.5H9.5" fill="none" stroke="#E31837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

function CompanyTile({ company }: { company: CompanyLogoItem }) {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border bg-slate-50/90 hover:bg-white border-slate-200/80 hover:border-[#016FEA]/40 shadow-[0_1px_4px_rgba(15,23,42,0.03)] hover:shadow-[0_6px_16px_rgba(1,111,234,0.08)] transition-all duration-150 shrink-0 hover:-translate-y-0.5">
      <CompanyMark item={company} />
      <span className="text-xs sm:text-sm font-semibold text-slate-800 whitespace-nowrap">
        {company.name}
      </span>
    </div>
  );
}

interface SmartCompanyRowProps {
  items: CompanyLogoItem[];
  velocity: number;
}

function SmartCompanyRow({ items, velocity }: SmartCompanyRowProps) {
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
      isHoveredRef.current || isDraggingRef.current ? 0 : velocity;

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
          {items.map((company) => (
            <CompanyTile key={company.id} company={company} />
          ))}
        </div>
        <div className="flex items-center gap-3 pr-3 shrink-0" aria-hidden="true">
          {items.map((company) => (
            <CompanyTile key={`${company.id}-wrap`} company={company} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function CompaniesSection() {
  return (
    <section
      aria-label="Trainer Companies"
      className="py-14 sm:py-16 bg-slate-50/70 border-t border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-[0_2px_14px_rgba(15,23,42,0.03)]">
          <div className="mb-6">
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#016FEA]">
                Practitioner Mentorship
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Our trainers are from leading companies
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Live sessions, architecture reviews, and mock interviews led by senior engineers,
                designers, and architects.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 bg-gradient-to-r from-white to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 bg-gradient-to-l from-white to-transparent z-10"
              aria-hidden="true"
            />

            <SmartCompanyRow
              items={TRAINER_COMPANIES}
              velocity={-34}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
