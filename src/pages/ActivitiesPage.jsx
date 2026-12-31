import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { useLanguage } from '../context/LanguageContext';

export function ActivitiesPage() {
  const { t } = useLanguage();
  const a = t.activities;

  usePageMeta(a.eyebrow, a.subtitle);

  return (
    <div>
      <PageHeader eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8">
        <NoticeBanner title={a.noticeTitle}>{a.notice}</NoticeBanner>

        <section>
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {a.pastHeading}
          </h2>
          <div className="mt-5 space-y-4">
            {a.past.map((event) => (
              <article
                key={event.id}
                className="rounded-xl border border-dashed border-navy-900/25 bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-saffron-600">
                    {event.type}
                  </span>
                  <span className="text-xs text-navy-900/70">{event.date}</span>
                </div>
                <h3 className="mt-2 font-heading text-lg font-bold text-navy-900">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm text-navy-900/75">{event.description}</p>
                <p className="mt-2 text-xs text-navy-900/70">
                  {a.locationLabel} {event.location}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Three-Phase Strategic Roadmap */}
        <section
          data-aos="fade-up"
          className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {t.activitiesExtra.roadmapHeading}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {t.activitiesExtra.phases.map((p) => (
              <div
                key={p.phase}
                className="rounded-xl border border-navy-900/15 bg-saffron-100/50 p-5"
              >
                <span className="inline-block rounded bg-[#E86B12] px-2.5 py-0.5 text-xs font-bold text-white">
                  {p.phase}
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-navy-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/75 sm:text-sm">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
