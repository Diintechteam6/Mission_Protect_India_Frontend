import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';

export function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const { lang } = useLanguage();
  const { content } = useSiteContent();

  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
    AOS.refresh();
  }, [pathname, hash]);

  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-slate-50 text-stone-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      {!isAdminRoute && <Navbar />}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {!isAdminRoute && <Footer />}
      {content.settings.showFloatingJoin && pathname !== '/join-us' && !isAdminRoute && (
        <Link
          to="/join-us"
          className="fixed bottom-3.5 right-3.5 z-40 inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-2 text-[11px] font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#D25A08] sm:bottom-5 sm:right-5 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
        >
          <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'अभियान से जुड़ें' : 'Join Now'}</span>
        </Link>
      )}
    </div>
  );
}
