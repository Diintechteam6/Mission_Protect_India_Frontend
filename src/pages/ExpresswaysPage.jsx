import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Route } from 'lucide-react';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { EXPRESSWAYS_DATA } from '../data/expresswaysData';

export function ExpresswaysPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(
    isHi ? 'एक्सप्रेसवे एवं राष्ट्रीय राजमार्ग' : 'Expressways & Highways',
    isHi
      ? 'भारत के प्रमुख एक्सप्रेसवे, राष्ट्रीय राजमार्ग और भारतमामाला परियोजना की पूरी जानकारी।'
      : 'Full details of India’s major expressways, National Highways, and Bharatmala Pariyojana.'
  );

  return (
    <div className="bg-[#FFFAF5]">
      {/* Hero Banner */}
      <section className="relative flex min-h-[340px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[420px]">
        <img
          src="/images/expressways/expressway-1.jpg"
          alt={isHi ? 'भारत के एक्सप्रेसवे' : 'India Expressways'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/55 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <Route className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'विकसित भारत • इंफ्रास्ट्रक्चर' : 'Viksit Bharat • Infrastructure'}</span>
            </span>
            <h1 className="mt-4 font-heading text-3xl font-black text-white sm:text-5xl">
              {isHi
                ? 'भारत के प्रमुख एक्सप्रेसवे एवं राष्ट्रीय राजमार्ग'
                : 'India’s Major Expressways & National Highways'}
            </h1>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
          </div>
        </div>
      </section>

      {/* Full Details of All 9 Expressways & Programs */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPRESSWAYS_DATA.map((item, idx) => {
            const title = isHi ? item.titleHi : item.titleEn;
            const route = isHi ? item.routeHi : item.routeEn;
            const stat = isHi ? item.statHi : item.statEn;
            const summary = isHi ? item.summaryHi : item.summaryEn;
            const highlights = isHi ? item.highlightsHi : item.highlightsEn;

            return (
              <article
                key={item.id}
                id={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
                className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto({ src: item.image, title })}
                  className="group relative aspect-[16/10] w-full overflow-hidden bg-stone-100 text-left"
                >
                  <img
                    src={item.image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#E86B12] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                    {stat}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#096817]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{route}</span>
                  </div>

                  <h2 className="mt-2 font-heading text-xl font-black text-[#1C1917]">
                    {title}
                  </h2>

                  <p className="mt-2 text-sm text-stone-600">{summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-xs leading-relaxed text-stone-700">
                    {highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#096817]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E86B12] text-white">
              <Route className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-lg font-bold text-[#1C1917]">
                {isHi ? 'विकसित भारत की रफ़्तार' : 'Driving Viksit Bharat Forward'}
              </h3>
              <p className="text-xs text-stone-600 sm:text-sm">
                {isHi
                  ? 'अभियान से जुड़ें या होमपेज पर वापस जाएँ।'
                  : 'Join the movement or return to the home page.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold text-[#1C1917] hover:border-[#E86B12] hover:text-[#E86B12]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{isHi ? 'मुख्य पृष्ठ' : 'Back to Home'}</span>
            </Link>
            <Link
              to="/join-us"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E86B12] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#D25A08]"
            >
              <span>{isHi ? 'अभियान से जुड़ें' : 'Join Us'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
