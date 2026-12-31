import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Flag,
  HeartHandshake,
  Megaphone,
  MessageSquare,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

const CAMPAIGN_PHOTOS = [
  { src: '/images/campaign/campaign-1.jpg', titleHi: 'तिरंगा यात्रा एवं जन रैली', titleEn: 'Tiranga Yatra & Public Rally' },
  { src: '/images/campaign/campaign-2.jpg', titleHi: 'नारी शक्ति मार्च', titleEn: 'Women Participation March' },
  { src: '/images/campaign/campaign-3.jpg', titleHi: 'राष्ट्रीय एकता तिरंगा मार्च', titleEn: 'National Unity Flag March' },
  { src: '/images/campaign/campaign-4.jpg', titleHi: 'ग्राम एवं जनसंपर्क', titleEn: 'Community Outreach' },
  { src: '/images/campaign/campaign-5.jpg', titleHi: 'जन सहभागिता रैली', titleEn: 'Public Participation Rally' },
];

export function CampaignsPage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const c = t.campaigns;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(
    isHi ? 'अभियान - योजना - गतिविधियाँ' : c.title,
    isHi ? 'सशक्त संगठन, विकसित भारत — जनसंपर्क, जनकल्याण और सेवा अभियान।' : c.subtitle
  );

  const threePillars = [
    {
      badge: isHi ? 'अभियान' : 'Campaigns',
      badgeBg: 'bg-[#E86B12]',
      icon: Megaphone,
      headline: isHi ? 'हर घर तक संदेश, हर व्यक्ति तक विचार' : 'Message to Every Home, Vision to Every Citizen',
      image: '/images/campaign/abhiyan-doorstep.jpg',
    },
    {
      badge: isHi ? 'योजना' : 'Schemes',
      badgeBg: 'bg-[#096817]',
      icon: ClipboardCheck,
      headline: isHi ? 'जनकल्याणकारी योजनाओं का लाभ हर पात्र तक' : 'Welfare Scheme Benefits to Every Eligible Family',
      image: '/images/campaign/yojana-helpdesk.jpg',
    },
    {
      badge: isHi ? 'गतिविधियाँ' : 'Activities',
      badgeBg: 'bg-[#E86B12]',
      icon: Users,
      headline: isHi ? 'जनसंपर्क, सेवा और संगठन को और मजबूत बनाना' : 'Strengthening Outreach, Service & Organization',
      image: '/images/campaign/gatividhi-sabha.jpg',
    },
  ];

  const fivePrograms = [
    {
      title: isHi ? 'जनसंपर्क अभियान' : 'Public Outreach',
      sub: isHi ? 'घर-घर संवाद' : 'Door-to-door connect',
      icon: Users,
      bg: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'सेवा कार्य' : 'Service Drives',
      sub: isHi ? '(रक्तदान, राहत आदि)' : '(Blood donation, relief)',
      icon: HeartHandshake,
      bg: 'bg-[#096817]',
    },
    {
      title: isHi ? 'संगठन विस्तार कार्यक्रम' : 'Organization Growth',
      sub: isHi ? 'बूथ व ग्राम स्तर' : 'Booth & village level',
      icon: Flag,
      bg: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'जागरूकता अभियान' : 'Awareness Drive',
      sub: isHi ? 'शिक्षा व अधिकार' : 'Education & awareness',
      icon: BookOpen,
      bg: 'bg-[#096817]',
    },
    {
      title: isHi ? 'विकास संवाद' : 'Development Dialogue',
      sub: isHi ? '(जन चौपाल)' : '(Jan Chaupal)',
      icon: MessageSquare,
      bg: 'bg-[#E86B12]',
    },
  ];

  return (
    <div className="bg-[#FFFAF5]">
      {/* 1. Full-Bleed Hero Banner: अभियान - योजना - गतिविधियाँ */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[450px]">
        <img
          src="/images/home/leadership-rally.jpg"
          alt={isHi ? 'अभियान - योजना - गतिविधियाँ' : 'Campaigns - Schemes - Activities'}
          className="absolute inset-0 h-full w-full object-cover object-[center_65%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-[#1C1917]/25"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#096817] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'मोदी अंश • जन अभियान' : 'Modi Ansh • Public Drive'}</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-black tracking-tight text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'अभियान - योजना - गतिविधियाँ' : 'Campaigns - Schemes - Activities'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <div className="mt-5 inline-block rounded-full bg-[#E86B12] px-6 py-2 text-sm font-black tracking-wide text-white shadow-md sm:text-lg">
              {isHi ? 'सशक्त संगठन, विकसित भारत' : 'Strong Organization, Viksit Bharat'}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Main Pillars: अभियान | योजना | गतिविधियाँ */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {threePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.badge}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-md"
              >
                <div className="flex flex-col items-center px-5 pt-6 text-center">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-black text-white shadow-sm sm:text-base ${pillar.badgeBg}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{pillar.badge}</span>
                  </span>
                  <p className="mt-4 min-h-[48px] font-heading text-base font-bold leading-snug text-[#1C1917] sm:text-lg">
                    {pillar.headline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({ src: pillar.image, title: `${pillar.badge} — ${pillar.headline}` })
                  }
                  className="group mt-4 aspect-[16/10] w-full overflow-hidden bg-stone-100"
                >
                  <img
                    src={pillar.image}
                    alt={pillar.badge}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* 3. Five Key Program Icons Row */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-orange-200/80 bg-white p-5 shadow-sm sm:grid-cols-3 lg:grid-cols-5 lg:p-6">
          {fivePrograms.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <div
                key={prog.title}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="flex flex-col items-center rounded-2xl bg-[#FFFAF5] p-4 text-center transition-colors hover:bg-[#FFF4EB]"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-sm ${prog.bg}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-3 font-heading text-sm font-black text-[#1C1917]">
                  {prog.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-stone-600">{prog.sub}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Slogan Banner: सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास */}
      <section className="bg-[#096817] py-6 text-white shadow-inner">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <h2 className="font-heading text-xl font-black tracking-wide text-white sm:text-2xl">
            {isHi
              ? 'सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास'
              : 'Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas'}
          </h2>
          <Link
            to="/join-us"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E86B12] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#D25A08]"
          >
            <span>{isHi ? 'अभियान से जुड़ें' : 'Join Campaign'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5. Campaign Photo Gallery (#materials) */}
      <section
        id="materials"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E86B12]">
              {isHi ? 'जमीनी झलकियाँ' : 'Ground Highlights'}
            </span>
            <h2 className="mt-1 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {c.materialsHeading}
            </h2>
          </div>
          <Link
            to="/media"
            className="text-xs font-bold text-[#E86B12] hover:underline sm:text-sm"
          >
            {c.openMediaLink} →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CAMPAIGN_PHOTOS.map((photo, idx) => {
            const title = isHi ? photo.titleHi : photo.titleEn;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedPhoto({ src: photo.src, title })}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="card-3d group relative aspect-[4/3] overflow-hidden rounded-2xl border border-orange-200/80 bg-[#1C1917] text-left shadow-sm"
              >
                <img
                  src={photo.src}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-3 text-xs font-bold text-white">
                  {title}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. Campaign Timeline (#timeline) */}
      <section
        id="timeline"
        className="border-t border-orange-200/70 bg-white py-12 sm:py-14"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-5 w-5 text-[#E86B12]" aria-hidden="true" />
            <h2 className="font-heading text-2xl font-black text-[#1C1917]">
              {c.timelineHeading}
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {c.timelinePlaceholders.map((item) => (
              <div
                key={item.period}
                className="rounded-2xl border border-orange-200/80 bg-[#FFFAF5] p-5"
              >
                <span className="inline-block rounded-full bg-[#E86B12] px-3 py-0.5 text-[11px] font-bold text-white">
                  {item.period}
                </span>
                <h3 className="mt-2.5 font-heading text-base font-bold text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-stone-600 sm:text-sm">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
