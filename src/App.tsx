import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import CourseDetailPage from './pages/CourseDetailPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import GuidePage from './pages/GuidePage';
import LandingPage from './pages/LandingPage';
import BookingPage from './pages/BookingPage';
import { GUIDES } from './data/guides';
import { BlogPage, ContactPage, OutcomesPage, ProgramsPage, WhyQubrexPage } from './pages/SectionPages';
import { LANDING_PAGES, REDIRECTS } from './data/landingPages';

// Separate from the router so the build-time prerender can reuse it.
export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/why-qubrex" element={<WhyQubrexPage />} />
          <Route path="/outcomes" element={<OutcomesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/book-consultation" element={<BookingPage />} />
          {LANDING_PAGES.map((page) => (
            <Route key={page.slug} path={`/${page.slug}`} element={<LandingPage page={page} />} />
          ))}
          {GUIDES.map((guide) => (
            <Route key={guide.slug} path={`/${guide.slug}`} element={<GuidePage guide={guide} />} />
          ))}
          {Object.entries(REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
