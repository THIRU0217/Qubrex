import type { ReactNode } from 'react';

/** Same field styling as the enquiry form, so both forms look like one site. */
export const FIELD_CLASS = (error?: string) =>
  `w-full px-4 py-3 text-sm rounded-xl border bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#016FEA]/20 focus:border-[#016FEA] transition-colors ${
    error ? 'border-red-400' : 'border-slate-300'
  }`;

export function StepBadge({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#016FEA] to-[#0058C4] text-sm font-bold text-white shadow-[0_6px_16px_rgba(1,111,234,0.3)]"
    >
      {n}
    </span>
  );
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function Field({ id, label, required = false, error, hint, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label} {required && <span className="text-red-600" aria-hidden="true">*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-slate-500">{hint}</p>
      )}
    </div>
  );
}
