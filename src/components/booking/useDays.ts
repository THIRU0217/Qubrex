import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchDays, isBookingConfigured, type DayInfo } from '../../utils/bookingApi';

const REFRESH_MS = 45_000;

/** Loads live availability and keeps it fresh while the page is open. */
export function useDays(enabled: boolean) {
  const [days, setDays] = useState<DayInfo[] | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const busy = useRef(false);

  const refresh = useCallback(async () => {
    if (!isBookingConfigured() || busy.current) return;
    busy.current = true;
    setLoading(true);
    const result = await fetchDays();
    busy.current = false;
    setLoading(false);
    if (result.ok && result.days) {
      setDays(result.days);
      setError('');
      setUpdatedAt(new Date());
    } else {
      setError(result.error ?? 'Could not load available slots.');
    }
  }, []);

  /** Replaces the slots with a fresher list the server just sent back. */
  const replace = useCallback((next: DayInfo[]) => {
    setDays(next);
    setError('');
    setUpdatedAt(new Date());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    void refresh();
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void refresh();
    }, REFRESH_MS);
    const onVisible = () => {
      if (document.visibilityState === 'visible') void refresh();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [enabled, refresh]);

  return { days, error, loading, updatedAt, refresh, replace };
}
