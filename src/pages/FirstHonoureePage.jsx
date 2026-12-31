import { ExternalLink } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { useLanguage } from '../context/LanguageContext';

export function FirstHonoureePage() {
  const { t } = useLanguage();
  const h = t.honouree;

  usePageMeta(h.eyebrow, h.recognitionTitle);

  return (
    <div>
      <PageHeader
        eyebrow={h.eyebrow}
        title={h.name}
        subtitle={h.recognitionTitle}
      />

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <NoticeBanner variant="disclaimer" title={h.decisionTitle}>
          {h.mpiDecisionLabel}
        </NoticeBanner>

        {/* Visually distinct MPI Viewpoint block */}
        <section
          data-aos="fade-up"
          className="rounded-xl border-l-4 border-saffron-500 bg-saffron-100/50 p-6 sm:p-8"
        >
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
            <img
              src="/images/amit-shah.jpg"
              alt="Shri Amit Shah — Modi Ansh First Honouree"
              className="h-28 w-28 shrink-0 rounded-xl border border-saffron-500/40 bg-white object-cover object-top shadow-sm sm:h-36 sm:w-36"
            />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
                {h.perspectiveEyebrow}
              </span>
              <h2 className="mt-2 font-heading text-xl font-bold text-navy-900">
                {h.perspectiveHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-950 sm:text-base">
                {h.mpiRationale}
              </p>
            </div>
          </div>
        </section>

        {/* Visually distinct Factual Public Record block */}
        <section className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <span className="text-xs font-bold uppercase tracking-wider text-india-green">
            {h.factualEyebrow}
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900">
            {h.factualHeading}
          </h2>
          <p className="mt-2 text-sm text-navy-900/75">{h.factualSubheading}</p>

          <div className="mt-6 space-y-5">
            {h.factualHighlights.map((item) => (
              <article
                key={item.topic}
                className="rounded-lg border border-navy-900/15 bg-saffron-100/50 p-5"
              >
                <h3 className="font-heading text-lg font-bold text-navy-900">
                  {item.topic}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/85">
                  {item.summary}
                </p>
                <div className="mt-3">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800 underline hover:text-saffron-600"
                  >
                    {h.sourcePrefix} {item.sourceLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Transparency Comparison Matrix */}
        <section
          data-aos="fade-up"
          className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
            {t.honoureeExtra.comparisonHeading}
          </h2>
          <div className="mt-5 space-y-4">
            {t.honoureeExtra.rows.map((row) => (
              <div
                key={row.aspect}
                className="grid gap-4 rounded-lg border border-navy-900/15 bg-saffron-100/50 p-4 md:grid-cols-3"
              >
                <p className="text-sm font-bold text-navy-900">{row.aspect}</p>
                <p className="text-xs leading-relaxed text-navy-900/85 sm:text-sm">
                  <span className="font-semibold text-india-green">Record: </span>
                  {row.factual}
                </p>
                <p className="text-xs leading-relaxed text-navy-900/85 sm:text-sm">
                  <span className="font-semibold text-saffron-600">MPI View: </span>
                  {row.viewpoint}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
