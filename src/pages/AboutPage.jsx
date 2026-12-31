import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Flag,
  HeartHandshake,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { LightboxModal } from '../components/LightboxModal';

export function AboutPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(
    isHi ? 'हमारे बारे में' : 'About Us',
    isHi
      ? 'मोदी अंश — राष्ट्र प्रथम | सुरक्षा सर्वोपरि। राष्ट्रीय एकता, विकास और जन-जागरूकता की पहल।'
      : 'Modi Ansh — Nation First | Security Supreme. An initiative for unity, development, and civic awareness.'
  );

  const thoughts = [
    {
      title: isHi ? 'राष्ट्र प्रथम' : 'Nation First',
      sub: isHi ? 'देश की सुरक्षा और सम्मान सर्वोपरि' : 'National security & pride above all',
      image: '/images/about/thought-nation-first.jpg',
      badgeColor: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'विकसित भारत' : 'Viksit Bharat',
      sub: isHi ? 'आधुनिक आधारभूत ढाँचा और तेज प्रगति' : 'Modern infrastructure & rapid growth',
      image: '/images/about/thought-viksit.jpg',
      badgeColor: 'bg-[#096817]',
    },
    {
      title: isHi ? 'आत्मनिर्भर भारत' : 'Aatmanirbhar Bharat',
      sub: isHi ? 'सशक्त किसान, युवा और स्वदेशी निर्माण' : 'Empowered farmers, youth & self-reliance',
      image: '/images/about/thought-aatmanirbhar.jpg',
      badgeColor: 'bg-[#E86B12]',
    },
  ];

  const visionPoints = [
    isHi ? 'सुरक्षित, सशक्त और एकजुट भारत का निर्माण' : 'Building a secure, strong, and united India',
    isHi ? 'गाँव और शहर के बीच विकास की खाई को पाटना' : 'Bridging the rural-urban development divide',
    isHi ? 'हर नागरिक को शिक्षा, स्वास्थ्य और सम्मान' : 'Education, healthcare, and dignity for every citizen',
    isHi ? 'आधुनिक तकनीक और स्वदेशी शक्ति से वैश्विक नेतृत्व' : 'Global leadership powered by technology & self-reliance',
  ];

  const missions = [
    {
      title: isHi ? 'राष्ट्रीय जागरूकता' : 'National Awareness',
      sub: isHi ? 'राष्ट्रहित और नागरिक कर्तव्यों का प्रसार' : 'Spreading civic duty & national pride',
      image: '/images/about/mission-awareness.jpg',
      accent: 'border-l-[#E86B12]',
    },
    {
      title: isHi ? 'सामाजिक विकास' : 'Social Development',
      sub: isHi ? 'हर वर्ग और हर गाँव का समग्र उत्थान' : 'Inclusive upliftment for every community',
      image: '/images/about/mission-social.jpg',
      accent: 'border-l-[#096817]',
    },
    {
      title: isHi ? 'युवा भागीदारी' : 'Youth Participation',
      sub: isHi ? 'राष्ट्र निर्माण में युवाओं की सक्रिय भूमिका' : 'Active youth leadership in nation building',
      image: '/images/about/mission-youth.jpg',
      accent: 'border-l-[#096817]',
    },
    {
      title: isHi ? 'शिक्षा एवं तकनीक' : 'Education & Tech',
      sub: isHi ? 'डिजिटल कौशल और आधुनिक शिक्षा का विस्तार' : 'Expanding digital skills & modern learning',
      image: '/images/about/mission-education.jpg',
      accent: 'border-l-[#E86B12]',
    },
  ];

  const coreValues = [
    {
      title: isHi ? 'देशभक्ति' : 'Patriotism',
      sub: isHi ? 'राष्ट्र के प्रति समर्पण' : 'Dedication to the nation',
      icon: Flag,
      bg: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'ईमानदारी' : 'Integrity',
      sub: isHi ? 'सत्य और पारदर्शिता' : 'Truth and transparency',
      icon: CheckCircle2,
      bg: 'bg-[#096817]',
    },
    {
      title: isHi ? 'अनुशासन' : 'Discipline',
      sub: isHi ? 'कर्तव्यनिष्ठा और संकल्प' : 'Commitment and order',
      icon: Shield,
      bg: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'सेवा भावना' : 'Spirit of Service',
      sub: isHi ? 'समाज के प्रति निस्वार्थ सेवा' : 'Selfless service to society',
      icon: HeartHandshake,
      bg: 'bg-[#096817]',
    },
    {
      title: isHi ? 'एकता' : 'Unity',
      sub: isHi ? 'सबका साथ, सबका विश्वास' : 'Together in harmony',
      icon: Users,
      bg: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'विकास' : 'Progress',
      sub: isHi ? 'निरंतर प्रगति और नवाचार' : 'Continuous growth & innovation',
      icon: TrendingUp,
      bg: 'bg-[#096817]',
    },
  ];

  const activities = [
    {
      tag: isHi ? 'जागरूकता अभियान' : 'Awareness Programme',
      title: isHi ? 'स्वच्छता एवं जन-जागरूकता' : 'Cleanliness & Public Awareness',
      src: '/images/about/activity-awareness.jpg',
    },
    {
      tag: isHi ? 'सामुदायिक गतिविधियाँ' : 'Community Activity',
      title: isHi ? 'मातृशक्ति एवं ग्राम सहभागिता' : 'Women Empowerment & Community',
      src: '/images/about/activity-community.jpg',
    },
    {
      tag: isHi ? 'जन-संवाद' : 'Village Outreach',
      title: isHi ? 'ग्रामीण जागरूकता संवाद' : 'Rural Awareness Dialogue',
      src: '/images/about/activity-outreach.jpg',
    },
    {
      tag: isHi ? 'शिक्षा पहल' : 'Education Drive',
      title: isHi ? 'बाल शिक्षा एवं साक्षरता' : 'School Education & Literacy',
      src: '/images/about/activity-education.jpg',
    },
  ];

  return (
    <div className="bg-[#FFFAF5]">
      {/* 1. Clean Left-Aligned Full-Bleed Hero */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[450px]">
        <img
          src="/images/hero-red-fort.jpg"
          alt={isHi ? 'लाल किला और भारतीय तिरंगा' : 'Red Fort and Indian Flag'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/92 via-[#1C1917]/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/75 via-transparent to-[#1C1917]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold tracking-wider text-white shadow-md">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'मोदी अंश • परिचय' : 'Modi Ansh • About Us'}</span>
            </span>

            <h1 className="mt-4 font-heading text-4xl font-black tracking-tight text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'हमारे बारे में' : 'About Us'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="mt-4 text-base font-bold tracking-wide text-orange-100 sm:text-xl">
              {isHi ? 'राष्ट्र प्रथम | सुरक्षा सर्वोपरि' : 'Nation First | Security Supreme'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Modi Ansh Introduction (Overlapping Magazine Card) */}
      <section
        id="objectives"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div
            data-aos="fade-up"
            className="rounded-3xl border border-orange-200/80 bg-white p-6 shadow-lg sm:p-8 lg:col-span-6"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'हमारा परिचय' : 'Who We Are'}</span>
            </span>

            <h2 className="mt-3 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {isHi
                ? 'मोदी अंश — राष्ट्र निर्माण और जन-सेवा का संकल्प'
                : 'Modi Ansh — A Pledge for Nation Building'}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              {isHi
                ? 'मोदी अंश एक सामाजिक और वैचारिक पहल है, जिसका उद्देश्य राष्ट्रीय एकता, विकास और नागरिक जागरूकता को हर गाँव व हर व्यक्ति तक पहुँचाना है।'
                : 'Modi Ansh is a civic and ideological initiative dedicated to taking national unity, development, and awareness to every village and citizen.'}
            </p>

            <div className="mt-5 grid gap-2.5 text-sm font-semibold text-[#1C1917]">
              <div className="flex items-center gap-2.5 rounded-xl bg-[#FFFAF5] px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'राष्ट्र प्रथम और राष्ट्रीय सुरक्षा के प्रति जागरूकता'
                    : 'Promoting Nation First and national security awareness'}
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-[#FFFAF5] px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'जन-कल्याणकारी योजनाओं व विकास की जानकारी'
                    : 'Sharing public welfare schemes & development milestones'}
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-[#FFFAF5] px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'युवाओं, महिलाओं और ग्रामीण समाज की सक्रिय भागीदारी'
                    : 'Engaging youth, women, and rural communities'}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Link
                to="/modi-ansh"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E86B12] px-6 py-3 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#D25A08]"
              >
                <span>{isHi ? 'और जानें' : 'Know More'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div data-aos="fade-up" className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border-4 border-white shadow-xl">
              <img
                src="/images/about/intro-modi.jpg"
                alt={isHi ? 'मोदी अंश — जन-जन का साथ' : 'Modi Ansh — Public Connect'}
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. हमारी सोच और उद्देश्य (1 Large Left + 2 Horizontal Split Right) */}
      <section className="border-y border-orange-200/70 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'हमारी दिशा' : 'Our Direction'}</span>
              </span>
              <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'हमारी सोच और उद्देश्य' : 'Our Thought & Objectives'}
              </h2>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left Tall Spotlight Card */}
            <button
              type="button"
              onClick={() => setSelectedPhoto({ src: thoughts[0].image, title: thoughts[0].title })}
              data-aos="fade-up"
              className="card-3d group relative aspect-[4/3] overflow-hidden rounded-3xl border border-orange-200/80 bg-[#1C1917] text-left shadow-lg lg:col-span-6 lg:aspect-auto lg:min-h-[380px]"
            >
              <img
                src={thoughts[0].image}
                alt={thoughts[0].title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="inline-block rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold">
                  {thoughts[0].title}
                </span>
                <p className="mt-2 text-base font-semibold text-stone-100 sm:text-lg">
                  {thoughts[0].sub}
                </p>
              </div>
            </button>

            {/* Right 2 Horizontal Split Cards */}
            <div className="grid gap-5 lg:col-span-6">
              {thoughts.slice(1).map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: item.image, title: item.title })}
                  data-aos="fade-up"
                  data-aos-delay={(idx + 1) * 80}
                  className="card-3d group grid overflow-hidden rounded-3xl border border-orange-200/80 bg-[#FFFAF5] text-left shadow-md sm:grid-cols-12"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-stone-100 sm:col-span-6 sm:aspect-auto sm:min-h-[180px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:col-span-6">
                    <span
                      className={`inline-block w-fit rounded-full px-3 py-0.5 text-[11px] font-bold text-white ${item.badgeColor}`}
                    >
                      {item.title}
                    </span>
                    <p className="mt-2.5 text-sm font-bold text-[#1C1917] sm:text-base">
                      {item.sub}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. हमारा विजन (Full-Width Dark Charcoal Spotlight + 2x2 Glass Grid) */}
      <section
        id="vision"
        className="relative scroll-mt-24 overflow-hidden bg-[#1C1917] py-14 text-white sm:py-18"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div data-aos="zoom-in" className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/about/vision-india.jpg',
                  title: isHi ? 'हमारा विजन — विकसित भारत' : 'Our Vision — Viksit Bharat',
                })
              }
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-white/20 shadow-2xl"
            >
              <img
                src="/images/about/vision-india.jpg"
                alt={isHi ? 'विकसित भारत का आधुनिक बुनियादी ढाँचा' : 'Modern India Infrastructure'}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-[#096817] px-4 py-1 text-xs font-bold text-white">
                {isHi ? 'तेज गति, मजबूत भारत' : 'Fast Growth, Strong India'}
              </span>
            </button>
          </div>

          <div data-aos="fade-up" className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'भविष्य की राह' : 'Future Outlook'}</span>
            </span>
            <h2 className="mt-3 font-heading text-2xl font-black text-white sm:text-4xl">
              {isHi ? 'हमारा विजन' : 'Our Vision'}
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {visionPoints.map((point, idx) => (
                <div
                  key={point}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#E86B12] text-xs font-black text-white">
                    0{idx + 1}
                  </span>
                  <p className="mt-2.5 text-sm font-semibold leading-snug text-stone-100">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. हमारा मिशन (2x2 Horizontal Split Mosaic) */}
      <section className="border-b border-orange-200/70 bg-[#FFF4EB] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12] shadow-2xs">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'कार्य क्षेत्र' : 'Key Focus Areas'}</span>
              </span>
              <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'हमारा मिशन' : 'Our Mission'}
              </h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {missions.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelectedPhoto({ src: item.image, title: item.title })}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className={`card-3d group flex overflow-hidden rounded-3xl border border-orange-200 border-l-4 ${item.accent} bg-white text-left shadow-md`}
              >
                <div className="w-2/5 shrink-0 overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full min-h-[150px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-5">
                  <h3 className="font-heading text-lg font-black text-[#1C1917] group-hover:text-[#E86B12] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {item.sub}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. हमारे मूल्य (3x2 Horizontal Icon Pill Strip) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isHi ? 'हमारे आधार स्तंभ' : 'Guiding Pillars'}</span>
          </span>
          <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
            {isHi ? 'हमारे मूल्य' : 'Our Core Values'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 lg:flex-nowrap lg:justify-between lg:gap-1.5">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="flex items-center gap-1.5 lg:flex-1 lg:min-w-0">
                <div
                  data-aos="fade-up"
                  data-aos-delay={idx * 60}
                  className="card-3d flex w-full flex-col items-center rounded-2xl border border-orange-200/80 bg-white px-3 py-4 text-center shadow-sm"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${val.bg}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-2.5 font-heading text-sm font-black text-[#1C1917] sm:text-base">
                    {val.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-tight text-stone-600">{val.sub}</p>
                </div>

                {idx < coreValues.length - 1 && (
                  <span
                    className="hidden shrink-0 items-center justify-center text-[#E86B12] lg:flex"
                    aria-hidden="true"
                  >
                    <ArrowRight className="animate-arrow-flow h-4 w-4 stroke-[2.5]" />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. हमारी गतिविधियाँ (Asymmetric Bento Gallery) */}
      <section
        id="activities"
        className="scroll-mt-24 border-t border-orange-200/70 bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'जमीनी प्रयास' : 'On-Ground Initiatives'}</span>
              </span>
              <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'हमारी गतिविधियाँ' : 'Our Activities'}
              </h2>
            </div>

            <Link
              to="/activities"
              className="inline-flex items-center gap-2 rounded-xl bg-[#096817] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#075212] sm:text-sm"
            >
              <span>{isHi ? 'सभी गतिविधियाँ देखें' : 'View All Activities'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Tall Left Activity Card */}
            <button
              type="button"
              onClick={() => setSelectedPhoto({ src: activities[0].src, title: activities[0].title })}
              data-aos="fade-up"
              className="card-3d group relative aspect-[16/10] overflow-hidden rounded-3xl border border-orange-200/80 bg-[#1C1917] text-left shadow-md lg:col-span-5 lg:aspect-auto lg:min-h-[400px]"
            >
              <img
                src={activities[0].src}
                alt={activities[0].title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block rounded-full bg-[#E86B12] px-3 py-0.5 text-[11px] font-bold">
                  {activities[0].tag}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold">{activities[0].title}</h3>
              </div>
            </button>

            {/* Right Bento Stack */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedPhoto({ src: activities[1].src, title: activities[1].title })}
                data-aos="fade-up"
                data-aos-delay="70"
                className="card-3d group relative aspect-[16/9] overflow-hidden rounded-3xl border border-orange-200/80 bg-[#1C1917] text-left shadow-md sm:col-span-2"
              >
                <img
                  src={activities[1].src}
                  alt={activities[1].title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block rounded-full bg-[#096817] px-3 py-0.5 text-[11px] font-bold">
                    {activities[1].tag}
                  </span>
                  <h3 className="mt-1.5 font-heading text-lg font-bold sm:text-xl">
                    {activities[1].title}
                  </h3>
                </div>
              </button>

              {activities.slice(2).map((act, idx) => (
                <button
                  key={act.src}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: act.src, title: act.title })}
                  data-aos="fade-up"
                  data-aos-delay={130 + idx * 60}
                  className="card-3d group relative aspect-[16/10] overflow-hidden rounded-3xl border border-orange-200/80 bg-[#1C1917] text-left shadow-md"
                >
                  <img
                    src={act.src}
                    alt={act.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <span className="inline-block rounded-full bg-[#E86B12] px-2.5 py-0.5 text-[10px] font-bold">
                      {act.tag}
                    </span>
                    <h3 className="mt-1.5 font-heading text-base font-bold">{act.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
