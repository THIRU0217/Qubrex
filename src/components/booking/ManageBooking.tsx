import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CalendarClock, CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { BOOKING_PATH } from '../../data/booking';
import {
  cancelBooking,
  fetchBooking,
  formatLongDate,
  rescheduleBooking,
  type BookingSummary,
  type DayInfo,
} from '../../utils/bookingApi';
import SlotPicker, { type SelectedSlot } from './SlotPicker';

interface ManageBookingProps {
  id: string;
  token: string;
}

const ACTIVE = ['Pending', 'Approved'];

const STATUS_STYLE: Record<string, string> = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Approved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-200',
  Completed: 'bg-blue-50 text-blue-800 border-blue-200',
  'No-show': 'bg-slate-100 text-slate-600 border-slate-200',
};

const STATUS_LABEL: Record<string, string> = {
  Pending: 'Awaiting confirmation',
  Approved: 'Confirmed',
};

/** Reschedule or cancel a booking from the private link in the confirmation email. */
export default function ManageBooking({ id, token }: ManageBookingProps) {
  const [booking, setBooking] = useState<BookingSummary | null>(null);
  const [days, setDays] = useState<DayInfo[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [mode, setMode] = useState<'view' | 'reschedule' | 'cancel'>('view');
  const [slot, setSlot] = useState<SelectedSlot | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [reloading, setReloading] = useState(false);

  const load = async () => {
    setReloading(true);
    const result = await fetchBooking(id, token);
    setReloading(false);
    if (result.ok && result.booking) {
      setBooking(result.booking);
      setDays(result.days ?? []);
      setLoadError('');
    } else {
      setLoadError(result.error ?? 'We could not load your booking.');
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, token]);

  const confirmReschedule = async () => {
    if (!slot) return;
    setBusy(true);
    setError('');
    const result = await rescheduleBooking(id, token, slot.date, slot.time);
    setBusy(false);
    if (result.ok && result.booking) {
      setBooking(result.booking);
      setMessage(result.message ?? 'Your session has been moved.');
      setMode('view');
      setSlot(null);
      void load();
      return;
    }
    if (result.days) setDays(result.days);
    setSlot(null);
    setError(result.error ?? 'We could not move your session. Please try again.');
  };

  const confirmCancel = async () => {
    setBusy(true);
    setError('');
    const result = await cancelBooking(id, token);
    setBusy(false);
    if (result.ok && result.booking) {
      setBooking(result.booking);
      setMessage(result.message ?? 'Your booking has been cancelled.');
      setMode('view');
      return;
    }
    setError(result.error ?? 'We could not cancel your booking. Please try again.');
  };

  if (loadError) {
    return (
      <div role="alert" className="rounded-3xl border border-red-200 bg-red-50 p-6 sm:p-8 text-red-900">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div className="space-y-3">
            <p className="font-semibold">{loadError}</p>
            <Link to={BOOKING_PATH} className="inline-block text-sm font-semibold underline underline-offset-2">
              Book a new slot
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white p-8 text-slate-600" aria-busy="true">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Loading your booking…
      </div>
    );
  }

  const active = ACTIVE.includes(booking.status);

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-mono font-medium text-slate-500 tabular-nums">Reference {booking.id}</p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Your consultation, {booking.name.split(' ')[0]}</h2>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLE[booking.status] ?? STATUS_STYLE.Cancelled}`}>
          {STATUS_LABEL[booking.status] ?? booking.status}
        </span>
      </div>

      {message && (
        <div role="status" className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          ['Date', formatLongDate(booking.date)],
          ['Time', `${booking.slot} IST`],
          ['Mode', booking.mode === 'Online' ? 'Online' : 'In person, Puducherry'],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
            <dd className="mt-1 text-sm font-bold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>

      {!active && (
        <div className="space-y-3 rounded-2xl bg-slate-50 p-5 text-sm text-slate-700">
          <p>This booking is {booking.status.toLowerCase()}, so it cannot be changed. You are welcome to book a new time.</p>
          <Link
            to={BOOKING_PATH}
            className="inline-flex items-center rounded-full bg-[#016FEA] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0058C4]"
          >
            Book a new slot
          </Link>
        </div>
      )}

      {active && mode === 'view' && (
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setMode('reschedule');
              setMessage('');
              setError('');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#016FEA] px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(1,111,234,0.24)] transition-colors hover:bg-[#0058C4] cursor-pointer"
          >
            <CalendarClock className="h-4 w-4" aria-hidden="true" /> Reschedule
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('cancel');
              setMessage('');
              setError('');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-red-300 hover:text-red-700 cursor-pointer"
          >
            <XCircle className="h-4 w-4" aria-hidden="true" /> Cancel booking
          </button>
        </div>
      )}

      {active && mode === 'reschedule' && (
        <div className="space-y-5 border-t border-slate-100 pt-6">
          <h3 className="text-lg font-bold tracking-tight text-slate-900">Choose a new time</h3>
          <SlotPicker
            days={days}
            loading={reloading}
            error=""
            updatedAt={null}
            selected={slot}
            onSelect={setSlot}
            onRefresh={() => void load()}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={confirmReschedule}
              disabled={!slot || busy}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#016FEA] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0058C4] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {slot ? `Move to ${formatLongDate(slot.date)}, ${slot.time}` : 'Select a new slot'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('view');
                setSlot(null);
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#EFF6FF] px-6 py-3 text-sm font-semibold text-[#016FEA] transition-colors hover:bg-blue-100/80 cursor-pointer"
            >
              Keep my current time
            </button>
          </div>
        </div>
      )}

      {active && mode === 'cancel' && (
        <div className="space-y-4 rounded-2xl border border-red-200 bg-red-50/60 p-5">
          <p className="text-sm font-semibold text-red-900">Cancel this consultation? Your slot will be released for someone else.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={confirmCancel}
              disabled={busy}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60 cursor-pointer"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Yes, cancel it
            </button>
            <button
              type="button"
              onClick={() => setMode('view')}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-700 border border-slate-300 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              No, keep it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
