import { MapPin } from 'lucide-react';
import { SERVICE_AREAS } from '../data/serviceAreas';

export default function ServiceAreas() {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-[#016FEA]">Where we serve</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Career courses for learners across Puducherry and nearby towns
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Qubrex welcomes students, graduates and working professionals from Puducherry,
            Cuddalore, Villupuram, Chidambaram and the surrounding region within about 300 km.
            Learn online or attend classes in person in Puducherry.
          </p>
        </div>
        <ul className="mt-8 flex flex-wrap gap-3" aria-label="Towns we serve">
          {SERVICE_AREAS.map((town) => (
            <li
              key={town}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800"
            >
              <MapPin className="w-4 h-4 text-[#016FEA]" aria-hidden="true" />
              {town}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
