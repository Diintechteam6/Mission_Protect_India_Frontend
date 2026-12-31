import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export function ActivitiesPage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const a = t.activities;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(a.eyebrow, a.subtitle);

  const activityPhotos = [
    '/images/about/activity-awareness.jpg',
    '/images/about/activity-community.jpg',
    '/images/about/activity-outreach.jpg',
    '/images/about/activity-education.jpg',
  ];

  const phasePhotos = [
    '/images/campaign/abhiyan-doorstep.jpg',
    '/images/campaign/yojana-helpdesk.jpg',
    '/images/campaign/gatividhi-sabha.jpg',
  ];

  return (
    <div className="bg-[#FFFAF5]">
      {/* Hero Banner */}
      <section className="relative flex min-h-[360px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[430px]">
        <img
          src="/images/gallery/gallery-public.jpg"
          alt={a.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/55 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{a.eyebrow}</span>
            </span>
            <h1 className="mt-4 font-heading text-3xl font-black text-white sm:text-5xl">
              {a.title}
            </h1>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
            <p className="mt-4 text-sm font-medium text-stone-200 sm:text-lg">
              {a.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Visual Activities Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
          {a.pastHeading}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {a.past.map((event, idx) => {
            const img = activityPhotos[idx % activityPhotos.length];
            return (
              <article
                key={event.id}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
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
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-[#1C1917]">{event.title}</h3>
                  <p className="mt-2 text-xs text-stone-600 sm:text-sm">{event.description}</p>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-stone-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#E86B12]" />
                      {event.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#096817]" />
                      {event.location}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Three-Phase Visual Roadmap */}
      <section className="border-t border-orange-200/70 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {t.activitiesExtra.roadmapHeading}
            </h2>
            <Link
              to="/join-us"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E86B12] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D25A08]"
            >
              <span>{isHi ? 'अभियान से जुड़ें' : 'Join Now'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {t.activitiesExtra.phases.map((p, idx) => {
              const img = phasePhotos[idx % phasePhotos.length];
              return (
                <div
                  key={p.phase}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200 bg-[#FFFAF5] shadow-sm"
                >
                  <img
                    src={img}
                    alt={p.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5">
                    <span className="inline-block rounded-full bg-[#E86B12] px-3 py-0.5 text-[11px] font-bold text-white">
                      {p.phase}
                    </span>
                    <h3 className="mt-2.5 font-heading text-lg font-bold text-[#1C1917]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
