import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function MpiEmblem() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M20 3L6 9V19C6 28.2 12 35.6 20 38C28 35.6 34 28.2 34 19V9L20 3Z"
        fill="#0B1F3A"
        stroke="#F28500"
        strokeWidth="2"
      />
      <path d="M12 13H28" stroke="#F28500" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 20H28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 27H28" stroke="#138808" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2.2" fill="#0B1F3A" stroke="#FFFFFF" strokeWidth="1" />
    </svg>
  );
}

const MENU_GROUPS = [
  {
    path: '/',
    children: ['/', '/#pillars', '/#featured', '/join-us', '/modi-ansh'],
  },
  {
    path: '/about',
    children: ['/about', '/about#vision', '/about#objectives', '/privacy-policy'],
  },
  {
    path: '/campaigns',
    children: ['/campaigns', '/campaigns#timeline', '/campaigns#materials', '/media'],
  },
  {
    path: '/modi-ansh',
    children: [
      '/modi-ansh',
      '/modi-ansh#principles',
      '/modi-ansh#future',
      '/first-honouree',
    ],
  },
  { path: '/national-security' },
  { path: '/activities' },
  { path: '/media' },
  {
    path: '/events',
    children: ['/events', '/join-us'],
  },
  {
    path: '/contact',
    children: ['/contact', '/join-us'],
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const { lang, setLang, t } = useLanguage();
  const { pathname, hash } = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm"
    >
      <div className="h-1 w-full bg-gradient-to-r from-saffron-500 via-white to-india-green" />
      <div className="mx-auto flex min-h-[64px] max-w-[1540px] items-center justify-between gap-2 px-3 py-2.5 sm:min-h-[76px] sm:gap-3 sm:px-6 sm:py-3.5">
        {/* Left: Logo + Brand Name */}
        <Link
          to="/"
          className="flex min-w-0 shrink items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500"
        >
          <MpiEmblem />
          <span className="truncate font-heading text-[11px] font-bold tracking-wide text-navy-900 sm:text-sm">
            {t.brandName}
          </span>
        </Link>

        {/* Center: All 9 Menus with Arrow Dropdowns for Internal Sections/Buttons */}
        <nav
          className="hidden flex-1 items-center justify-center gap-0.5 xl:flex"
          aria-label="Primary Navigation"
        >
          {MENU_GROUPS.map((group) => {
            const hasChildren = Boolean(group.children?.length);
            const isGroupActive =
              pathname === group.path ||
              (hasChildren &&
                group.children.some(
                  (c) => c === pathname || c.startsWith(`${pathname}#`)
                ));
            const isOpen = openDropdown === group.path;

            if (!hasChildren) {
              return (
                <NavLink
                  key={group.path}
                  to={group.path}
                  className={({ isActive }) =>
                    `group relative whitespace-nowrap px-2 py-2 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                      isActive
                        ? 'font-semibold text-navy-900'
                        : 'text-slate-600 hover:text-navy-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t.nav[group.path]}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-2 bottom-0.5 h-0.5 origin-left rounded-full bg-saffron-600 transition-transform duration-300 ease-out ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              );
            }

            return (
              <div
                key={group.path}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.path)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div
                  className={`group relative inline-flex items-center gap-0.5 whitespace-nowrap px-2 py-2 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                    isGroupActive
                      ? 'font-semibold text-navy-900'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  <NavLink to={group.path} end={group.path === '/'}>
                    {t.nav[group.path]}
                  </NavLink>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${t.nav[group.path]} submenu`}
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === group.path ? null : group.path
                      )
                    }
                    className="p-0.5"
                  >
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-saffron-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2 bottom-0.5 h-0.5 origin-left rounded-full bg-saffron-600 transition-transform duration-300 ease-out ${
                      isGroupActive || isOpen
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </div>

                {isOpen && (
                  <div className="absolute left-0 top-full z-50 min-w-[240px] pt-1.5">
                    <div className="overflow-hidden rounded-lg border border-navy-700 bg-[#0B1F3A] py-1.5 shadow-xl">
                      {group.children.map((childPath) => {
                        const isChildActive = pathname + hash === childPath;
                        return (
                          <NavLink
                            key={childPath}
                            to={childPath}
                            onClick={() => setOpenDropdown(null)}
                            className={`group/item flex items-center gap-2 py-2 pl-5 pr-4 text-xs transition-all duration-150 hover:pl-6 hover:text-[#E48200] ${
                              isChildActive
                                ? 'pl-6 font-semibold text-[#E48200]'
                                : 'text-white'
                            }`}
                          >
                            <svg
                              viewBox="0 0 12 12"
                              aria-hidden="true"
                              className={`h-2.5 w-2.5 shrink-0 fill-current text-[#E48200] transition-all duration-150 ${
                                isChildActive
                                  ? 'translate-x-0 opacity-100'
                                  : '-translate-x-1 opacity-0 group-hover/item:translate-x-0 group-hover/item:opacity-100'
                              }`}
                            >
                              <path d="M2 1.5L10.5 6L2 10.5V1.5Z" />
                            </svg>
                            <span>{t.nav[childPath]}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Join Us Button */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <div
            className="inline-flex shrink-0 items-center rounded-md border border-slate-300 bg-slate-50 p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded px-2 py-1 whitespace-nowrap transition-colors ${lang === 'en'
                ? 'bg-navy-900 text-white'
                : 'text-slate-700 hover:text-navy-900'
                }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`rounded px-2 py-1 whitespace-nowrap transition-colors ${lang === 'hi'
                ? 'bg-navy-900 text-white'
                : 'text-slate-700 hover:text-navy-900'
                }`}
            >
              हिंदी
            </button>
          </div>

          <Link
            to="/join-us"
            className="shrink-0 whitespace-nowrap rounded-md bg-saffron-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-saffron-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900"
          >
            {t.joinUs}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
          <div
            className="inline-flex items-center rounded-md border border-slate-300 bg-slate-50 p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded px-1.5 py-1 ${lang === 'en' ? 'bg-navy-900 text-white' : 'text-slate-700'
                }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`rounded px-1.5 py-1 ${lang === 'hi' ? 'bg-navy-900 text-white' : 'text-slate-700'
                }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-1.5 text-navy-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with Dropdown Accordions */}
      {mobileOpen && (
        <nav
          className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-5 pt-3 xl:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col space-y-1">
            {MENU_GROUPS.map((group) => {
              if (!group.children) {
                return (
                  <NavLink
                    key={group.path}
                    to={group.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-md px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-navy-900 text-white'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                      }`
                    }
                  >
                    {t.nav[group.path]}
                  </NavLink>
                );
              }
              const expanded = mobileExpanded === group.path;
              return (
                <div key={group.path} className="rounded-md">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === group.path ? null : group.path
                      )
                    }
                    className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-navy-900"
                  >
                    <span>{t.nav[group.path]}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        expanded ? 'rotate-180 text-saffron-600' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="ml-3 space-y-1 border-l-2 border-slate-200 py-1 pl-3">
                      {group.children.map((childPath) => (
                        <NavLink
                          key={childPath}
                          to={childPath}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-navy-900"
                        >
                          {t.nav[childPath]}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/join-us"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-saffron-600 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-saffron-500"
            >
              {t.joinUs}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
