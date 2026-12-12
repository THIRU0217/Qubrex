import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Check, Loader2, RefreshCw } from 'lucide-react';
import {
  dayPart,
  formatDayNumber,
  formatLongDate,
  formatMonth,
  formatWeekday,
  type DayInfo,
  type DayPart,
} from '../../utils/bookingApi';

export interface SelectedSlot {
  date: string;
  time: string;
}

interface SlotPickerProps {
  days: DayInfo[] | null;
  loading: boolean;
  error: string;
  updatedAt: Date | null;
  selected: SelectedSlot | null;
  onSelect: (slot: SelectedSlot) => void;
  onRefresh: () => void;
  invalid?: boolean;
}

const PARTS: DayPart[] = ['Morning', 'Afternoon', 'Evening'];
const freeCount = (day: DayInfo) => day.slots.filter((s) => s.available).length;

export default function SlotPicker({
  days,
  loading,
  error,
  updatedAt,
  selected,
  onSelect,
  onRefresh,
  invalid = false,
}: SlotPickerProps) {
  const [activeDate, setActiveDate] = useState('');

  // Open the first day that still has a free slot, and move on if the chosen day fills up.
  useEffect(() => {
    if (!days?.length) return;
    const current = days.find((d) => d.date === activeDate);
    if (current && freeCount(current) > 0) return;
    const next = (selected && days.find((d) => d.date === selected.date)) || days.find((d) => freeCount(d) > 0);
    if (next) setActiveDate(next.date);
  }, [days, activeDate, selected]);

  const activeDay = days?.find((d) => d.date === activeDate);
  const grouped = useMemo(
    () =>
      PARTS.map((part) => ({
        part,
        slots: (activeDay?.slots ?? []).filter((s) => dayPart(s.time) === part),
      })).filter((g) => g.slots.length > 0),
    [activeDay],
  );

  if (!days && !error) {
    return (
      <div className="space-y-4" aria-busy="true" aria-live="polite">
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-[4.5rem] w-[4.25rem] shrink-0 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-11 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
        <p className="flex items-center gap-2 text-xs text-slate-500">
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> Loading live availability…
        </p>
      </div>
    );
  }

  if (!days) {
    return (
      <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
        <div className="space-y-2">
          <p>{error}</p>
          <button type="button" onClick={onRefresh} className="font-semibold underline underline-offset-2 cursor-pointer">
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (days.length === 0) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
        There are no open slots right now. Please check back soon or call us on 91502 32601.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      <div
        role="radiogroup"
        aria-label="Choose a date"
        className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 pt-1 snap-x"
      >
        {days.map((day) => {
          const free = freeCount(day);
          const isActive = day.date === activeDate;
          return (
            <button
              key={day.date}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={`${formatLongDate(day.date)}, ${free ? `${free} slots open` : 'fully booked'}`}
              disabled={free === 0}
              onClick={() => setActiveDate(day.date)}
              className={`group snap-start shrink-0 w-[4.4rem] rounded-2xl border px-2 py-2.5 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45 ${
                isActive
                  ? 'border-[#016FEA] bg-[#016FEA] text-white shadow-[0_8px_22px_rgba(1,111,234,0.32)] -translate-y-0.5'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-[#016FEA]/50 hover:bg-[#EFF6FF]'
              }`}
            >
              <span className={`block text-[0.7rem] font-semibold uppercase tracking-wide ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>
                {formatWeekday(day.date)}
              </span>
              <span className="block text-xl font-bold leading-tight tabular-nums">{formatDayNumber(day.date)}</span>
              <span className={`block text-[0.7rem] font-medium ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>
                {formatMonth(day.date)}
              </span>
              <span className={`mt-1 block text-[0.65rem] font-semibold ${isActive ? 'text-white' : free ? 'text-emerald-600' : 'text-slate-400'}`}>
                {free ? `${free} open` : 'Full'}
              </span>
            </button>
          );
        })}
      </div>

      {activeDay && (
        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-900">{formatLongDate(activeDay.date)}</p>
          {grouped.map(({ part, slots }) => (
            <fieldset key={part} className="space-y-2">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">{part}</legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label={`${part} slots`}>
                {slots.map((slot) => {
                  const isSelected = selected?.date === activeDay.date && selected.time === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={!slot.available}
                      onClick={() => onSelect({ date: activeDay.date, time: slot.time })}
                      className={`relative flex items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-sm font-semibold tabular-nums transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA] focus-visible:ring-offset-2 disabled:cursor-not-allowed ${
                        isSelected
                          ? 'border-[#016FEA] bg-[#016FEA] text-white shadow-[0_6px_18px_rgba(1,111,234,0.28)]'
                          : slot.available
                            ? 'border-slate-200 bg-white text-slate-800 hover:border-[#016FEA] hover:bg-[#EFF6FF] hover:text-[#016FEA]'
                            : 'border-slate-100 bg-slate-50 text-slate-400 line-through'
                      }`}
                    >
                      {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
                      {slot.time}
                      {!slot.available && <span className="sr-only"> (booked)</span>}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <p className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Live availability
          {updatedAt && (
            <span className="text-slate-400">
              · updated {updatedAt.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}
            </span>
          )}
        </p>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-1.5 font-semibold text-[#016FEA] hover:text-[#0058C4] disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          Refresh
        </button>
      </div>
      {error && <p className="text-xs text-amber-700">Could not refresh just now. Showing the last known slots.</p>}
      {invalid && !selected && (
        <p role="alert" className="text-xs font-medium text-red-600">
          Please choose a date and a time slot.
        </p>
      )}
    </div>
  );
}
