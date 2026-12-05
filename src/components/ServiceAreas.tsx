import { MapPin } from 'lucide-react';
import { SERVICE_AREAS } from '../data/serviceAreas';

export default function ServiceAreas() {
  return (
    <section className="bg-white px-3 sm:px-4 pt-8">
      <div className="rounded-[1.75rem] sm:rounded-[2.5rem] bg-ink py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-brand-light">Where we serve</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Career courses for learners across Puducherry and nearby towns
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Qubrex welcomes students, graduates and working professionals from Puducherry,
            Cuddalore, Villupuram, Chidambaram and the surrounding region within about 300 km.
            Learn online or attend classes in person in Puducherry.
          </p>
        </div>
        <ul className="mt-8 flex flex-wrap gap-3" aria-label="Towns we serve">
          {SERVICE_AREAS.map((town) => (
            <li
              key={town}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white"
            >
              <MapPin className="w-4 h-4 text-brand-light" aria-hidden="true" />
              {town}
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}
