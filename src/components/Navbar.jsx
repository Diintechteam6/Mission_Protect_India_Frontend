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
      <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:min-h-[78px] sm:px-8 sm:py-3 lg:px-10">
        {/* Left: Logo + Brand Name */}
        <Link
          to="/"
          className="group flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B12]"
        >
          <MpiEmblem />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-heading text-base font-black tracking-tight text-[#1C1917] transition-colors group-hover:text-[#E86B12] sm:text-xl">
              {t.brandName}
            </span>
            <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E86B12]">
              {lang === 'hi' ? 'राष्ट्र प्रथम' : 'Nation First'}
            </span>
          </div>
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

        {/* Mobile Controls (Only Menu Button — Language Toggle lives inside opened menu) */}
        <div className="flex shrink-0 items-center xl:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-2 text-[#1C1917] transition-colors hover:border-[#E86B12] hover:bg-orange-50 hover:text-[#E86B12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B12]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Flat Menu */}
      {mobileOpen && (
        <nav
          className="border-t border-stone-200 bg-white px-4 pb-5 pt-3 shadow-lg xl:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1.5">
            {MENU_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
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

          {/* Language Toggle Inside Opened Mobile Menu */}
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-stone-200 bg-stone-50 px-4 py-2.5">
            <span className="text-xs font-bold text-stone-700">
              {lang === 'hi' ? 'भाषा चुनें (Language)' : 'Language (भाषा)'}
            </span>
            <button
              type="button"
              onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
              aria-label="Toggle language between English and Hindi"
              className="relative inline-flex cursor-pointer items-center rounded-full border border-stone-200 bg-white p-0.5 text-xs font-bold shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86B12]"
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition-all duration-200 ${
                  lang === 'en' ? 'bg-[#E86B12] text-white shadow-xs' : 'text-stone-700'
                }`}
              >
                EN
              </span>
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition-all duration-200 ${
                  lang === 'hi' ? 'bg-[#E86B12] text-white shadow-xs' : 'text-stone-700'
                }`}
              >
                हिन्दी
              </span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
