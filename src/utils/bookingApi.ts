import { BOOKING_ENDPOINT, type ConsultationMode } from '../data/booking';

export interface SlotInfo {
  time: string;
  available: boolean;
}

export interface DayInfo {
  date: string; // YYYY-MM-DD, India time
  slots: SlotInfo[];
}

export interface BookingSummary {
  id: string;
  name: string;
  date: string;
  slot: string;
  mode: string;
  status: string;
}

export interface BookingPayload {
  name: string;
  phone: string;
  email: string;
  currentStatus: string;
  qualification: string;
  technology: string;
  goals: string;
  date: string;
  slot: string;
  mode: ConsultationMode;
  consent: boolean;
  source: string;
  website: string; // honeypot: real visitors never see or fill this
}

export interface ApiResult {
  ok: boolean;
  error?: string;
  errors?: Record<string, string>;
  code?: string;
  days?: DayInfo[];
  booking?: BookingSummary;
  message?: string;
}

export function isBookingConfigured(): boolean {
  return BOOKING_ENDPOINT.startsWith('https://');
}

const NETWORK_ERROR = 'We could not reach the booking system. Please check your connection and try again.';

async function read(response: Response): Promise<ApiResult> {
  try {
    return (await response.json()) as ApiResult;
  } catch {
    return { ok: false, error: 'Unexpected response from the booking system. Please try again.' };
  }
}

async function get(params: Record<string, string>): Promise<ApiResult> {
  try {
    const query = new URLSearchParams(params).toString();
    return await read(await fetch(`${BOOKING_ENDPOINT}?${query}`));
  } catch {
    return { ok: false, error: NETWORK_ERROR };
  }
}

async function post(body: Record<string, unknown>): Promise<ApiResult> {
  try {
    const response = await fetch(BOOKING_ENDPOINT, {
      method: 'POST',
      // Apps Script cannot answer a CORS preflight, so the JSON is sent as plain text.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
    });
    return await read(response);
  } catch {
    return { ok: false, error: NETWORK_ERROR };
  }
}

export const fetchDays = () => get({ action: 'slots' });
export const fetchBooking = (id: string, token: string) => get({ action: 'booking', id, t: token });
export const createBooking = (payload: BookingPayload) => post({ action: 'book', ...payload });
export const rescheduleBooking = (id: string, token: string, date: string, slot: string) =>
  post({ action: 'reschedule', id, token, date, slot });
export const cancelBooking = (id: string, token: string) => post({ action: 'cancel', id, token });

/* ---- Date and time helpers. Dates are calendar dates in India time, never shifted by the visitor's time zone. ---- */

const parts = (date: string) => {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
};

const fmt = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...options }).format(parts(date));

export const formatLongDate = (date: string) =>
  fmt(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const formatWeekday = (date: string) => fmt(date, { weekday: 'short' });
export const formatDayNumber = (date: string) => fmt(date, { day: 'numeric' });
export const formatMonth = (date: string) => fmt(date, { month: 'short' });

/** "10:00 AM" -> minutes after midnight. */
export function slotMinutes(slot: string): number {
  const m = slot.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
  if (!m) return 0;
  return ((Number(m[1]) % 12) + (m[3] === 'PM' ? 12 : 0)) * 60 + Number(m[2]);
}

export type DayPart = 'Morning' | 'Afternoon' | 'Evening';

export function dayPart(slot: string): DayPart {
  const minutes = slotMinutes(slot);
  if (minutes < 12 * 60) return 'Morning';
  if (minutes < 17 * 60) return 'Afternoon';
  return 'Evening';
}

/** Google Calendar link for the booked session (India time). The session length is a one-hour placeholder. */
export function calendarLink(date: string, slot: string, mode: string): string {
  const start = slotMinutes(slot);
  const stamp = (minutes: number) => {
    const h = String(Math.floor(minutes / 60)).padStart(2, '0');
    const m = String(minutes % 60).padStart(2, '0');
    return `${date.replace(/-/g, '')}T${h}${m}00`;
  };
  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Qubrex career consultation',
    dates: `${stamp(start)}/${stamp(Math.min(start + 60, 24 * 60 - 1))}`,
    ctz: 'Asia/Kolkata',
    details: `One-to-one career consultation with the Qubrex team (${mode}). Change it any time from the link in your confirmation email.`,
    location: mode === 'Online' ? 'Online' : 'Qubrex, Puducherry',
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

/** Marketing source from ad links, e.g. ?utm_source=meta&utm_campaign=career-guidance. */
export function readSource(search: string): string {
  const q = new URLSearchParams(search);
  const bits = ['utm_source', 'utm_medium', 'utm_campaign']
    .map((key) => (q.get(key) ?? '').replace(/[^\w .-]/g, '').slice(0, 40))
    .filter(Boolean);
  return bits.join(' / ');
}
