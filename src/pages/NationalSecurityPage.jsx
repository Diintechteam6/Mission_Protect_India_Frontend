import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Route, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export function NationalSecurityPage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const s = t.security;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(s.eyebrow, s.subtitle);

  const securityImages = [
    '/images/about/thought-nation-first.jpg',
    '/images/home/viksit-defence.jpg',
    '/images/national-security.jpg',
    '/images/home/viksit-isro.jpg',
  ];

  return (
    <div className="bg-[#FFFAF5]">
      {/* Full-Bleed Hero */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[450px]">
        <img
          src="/images/home/viksit-defence.jpg"
          alt={s.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/55 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#096817] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{s.eyebrow}</span>
            </span>
            <h1 className="mt-4 font-heading text-3xl font-black text-white sm:text-5xl">
              {s.title}
            </h1>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
            <p className="mt-4 text-sm font-medium text-stone-200 sm:text-lg">
              {s.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Visual Security Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {s.themes.map((theme, idx) => {
            const img = securityImages[idx % securityImages.length];
            return (
              <div
                key={theme.title}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto({ src: img, title: theme.title })}
                  className="group aspect-[16/9] w-full overflow-hidden bg-stone-100"
                >
                  <img
                    src={img}
                    alt={theme.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="p-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF4EB] px-3 py-1 text-xs font-bold text-[#E86B12]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isHi ? 'राष्ट्रीय संकल्प' : 'National Resolve'}</span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-black text-[#1C1917]">
                    {theme.title}
                  </h2>
                  <p className="mt-2 text-sm text-stone-600">{theme.summary}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expressways & Infrastructure Link Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#1C1917] p-6 text-white shadow-xl sm:p-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E86B12] text-white">
              <Route className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-xl font-bold">
                {isHi ? 'देश के प्रमुख एक्सप्रेसवे एवं राष्ट्रीय राजमार्ग' : 'India’s Major Expressways & Highways'}
              </h2>
              <p className="mt-1 text-xs text-stone-300 sm:text-sm">
                {isHi
                  ? 'बॉर्डर रोड, भारतमामाला परियोजना और आधुनिक कनेक्टिविटी की पूरी जानकारी।'
                  : 'Explore border roads, Bharatmala Pariyojana, and expressway corridors.'}
              </p>
            </div>
          </div>
          <Link
            to="/expressways"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E86B12] px-6 py-3 text-sm font-bold text-white hover:bg-[#D25A08]"
          >
            <span>{isHi ? 'एक्सप्रेसवे देखें' : 'View Expressways'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
