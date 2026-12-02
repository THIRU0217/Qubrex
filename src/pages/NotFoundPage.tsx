import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { applySeoMetadata, NOT_FOUND_SEO } from '../utils/seo';

export default function NotFoundPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    applySeoMetadata(NOT_FOUND_SEO);
  }, []);

  return (
    <main className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Page not found</h1>
      <p className="text-base text-slate-600">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#016FEA] hover:bg-[#0058C4] rounded-xl transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>
    </main>
  );
}
