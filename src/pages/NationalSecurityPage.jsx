import { ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { useLanguage } from '../context/LanguageContext';

export function NationalSecurityPage() {
  const { t } = useLanguage();
  const s = t.security;

  usePageMeta(s.eyebrow, s.subtitle);

  return (
    <div>
      <PageHeader eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8">
        <NoticeBanner title={s.noticeTitle}>{s.intro}</NoticeBanner>

        <div
          data-aos="fade-up"
          className="overflow-hidden rounded-xl border border-navy-900/15 bg-white shadow-xs"
        >
          <img
            src="/images/national-security.jpg"
            alt="Indian National Flag in front of Parliament House — National Security"
            className="h-48 w-full object-cover object-center sm:h-64 lg:h-72"
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {s.themes.map((theme) => (
            <div
              key={theme.title}
              className="rounded-xl border border-navy-900/15 bg-white p-6 shadow-xs"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E86B12] text-white shadow-xs">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-lg font-bold text-navy-900">
                {theme.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                {theme.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Citizen Security & Civic Awareness Toolkit */}
        <section
          data-aos="fade-up"
          className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {t.securityExtra.toolkitHeading}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {t.securityExtra.toolkit.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-navy-900/15 bg-saffron-100/50 p-5"
              >
                <h3 className="font-heading text-base font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/75 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <FaqAccordion
          title={t.homeExtra.faqTitle}
          items={t.securityExtra.faqs}
        />
      </div>
    </div>
  );
}
