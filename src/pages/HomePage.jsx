import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Award, Flag, Shield, Users } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { FaqAccordion } from '../components/FaqAccordion';

export function HomePage() {
  const { lang, t } = useLanguage();
  const heroRef = useRef(null);

  usePageMeta(t.nav['/'], t.home.description);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-bg-img', {
        scale: 1.07,
        duration: 1.4,
        ease: 'power2.out',
      });
      gsap.from('.hero-animate', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const pillarIcons = [Shield, Flag, Users];

  return (
    <div>
      {/* Hero Section (Modern Professional Designer Layout + GSAP) */}
      <section
        ref={heroRef}
        className="relative flex items-center overflow-hidden bg-[#061326] text-white sm:min-h-[78vh]"
      >
        <img
          src="/images/hero-red-fort.jpg"
          alt=""
          aria-hidden="true"
          className="hero-bg-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061326]/85 via-transparent to-[#061326]/30"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-24 lg:px-8">
          {/* Editorial Headline & Modern Glass/Gradient CTAs */}
          <div className="max-w-2xl">
            <div className="hero-animate inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md sm:rounded-full sm:px-4 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#E48200] shadow-[0_0_8px_#E48200]" aria-hidden="true" />
              <span className="uppercase">{t.home.eyebrow}</span>
              <span className="hidden text-white/40 sm:inline" aria-hidden="true">|</span>
              <span className="text-[#FDBA74]">{t.home.subTagline}</span>
            </div>

            <h1 className="hero-animate mt-5 font-heading text-2xl font-black leading-[1.2] tracking-tight text-white drop-shadow-md sm:mt-6 sm:text-5xl sm:leading-[1.14] lg:text-[3.35rem]">
              {t.home.title}
            </h1>

            <div className="hero-animate mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#E48200] via-white to-[#138808] sm:mt-5 sm:w-24" />

            <p className="hero-animate mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
              {t.home.description}
            </p>

            {/* Clean 3-Chip Frosted-Glass Design Strip */}
            <div className="hero-animate mt-6 grid max-w-2xl grid-cols-3 gap-1.5 sm:mt-8 sm:gap-3">
              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 p-2 text-center backdrop-blur-md sm:flex-row sm:gap-3 sm:px-4 sm:py-3 sm:text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E48200] text-white sm:h-9 sm:w-9">
                  <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold leading-tight text-white sm:text-xs">
                    {lang === 'hi' ? 'सुरक्षा एवं एकता' : 'Security & Unity'}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight text-slate-300 sm:text-[11px]">
                    {lang === 'hi' ? 'राष्ट्र प्रथम संकल्प' : 'Nation First Vision'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 p-2 text-center backdrop-blur-md sm:flex-row sm:gap-3 sm:px-4 sm:py-3 sm:text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#0B1F3A] sm:h-9 sm:w-9">
                  <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold leading-tight text-white sm:text-xs">
                    {lang === 'hi' ? 'मोदी अंश' : 'Modi Ansh'}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight text-slate-300 sm:text-[11px]">
                    {lang === 'hi' ? '7 मूल सिद्धांत' : '7 Core Principles'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 p-2 text-center backdrop-blur-md sm:flex-row sm:gap-3 sm:px-4 sm:py-3 sm:text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#138808] text-white sm:h-9 sm:w-9">
                  <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold leading-tight text-white sm:text-xs">
                    {lang === 'hi' ? 'जन सहभागिता' : 'Civic Outreach'}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-tight text-slate-300 sm:text-[11px]">
                    {lang === 'hi' ? 'अखिल भारतीय पहल' : 'Pan-India Dialogue'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Mission Pillars (AOS) */}
      <section id="pillars" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-aos="fade-up">
          <h2 className="font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
            {t.home.pillarsHeading}
          </h2>
          <p className="mt-2 text-slate-600">{t.home.pillarsSubheading}</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {t.home.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <div
                key={pillar.title}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1F3A] text-white shadow-xs">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Campaign & Modi Ansh (AOS) */}
      <section id="featured" className="scroll-mt-24 border-y border-slate-200 bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:gap-8 lg:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7"
          >
            <div>
              <span className="inline-block rounded-full bg-saffron-100 px-3 py-1 text-xs font-semibold text-saffron-600">
                {t.home.featuredCampaign.badge}
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-navy-900">
                {t.home.featuredCampaign.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {t.home.featuredCampaign.description}
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/campaigns"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-saffron-600"
              >
                {t.home.featuredCampaign.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="120"
            className="flex flex-col justify-between rounded-xl border border-navy-800 bg-navy-900 p-5 text-white sm:p-7"
          >
            <div>
              <span className="inline-block rounded-full bg-navy-800 px-3 py-1 text-xs font-semibold text-saffron-500">
                {t.home.modiAnshSummary.badge}
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-white">
                {t.home.modiAnshSummary.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {t.home.modiAnshSummary.description}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                to="/modi-ansh"
                className="inline-flex items-center gap-2 text-sm font-semibold text-saffron-500 hover:text-white"
              >
                {t.home.modiAnshSummary.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/first-honouree"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
              >
                <Award className="h-4 w-4 text-saffron-500" aria-hidden="true" />
                {t.home.modiAnshSummary.honoureeLink}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Activities & Media Highlights (AOS) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4"
        >
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
              {t.home.activitiesHeading}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {t.home.activitiesSubheading}
            </p>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-saffron-600"
          >
            {t.home.activitiesLink}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
          {t.events.upcoming.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="shrink-0 whitespace-nowrap rounded-full bg-india-green-light px-2.5 py-0.5 uppercase tracking-wider text-india-green">
                  {item.type}
                </span>
                <span className="text-slate-500">{item.date}</span>
              </div>
              <h3 className="mt-3 font-heading text-base font-bold text-navy-900 sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.description}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {t.home.venueLabel} {item.location}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Citizen Engagement Pathway (AOS) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-aos="fade-up">
          <h2 className="font-heading text-2xl font-bold text-navy-900 sm:text-3xl">
            {t.homeExtra.pathwayHeading}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {t.homeExtra.pathwaySubheading}
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {t.homeExtra.pathways.map((item, idx) => (
            <div
              key={item.step}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <span className="inline-block rounded-md bg-[#0B1F3A] px-2.5 py-1 text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
              <Link
                to={item.link}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-600 hover:text-navy-900"
              >
                <span>{item.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <FaqAccordion
          title={t.homeExtra.faqTitle}
          subtitle={t.homeExtra.faqSubtitle}
          items={t.homeExtra.faqs}
        />
      </section>

      {/* Bottom CTA (AOS) */}
      <section className="border-t border-slate-200 bg-slate-100 py-14">
        <div
          data-aos="fade-up"
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8"
        >
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              {t.home.engageHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {t.home.engageDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/join-us"
              className="rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              {t.home.joinBtn}
            </Link>
            <Link
              to="/contact"
              className="rounded-md border border-navy-900 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
            >
              {t.home.contactBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
