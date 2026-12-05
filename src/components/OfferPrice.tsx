import { getOffer, type Course } from '../data/courses';

interface OfferPriceProps {
  course: Course;
  /** Use on navy backgrounds. */
  dark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const OFFER_SIZES = { sm: 'text-base', md: 'text-xl', lg: 'text-3xl sm:text-4xl' };

export default function OfferPrice({ course, dark = false, size = 'sm' }: OfferPriceProps) {
  const { regularFee, percentOff } = getOffer(course);

  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span
        className={`${OFFER_SIZES[size]} font-bold tracking-tight tabular-nums ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        <span className="sr-only">Offer price </span>
        {course.fee}
      </span>
      <s className={`text-sm tabular-nums ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
        <span className="sr-only">Regular price </span>
        {regularFee}
      </s>
      <span
        className={`rounded-full px-2 py-0.5 text-xs font-bold whitespace-nowrap ${
          dark ? 'bg-emerald-400/15 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
        }`}
      >
        {percentOff}% OFF
      </span>
    </span>
  );
}
