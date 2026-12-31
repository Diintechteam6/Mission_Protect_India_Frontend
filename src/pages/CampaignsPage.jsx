import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FileText, Image as ImageIcon } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

const CAMPAIGN_PHOTOS = [
  { src: '/images/campaign/campaign-1.jpg', alt: 'Public rally and Tiranga march' },
  { src: '/images/campaign/campaign-2.jpg', alt: 'Women participants in patriotic march' },
  { src: '/images/campaign/campaign-3.jpg', alt: 'Citizens holding long Indian National Flag' },
  { src: '/images/campaign/campaign-4.jpg', alt: 'Public gathering and community outreach' },
  { src: '/images/campaign/campaign-5.jpg', alt: 'Tiranga rally with public participation' },
];

export function CampaignsPage() {
  const { t } = useLanguage();
  const c = t.campaigns;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(c.title, c.subtitle);

  return (
    <div>
      <PageHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:px-8">
        <NoticeBanner variant="disclaimer" title={c.noticeTitle}>
          {c.viewpointNotice}
        </NoticeBanner>

        <section id="timeline" className="scroll-mt-24 rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {c.overviewHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-900/85">
            {c.overview}
          </p>

          <h3 className="mt-6 font-heading text-lg font-bold text-navy-900">
            {c.objectivesHeading}
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-navy-900/85 sm:text-base">
            {c.statedObjectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </section>

        <section id="timeline" className="scroll-mt-24 rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-5 w-5 text-saffron-600" aria-hidden="true" />
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              {c.timelineHeading}
            </h2>
          </div>
          <p className="mt-2 text-sm text-navy-900/75">{c.timelineNote}</p>
          <div className="mt-6 space-y-5 border-l-2 border-navy-800 pl-5">
            {c.timelinePlaceholders.map((item) => (
              <div key={item.period} className="relative">
                <span className="text-xs font-semibold uppercase tracking-wider text-saffron-600">
                  {item.period}
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-navy-900/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="materials"
          data-aos="fade-up"
          className="scroll-mt-24 rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              {c.materialsHeading}
            </h2>
            <Link
              to="/media"
              className="text-sm font-semibold text-navy-900 underline hover:text-saffron-600"
            >
              {c.openMediaLink}
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
            {CAMPAIGN_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="overflow-hidden rounded-lg border border-navy-900/15 bg-saffron-100/50 text-left shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {c.materialsPlaceholders.map((mat, idx) => (
              <div
                key={mat.title}
                className={`rounded-lg border border-dashed border-navy-900/25 bg-saffron-100/50 p-3.5 sm:p-4 ${
                  idx === c.materialsPlaceholders.length - 1 &&
                  c.materialsPlaceholders.length % 2 === 1
                    ? 'col-span-2 lg:col-span-1'
                    : ''
                }`}
              >
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-navy-900/70 sm:text-xs">
                  {idx === 0 ? (
                    <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{mat.type}</span>
                </div>
                <p className="mt-2 text-xs font-semibold text-navy-900 sm:text-sm">
                  {mat.title}
                </p>
                <p className="mt-1 text-[11px] text-navy-900/70 sm:text-xs">
                  {mat.status}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section
          data-aos="fade-up"
          className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-2xl font-bold text-navy-900">
            {t.campaignsExtra.methodologyHeading}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {t.campaignsExtra.methods.map((method) => (
              <div
                key={method.title}
                className="rounded-lg border border-navy-900/15 bg-saffron-100/50 p-5"
              >
                <h3 className="font-heading text-base font-bold text-navy-900">
                  {method.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/75 sm:text-sm">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <LightboxModal
        item={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
