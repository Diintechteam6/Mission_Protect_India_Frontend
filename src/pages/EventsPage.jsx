import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Sparkles } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export function EventsPage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const e = t.events;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(e.eyebrow, e.subtitle);

  const eventImages = [
    '/images/gallery/gallery-events.jpg',
    '/images/campaign/gatividhi-sabha.jpg',
  ];

  const formatImages = [
    '/images/campaign/campaign-1.jpg',
    '/images/campaign/campaign-4.jpg',
    '/images/about/activity-outreach.jpg',
  ];

  return (
    <div className="bg-[#FFFAF5]">
      {/* Hero Banner */}
      <section className="relative flex min-h-[360px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[430px]">
        <img
          src="/images/gallery/gallery-events.jpg"
          alt={e.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/55 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#096817] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{e.eyebrow}</span>
            </span>
            <h1 className="mt-4 font-heading text-3xl font-black text-white sm:text-5xl">
              {e.title}
            </h1>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
            <p className="mt-4 text-sm font-medium text-stone-200 sm:text-lg">
              {e.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
          {e.upcomingHeading}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {e.upcoming.map((event, idx) => {
            const img = eventImages[idx % eventImages.length];
            return (
              <article
                key={event.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto({ src: img, title: event.title })}
                  className="group relative aspect-[16/9] w-full overflow-hidden bg-stone-100"
                >
                  <img
                    src={img}
                    alt={event.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#096817] px-3 py-1 text-[11px] font-bold text-white">
                    {event.type}
                  </span>
                </button>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-[#1C1917]">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">{event.description}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-stone-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#E86B12]" aria-hidden="true" />
                      <span>{event.date}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#096817]" aria-hidden="true" />
                      <span>{event.location}</span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Event Formats */}
        <div className="mt-12">
          <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
            {t.eventsExtra.formatsHeading}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {t.eventsExtra.formats.map((fmt, idx) => (
              <div
                key={fmt.title}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="card-3d overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-sm"
              >
                <img
                  src={formatImages[idx % formatImages.length]}
                  alt={fmt.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-[#1C1917]">{fmt.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {fmt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#1C1917] p-6 text-white shadow-xl sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-xl font-bold sm:text-2xl">{e.ctaHeading}</h2>
            <p className="mt-1 text-sm text-stone-300">{e.ctaDesc}</p>
          </div>
          <Link
            to="/join-us"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E86B12] px-6 py-3 text-sm font-bold text-white hover:bg-[#D25A08]"
          >
            <span>{e.ctaBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
