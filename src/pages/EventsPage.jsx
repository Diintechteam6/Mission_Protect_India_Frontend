import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { useLanguage } from '../context/LanguageContext';

export function EventsPage() {
  const { t } = useLanguage();
  const e = t.events;

  usePageMeta(e.eyebrow, e.subtitle);

  return (
    <div>
      <PageHeader eyebrow={e.eyebrow} title={e.title} subtitle={e.subtitle} />

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8">
        <NoticeBanner title={e.noticeTitle}>{e.notice}</NoticeBanner>

        <section>
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {e.upcomingHeading}
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {e.upcoming.map((event) => (
              <article
                key={event.id}
                className="rounded-xl border border-navy-900/15 bg-white p-6 shadow-xs"
              >
                <span className="inline-block rounded-full bg-india-green-light px-3 py-0.5 text-xs font-semibold text-india-green">
                  {event.type}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm text-navy-900/75">{event.description}</p>
                <div className="mt-4 space-y-1.5 text-xs text-navy-900/70">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{event.date}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{event.location}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Event & Dialogue Formats */}
        <section
          data-aos="fade-up"
          className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {t.eventsExtra.formatsHeading}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {t.eventsExtra.formats.map((fmt) => (
              <div
                key={fmt.title}
                className="rounded-lg border border-navy-900/15 bg-saffron-100/50 p-5"
              >
                <h3 className="font-heading text-base font-bold text-navy-900">
                  {fmt.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/75 sm:text-sm">
                  {fmt.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-xl border border-navy-800 bg-navy-900 p-6 text-white sm:p-8">
          <h2 className="font-heading text-xl font-bold">{e.ctaHeading}</h2>
          <p className="mt-2 text-sm text-white/90">{e.ctaDesc}</p>
          <Link
            to="/join-us"
            className="mt-4 inline-block rounded-md bg-saffron-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-500"
          >
            {e.ctaBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
