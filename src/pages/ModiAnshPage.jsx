import { Link } from 'react-router-dom';
import { Award, Compass } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { useLanguage } from '../context/LanguageContext';

export function ModiAnshPage() {
  const { t } = useLanguage();
  const m = t.modiAnsh;

  usePageMeta(m.title, m.tagline);

  return (
    <div>
      <PageHeader eyebrow={m.eyebrow} title={m.title} subtitle={m.tagline} />

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8">
        <NoticeBanner variant="disclaimer" title={m.disclaimerTitle}>
          {m.officialDisclaimer}
        </NoticeBanner>

        <div
          data-aos="fade-up"
          className="overflow-hidden rounded-xl border border-navy-900/15 bg-white shadow-xs"
        >
          <img
            src="/images/modi-ansh-parliament.jpg"
            alt="Parliament House of India with the Indian National Flag — Modi Ansh"
            className="h-48 w-full object-cover object-center sm:h-64 lg:h-80"
          />
        </div>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-navy-900">
              {m.responsibilityHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/85">
              {m.responsibilityCopy}
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-saffron-500 bg-saffron-100/50 p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-navy-900">
              {m.leadershipHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-950">
              {m.leadershipCopy}
            </p>
          </div>
        </section>

        <section id="future" className="scroll-mt-24 rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {m.overviewHeading}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-navy-900/85">
            {m.conceptCopy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-4 text-xs font-medium italic text-navy-900/70">
            {m.perspectiveNote}
          </p>
        </section>

        <section id="principles" className="scroll-mt-24">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {m.principlesHeading}
          </h2>
          <p className="mt-2 text-sm text-navy-900/75">{m.principlesSubheading}</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {m.sevenPrinciples.map((principle, idx) => (
              <div
                key={principle.number}
                data-aos="fade-up"
                data-aos-delay={(idx % 2) * 100}
                className="rounded-xl border border-navy-900/15 bg-white p-6 shadow-xs"
              >
                <span className="inline-block rounded-md bg-navy-900 px-2.5 py-1 text-xs font-bold text-white">
                  {m.principleLabel} {principle.number}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-navy-900">
              {m.responsibilityHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/85">
              {m.responsibilityCopy}
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-saffron-500 bg-saffron-100/50 p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-navy-900">
              {m.leadershipHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-950">
              {m.leadershipCopy}
            </p>
          </div>
        </section>

        <section id="future" className="scroll-mt-24 rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-india-green" aria-hidden="true" />
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              {m.futureHeading}
            </h2>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-navy-900/85 sm:text-base">
            {m.futureDirection.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-6">
            <NoticeBanner variant="green" title={m.evaluationTitle}>
              {m.evaluationNotice}
            </NoticeBanner>
          </div>
          <div className="mt-6">
            <Link
              to="/first-honouree"
              className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <Award className="h-4 w-4 text-white" aria-hidden="true" />
              {m.honoureeBtn}
            </Link>
          </div>
        </section>

        <section data-aos="fade-up" className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {t.modiAnshExtra.criteriaHeading}
          </h2>
          <p className="mt-2 text-sm text-navy-900/75">
            {t.modiAnshExtra.criteriaSubheading}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {t.modiAnshExtra.criteria.map((c) => (
              <div
                key={c.step}
                className="rounded-lg border border-navy-900/15 bg-saffron-100/50 p-5"
              >
                <span className="inline-block rounded bg-[#E86B12] px-2.5 py-0.5 text-xs font-bold text-white">
                  {c.step}
                </span>
                <h3 className="mt-2.5 font-heading text-base font-bold text-navy-900">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-navy-900/75 sm:text-sm">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <FaqAccordion
          title={t.homeExtra.faqTitle}
          items={t.modiAnshExtra.faqs}
        />
      </div>
    </div>
  );
}
