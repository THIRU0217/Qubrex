import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { applySeoMetadata, NOT_FOUND_SEO } from '../utils/seo';

export default function NotFoundPage() {
  useEffect(() => {
    applySeoMetadata(NOT_FOUND_SEO);
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Page not found</h1>
        <p className="text-base text-slate-600">The page you are looking for has moved or does not exist.</p>
        <Link to="/" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-xl">
          Back to all courses
        </Link>
      </div>
    </section>
  );
}
