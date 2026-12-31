import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useLanguage } from '../context/LanguageContext';

export function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const { lang } = useLanguage();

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

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFAF5] text-stone-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      {pathname !== '/join-us' && (
        <Link
          to="/join-us"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-5 py-3 text-xs font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#D25A08] sm:text-sm"
        >
          <Shield className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'अभियान से जुड़ें' : 'Join Now'}</span>
        </Link>
      )}
    </div>
  );
}
