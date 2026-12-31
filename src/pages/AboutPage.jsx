import { CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();
  const a = t.about;

  usePageMeta(a.title, a.subtitle);

  return (
    <div>
      <PageHeader eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />

      <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <section id="objectives" className="scroll-mt-24 rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {a.whoWeAre}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-navy-900/85">
            {a.introParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="mt-6">
            <NoticeBanner title={a.verificationTitle}>
              {a.backgroundPlaceholder}
            </NoticeBanner>
          </div>
        </section>

        <section id="vision" className="grid scroll-mt-24 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-navy-800 bg-navy-900 p-6 text-white sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-saffron-500">
              {a.ourVision}
            </span>
            <h2 className="mt-2 font-heading text-xl font-bold">{a.visionHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90">{a.vision}</p>
          </div>

          <div className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-india-green">
              {a.ourMission}
            </span>
            <h2 className="mt-2 font-heading text-xl font-bold text-navy-900">
              {a.missionHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/85">{a.mission}</p>
          </div>
        </section>

        <section id="objectives" className="scroll-mt-24 rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {a.objectivesHeading}
          </h2>
          <ul className="mt-6 space-y-3.5">
            {a.objectives.map((objective) => (
              <li key={objective} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-india-green"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-navy-900/85 sm:text-base">
                  {objective}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border-l-4 border-saffron-500 bg-saffron-100/50 p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {a.resolveHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-950">
            {a.resolveText}
          </p>
        </section>

        <section data-aos="fade-up">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {t.aboutExtra.valuesHeading}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {t.aboutExtra.values.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border border-navy-900/15 bg-white p-6 shadow-xs"
              >
                <h3 className="font-heading text-lg font-bold text-navy-900">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <FaqAccordion
          title={t.homeExtra.faqTitle}
          items={t.aboutExtra.faqs}
        />
      </div>
    </div>
  );
}
