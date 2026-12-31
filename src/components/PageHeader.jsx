import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useLanguage } from '../context/LanguageContext';

export function PageHeader({ eyebrow, title, subtitle }) {
  const { t } = useLanguage();
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-header-stagger', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
      });
      gsap.from('.page-header-bar', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.6,
        delay: 0.2,
        ease: 'power3.out',
      });
    }, headerRef);

    return () => ctx.revert();
  }, [title]);

  return (
    <section
      ref={headerRef}
      className="relative overflow-hidden border-b-4 border-[#096817] bg-gradient-to-r from-[#C85306] via-[#E86B12] to-[#E86B12] text-white"
    >
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8">
        <div className="page-header-stagger mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-orange-100 sm:text-xs">
          <Link to="/" className="hover:text-white">
            {t.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">{eyebrow || title}</span>
        </div>
        <h1 className="page-header-stagger font-heading text-2xl font-bold tracking-tight text-white drop-shadow-xs sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="page-header-stagger mt-2.5 max-w-3xl text-sm leading-relaxed text-orange-50 sm:mt-3 sm:text-base lg:text-lg">
            {subtitle}
          </p>
        )}
        <div className="page-header-bar mt-5 h-1 w-16 rounded-full bg-white sm:mt-6 sm:w-20" />
      </div>
    </section>
  );
}
