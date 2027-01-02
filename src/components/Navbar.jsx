import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function MpiEmblem() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 drop-shadow-xs"
    >
      <path
        d="M20 3L6 9V19C6 28.2 12 35.6 20 38C28 35.6 34 28.2 34 19V9L20 3Z"
        fill="#1C1917"
        stroke="#E86B12"
        strokeWidth="2.2"
      />
      <path d="M12 13H28" stroke="#E86B12" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 20H28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 27H28" stroke="#096817" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2.2" fill="#1C1917" stroke="#FFFFFF" strokeWidth="1" />
    </svg>
  );
}

const MENU_ITEMS = [
  { path: '/' },
  { path: '/about' },
  { path: '/campaigns' },
  { path: '/modi-ansh' },
  { path: '/national-security' },
  { path: '/media' },
  { path: '/privacy-policy', labelHi: 'गोपनीयता नीति', labelEn: 'Privacy Policy' },
  { path: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  function getLabel(item) {
    if (lang === 'hi' && item.labelHi) return item.labelHi;
    if (lang !== 'hi' && item.labelEn) return item.labelEn;
    return t.nav[item.path];
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/95 shadow-xs backdrop-blur-md">
      <div className="h-1 w-full bg-[#E86B12]" aria-hidden="true" />
      <div className="mx-auto flex min-h-[60px] max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:min-h-[78px] sm:gap-3 sm:px-8 sm:py-3 lg:px-10">
        {/* Left: Official Mission Protect India Logo + Brand Name */}
        <Link
          to="/"
          className="group flex min-w-0 shrink items-center gap-1.5 rounded-lg py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B12] sm:gap-2.5"
        >
          <div className="flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden sm:h-14 sm:w-22">
            <img
              src="/images/mpi-logo.png"
              alt={t.brandName}
              className="h-full w-full scale-[1.85] object-contain"
            />
          </div>
          <span className="truncate font-heading text-xs font-black tracking-tight text-[#1C1917] transition-colors group-hover:text-[#E86B12] sm:text-xl">
            {t.brandName}
          </span>
        </Link>

        {/* Center: Flat Main Menu (No Dropdowns) */}
        <nav
          className="hidden flex-1 items-center justify-center gap-0.5 xl:flex"
          aria-label="Primary Navigation"
        >
          {MENU_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `group relative whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-all duration-200 hover:bg-stone-100 hover:text-[#E86B12] ${
                  isActive ? 'text-[#E86B12]' : 'text-stone-700'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{getLabel(item)}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2 bottom-0.5 h-0.5 origin-left rounded-full bg-[#E86B12] transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Language Toggle */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <button
            type="button"
            onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
            aria-label="Toggle language between English and Hindi"
            title={lang === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
            className="relative inline-flex cursor-pointer items-center rounded-full border border-stone-200 bg-stone-100 p-1 text-xs font-bold shadow-2xs transition-colors hover:border-[#E86B12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B12]"
          >
            <span
              className={`flex h-7 w-9 items-center justify-center rounded-full transition-all duration-200 ${
                lang === 'en' ? 'bg-[#E86B12] text-white shadow-sm' : 'text-stone-700'
              }`}
            >
              A
            </span>
            <span
              className={`flex h-7 w-9 items-center justify-center rounded-full transition-all duration-200 ${
                lang === 'hi' ? 'bg-[#E86B12] text-white shadow-sm' : 'text-stone-700'
              }`}
            >
              अ
            </span>
          </button>
        </div>

        {/* Mobile Controls (Language Toggle + Menu Button in Top Navbar) */}
        <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
            aria-label="Toggle language between English and Hindi"
            className="relative inline-flex cursor-pointer items-center rounded-full border border-stone-200 bg-stone-100 p-0.5 text-[10px] font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B12]"
          >
            <span
              className={`flex h-5 w-6 items-center justify-center rounded-full transition-all duration-200 ${
                lang === 'en' ? 'bg-[#E86B12] text-white shadow-xs' : 'text-stone-700'
              }`}
            >
              A
            </span>
            <span
              className={`flex h-5 w-6 items-center justify-center rounded-full transition-all duration-200 ${
                lang === 'hi' ? 'bg-[#E86B12] text-white shadow-xs' : 'text-stone-700'
              }`}
            >
              अ
            </span>
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-stone-200 bg-stone-50 p-1.5 text-[#1C1917] transition-colors hover:border-[#E86B12] hover:bg-orange-50 hover:text-[#E86B12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B12]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Flat Menu (Top-to-Bottom Slide) */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-out xl:hidden ${
          mobileOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <nav
            aria-label="Mobile Navigation"
            aria-hidden={!mobileOpen}
            className={`border-t border-stone-200 bg-white px-4 pb-4 pt-2.5 shadow-lg transition-transform duration-300 ease-out ${
              mobileOpen ? 'translate-y-0' : '-translate-y-3'
            }`}
          >
            <div className="flex flex-col gap-1">
              {MENU_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'border-l-4 border-[#E86B12] bg-orange-50/80 font-bold text-[#E86B12]'
                        : 'text-stone-700 hover:bg-stone-100 hover:text-[#E86B12]'
                    }`
                  }
                >
                  <span>{getLabel(item)}</span>
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
