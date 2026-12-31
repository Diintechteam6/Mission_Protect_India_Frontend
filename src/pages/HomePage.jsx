import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  Flag,
  HeartHandshake,
  MessageSquare,
  Play,
  Shield,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { LightboxModal } from '../components/LightboxModal';

const HERO_VIDEOS = [
  { src: '/videos/hero-india-3.mp4', startTime: 0, switchAt: 5.7 },
  { src: '/videos/hero-india-4.mp4', startTime: 0, switchAt: 5.4 },
  { src: '/videos/hero-india-2.mp4', startTime: 0, switchAt: 4.5 },
  { src: '/videos/hero-india.mp4', startTime: 8, switchAt: 11.6 },
];

const MARQUEE_PHOTOS = [
  { src: '/images/campaign/campaign-1.jpg', titleHi: 'तिरंगा यात्रा', titleEn: 'Tiranga Yatra' },
  { src: '/images/gallery/gallery-campaign.jpg', titleHi: 'जन सभा', titleEn: 'Public Rally' },
  { src: '/images/campaign/campaign-3.jpg', titleHi: 'एकता मार्च', titleEn: 'Unity March' },
  { src: '/images/gallery/gallery-events.jpg', titleHi: 'राष्ट्रीय सम्मेलन', titleEn: 'National Conclave' },
  { src: '/images/campaign/campaign-2.jpg', titleHi: 'नारी शक्ति', titleEn: 'Women Power' },
  { src: '/images/gallery/gallery-public.jpg', titleHi: 'युवा सहभागिता', titleEn: 'Youth Participation' },
  { src: '/images/campaign/campaign-4.jpg', titleHi: 'ग्राम जनसंपर्क', titleEn: 'Village Outreach' },
  { src: '/images/campaign/campaign-5.jpg', titleHi: 'नागरिक मार्च', titleEn: 'Citizens March' },
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const heroRef = useRef(null);
  const videoRefs = useRef([]);
  const [activeVideo, setActiveVideo] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(t.nav['/'], t.home.description);

  function switchToVideo(nextIndex) {
    const nextEl = videoRefs.current[nextIndex];
    if (nextEl) {
      nextEl.currentTime = HERO_VIDEOS[nextIndex].startTime;
      nextEl.play().catch(() => { });
    }
    setActiveVideo(nextIndex);
  }

  function handleVideoMetadata(index) {
    const el = videoRefs.current[index];
    if (el && HERO_VIDEOS[index].startTime > 0) {
      el.currentTime = HERO_VIDEOS[index].startTime;
    }
  }

  function handleVideoTimeUpdate(index) {
    const el = videoRefs.current[index];
    if (activeVideo === index && el && el.currentTime >= HERO_VIDEOS[index].switchAt) {
      switchToVideo((index + 1) % HERO_VIDEOS.length);
    }
  }

  function handleVideoEnded(index) {
    if (activeVideo === index) {
      switchToVideo((index + 1) % HERO_VIDEOS.length);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      videoRefs.current.forEach((el, idx) => {
        if (el && idx !== activeVideo) {
          el.pause();
        }
      });
    }, 750);

    return () => clearTimeout(timer);
  }, [activeVideo]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-animate', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const quickActions = [
    {
      title: isHi ? 'अभियान से जुड़ें' : 'Join Campaign',
      sub: isHi ? 'स्वयंसेवक बनें' : 'Become a Volunteer',
      icon: UserPlus,
      link: '/join-us',
      bg: 'bg-[#FFF4EB] text-[#1C1917] border-orange-200',
      iconBg: 'bg-[#E86B12] text-white',
    },
    {
      title: isHi ? 'मोदी अंश' : 'Modi Ansh',
      sub: isHi ? '7 मुख्य सिद्धांत' : '7 Core Principles',
      icon: HeartHandshake,
      link: '/modi-ansh',
      bg: 'bg-[#E86B12] text-white border-[#E86B12]',
      iconBg: 'bg-white text-[#E86B12]',
    },
    {
      title: isHi ? 'संपर्क करें' : 'Contact Us',
      sub: isHi ? 'सीधे जुड़ें' : 'Reach Out',
      icon: MessageSquare,
      link: '/contact',
      bg: 'bg-[#096817] text-white border-[#096817]',
      iconBg: 'bg-white text-[#096817]',
    },
  ];

  const leadershipCards = [
    {
      name: isHi ? 'श्री नरेंद्र मोदी' : 'Shri Narendra Modi',
      role: isHi ? 'प्रेरणा व राष्ट्र निर्माण' : 'Vision & Nation Building',
      image: '/images/modi-loader.jpg',
      link: '/modi-ansh',
    },
    {
      name: isHi ? 'श्री अमित शाह' : 'Shri Amit Shah',
      role: isHi ? 'गृह एवं सहकारिता नेतृत्व' : 'Home Affairs & Cooperation',
      image: '/images/amit-shah.jpg',
      link: '/modi-ansh',
    },
    {
      name: isHi ? 'योगी आदित्यनाथ' : 'Yogi Adityanath',
      role: isHi ? 'सुशासन व राष्ट्र प्रथम' : 'Governance & Nation First',
      image: '/images/yogi-adityanath.jpg',
      link: '/national-security',
    },
  ];

  const journeyGallery = [
    {
      src: '/images/home/leadership-flag.jpg',
      title: isHi ? 'तिरंगा व राष्ट्र गौरव' : 'National Pride & Vision',
    },
    {
      src: '/images/home/leadership-rally.jpg',
      title: isHi ? 'जन-जन का विश्वास' : 'Mass Public Connect',
    },
    {
      src: '/images/home/leadership-parliament.jpg',
      title: isHi ? 'संसद में नेतृत्व' : 'Parliamentary Leadership',
    },
    {
      src: '/images/home/leadership-global.jpg',
      title: isHi ? 'विश्व मंच पर भारत' : 'Global Leadership',
    },
  ];

  const viksitCards = [
    {
      src: '/images/home/viksit-vandebharat.jpg',
      tag: isHi ? 'आधुनिक भारत' : 'Modern Infra',
      title: isHi ? 'वंदे भारत एवं आधुनिक रेल' : 'Vande Bharat & Rail',
    },
    {
      src: '/images/home/viksit-isro.jpg',
      tag: isHi ? 'अंतरिक्ष शक्ति' : 'Space Power',
      title: isHi ? 'इसरो एवं विज्ञान' : 'ISRO & Science',
    },
    {
      src: '/images/home/viksit-defence.jpg',
      tag: isHi ? 'रक्षा शक्ति' : 'Defence Pride',
      title: isHi ? 'सशक्त भारतीय सेना' : 'Strong Defence Forces',
    },
  ];

  const schemeCards = [
    {
      src: '/images/home/scheme-ayushman.jpg',
      tag: isHi ? 'स्वास्थ्य सुरक्षा' : 'Healthcare',
      benefit: isHi ? '₹5 लाख मुफ्त इलाज' : '₹5 Lakh Free Care',
      title: isHi ? 'आयुष्मान भारत योजना' : 'Ayushman Bharat Yojana',
      sub: isHi ? 'हर गरीब परिवार को मुफ्त स्वास्थ्य बीमा।' : 'Free health cover for families.',
      accent: 'bg-[#096817]',
    },
    {
      src: '/images/home/scheme-ujjwala-1.jpg',
      tag: isHi ? 'नारी सम्मान' : 'Women Welfare',
      benefit: isHi ? 'मुफ्त गैस कनेक्शन' : 'Free LPG Connection',
      title: isHi ? 'उज्ज्वला गैस योजना' : 'PM Ujjwala Yojana',
      sub: isHi ? 'रसोई के धुएँ से माताओं-बहनों को आज़ादी।' : 'Smoke-free kitchens for women.',
      accent: 'bg-[#E86B12]',
    },
    {
      src: '/images/home/scheme-ujjwala-2.jpg',
      tag: isHi ? 'हर घर सुविधा' : 'Clean Energy',
      benefit: isHi ? 'स्वच्छ रसोई अभियान' : 'Clean Kitchen Drive',
      title: isHi ? 'स्वच्छ ईंधन, बेहतर जीवन' : 'Clean Fuel, Better Life',
      sub: isHi ? 'गाँव-गाँव में सुरक्षित व स्वच्छ ईंधन।' : 'Safe, clean cooking fuel in villages.',
      accent: 'bg-[#E86B12]',
    },
  ];

  const campaignCards = [
    {
      src: '/images/home/campaign-swachh.jpg',
      tag: isHi ? 'जन आंदोलन' : 'Mass Movement',
      title: isHi ? 'स्वच्छ भारत अभियान' : 'Swachh Bharat Abhiyan',
    },
    {
      src: '/images/home/campaign-g20.jpg',
      tag: isHi ? 'विश्व नेतृत्व' : 'Global Summit',
      title: isHi ? 'जी-20 भारत 2023' : 'G20 India 2023',
    },
    {
      src: '/images/home/campaign-stage.jpg',
      tag: isHi ? 'जन संवाद' : 'Public Connect',
      title: isHi ? 'जनता के बीच संवाद' : 'Direct Public Connect',
    },
  ];

  return (
    <div>
      {/* 1. Hero Section (Sequential Videos + Crisp Visual Text) */}
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100dvh-105px)] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[calc(100dvh-125px)]"
      >
        {HERO_VIDEOS.map((video, index) => (
          <video
            key={video.src}
            ref={(el) => {
              videoRefs.current[index] = el;
            }}
            autoPlay={index === 0}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedMetadata={() => handleVideoMetadata(index)}
            onTimeUpdate={() => handleVideoTimeUpdate(index)}
            onEnded={() => handleVideoEnded(index)}
            className={`absolute inset-0 h-full w-full object-cover object-[center_35%] transition-opacity duration-700 ease-in-out ${activeVideo === index ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <source src={video.src} type="video/mp4" />
          </video>
        ))}

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/85 via-[#1C1917]/50 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-[#1C1917]/20"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <div className="hero-animate inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#E86B12]/90 px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm">
              <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
              <span>{isHi ? 'मोदी अंश • राष्ट्र प्रथम' : 'Modi Ansh • Nation First'}</span>
            </div>

            <h1 className="hero-animate mt-4 font-heading text-3xl font-black leading-tight text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'सही सोच, मजबूत भारत' : 'Strong Vision, Rising India'}
            </h1>

            <div className="hero-animate mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="hero-animate mt-3 text-sm font-medium text-stone-100 sm:text-lg">
              {isHi
                ? 'सबका साथ, सबका विकास — हर गाँव, हर नागरिक का साथ।'
                : 'Sabka Saath, Sabka Vikas — Together for every village and citizen.'}
            </p>

            <div className="hero-animate mt-6 grid max-w-lg grid-cols-3 gap-2 sm:gap-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 backdrop-blur-md">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E86B12] text-white">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {isHi ? 'राष्ट्र प्रथम' : 'Nation First'}
                  </p>
                  <p className="truncate text-[10px] text-orange-100/80">
                    {isHi ? 'सुरक्षित भारत' : 'Strong India'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 backdrop-blur-md">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#1C1917]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {isHi ? 'सबका विकास' : 'Inclusive Growth'}
                  </p>
                  <p className="truncate text-[10px] text-orange-100/80">
                    {isHi ? 'हर गाँव, हर घर' : 'Every Village'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 backdrop-blur-md">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#096817] text-white">
                  <Flag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {isHi ? 'विकसित भारत' : 'Viksit Bharat'}
                  </p>
                  <p className="truncate text-[10px] text-orange-100/80">
                    {isHi ? 'आत्मनिर्भर देश' : 'Self-Reliant'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-Block Quick Action Strip */}
      <section className="relative z-10 mx-auto -mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {quickActions.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.link}
                to={item.link}
                className={`card-3d flex items-center gap-4 rounded-2xl border p-5 shadow-lg ${item.bg}`}
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm ${item.iconBg}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold leading-tight">{item.title}</h2>
                  <p className="mt-0.5 text-xs opacity-85">{item.sub}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Narendra Modi – Leadership & Journey (Redesigned Premium Showcase) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E86B12]" />
              {isHi ? 'नेतृत्व व प्रेरणा' : 'Leadership & Inspiration'}
            </span>
            <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'नरेंद्र मोदी – नेतृत्व और यात्रा' : 'Narendra Modi – Leadership & Journey'}
            </h2>
          </div>
          <Link
            to="/modi-ansh"
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold text-[#E86B12] shadow-2xs transition-colors hover:bg-[#E86B12] hover:text-white sm:text-sm"
          >
            <span>{isHi ? 'और जानें' : 'Know More'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 3 Clean Full-Bleed Leadership Cards */}
        <div className="grid gap-6 sm:grid-cols-3">
          {leadershipCards.map((card, idx) => (
            <Link
              key={card.link}
              to={card.link}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="card-3d group flex flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-md transition-colors hover:border-[#E86B12]"
            >
              {/* Top Tricolor Line */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

              {/* Full-Bleed Portrait */}
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-stone-100">
                <img
                  src={card.image}
                  alt={card.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Clean White Footer */}
              <div className="flex items-center justify-between gap-3 p-5">
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-[#FFF4EB] px-2.5 py-0.5 text-[11px] font-bold text-[#E86B12]">
                    {card.role}
                  </span>
                  <h3 className="mt-1.5 truncate font-heading text-lg font-black text-[#1C1917] sm:text-xl">
                    {card.name}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E86B12] text-white shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[#096817]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Editorial Bento Journey Showcase (4 Leadership Photos) */}
        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          {/* Left Hero Feature Photo */}
          <button
            type="button"
            onClick={() => setSelectedPhoto(journeyGallery[0])}
            data-aos="fade-up"
            className="card-3d group relative aspect-[16/11] overflow-hidden rounded-3xl border border-orange-200/80 bg-[#1C1917] text-left shadow-md lg:col-span-6 lg:aspect-auto lg:min-h-[360px]"
          >
            <img
              src={journeyGallery[0].src}
              alt={journeyGallery[0].title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <span className="inline-block rounded-full bg-[#E86B12] px-3 py-0.5 text-[11px] font-bold">
                {isHi ? 'राष्ट्र गौरव' : 'National Pride'}
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold sm:text-2xl">
                {journeyGallery[0].title}
              </h3>
            </div>
          </button>

          {/* Right Stacked Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <button
              type="button"
              onClick={() => setSelectedPhoto(journeyGallery[1])}
              data-aos="fade-up"
              data-aos-delay="80"
              className="card-3d group relative aspect-[16/9] overflow-hidden rounded-3xl border border-orange-200/80 bg-[#1C1917] text-left shadow-md sm:col-span-2"
            >
              <img
                src={journeyGallery[1].src}
                alt={journeyGallery[1].title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block rounded-full bg-[#096817] px-3 py-0.5 text-[11px] font-bold">
                  {isHi ? 'जन विश्वास' : 'Public Connect'}
                </span>
                <h3 className="mt-1.5 font-heading text-lg font-bold sm:text-xl">
                  {journeyGallery[1].title}
                </h3>
              </div>
            </button>

            {journeyGallery.slice(2).map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                data-aos="fade-up"
                data-aos-delay={140 + idx * 60}
                className="card-3d group relative aspect-[4/3] overflow-hidden rounded-2xl border border-orange-200/80 bg-[#1C1917] text-left shadow-md"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-bold text-white">
                  {photo.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Viksit Bharat – Development */}
      <section className="border-y border-orange-200/70 bg-[#FFF4EB] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#096817] shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#096817]" />
                {isHi ? 'प्रगति एवं निर्माण' : 'Progress & Growth'}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'विकसित भारत – विकास' : 'Viksit Bharat – Development'}
              </h2>
            </div>
            <Link
              to="/national-security"
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold text-[#E86B12] shadow-2xs transition-colors hover:bg-[#E86B12] hover:text-white sm:text-sm"
            >
              <span>{isHi ? 'विस्तार से देखें' : 'Explore'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Asymmetric Spotlight Layout */}
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left Large Featured Card */}
            <button
              type="button"
              onClick={() => setSelectedPhoto(viksitCards[0])}
              data-aos="fade-up"
              className="card-3d group relative aspect-[16/10] overflow-hidden rounded-3xl border-2 border-white bg-[#1C1917] text-left shadow-lg lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
            >
              <img
                src={viksitCards[0].src}
                alt={viksitCards[0].title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold shadow-sm">
                    {viksitCards[0].tag}
                  </span>
                  <h3 className="mt-2.5 font-heading text-2xl font-black sm:text-3xl">
                    {viksitCards[0].title}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#E86B12]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>

            {/* Right 2 Stacked Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {viksitCards.slice(1).map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setSelectedPhoto(item)}
                  data-aos="fade-up"
                  data-aos-delay={(idx + 1) * 80}
                  className="card-3d group relative aspect-[16/9] overflow-hidden rounded-3xl border-2 border-white bg-[#1C1917] text-left shadow-md lg:aspect-auto lg:min-h-[180px]"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                    <div>
                      <span className="inline-block rounded-full bg-[#096817] px-3 py-0.5 text-[11px] font-bold">
                        {item.tag}
                      </span>
                      <h3 className="mt-1.5 font-heading text-lg font-bold sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#096817]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Government Schemes (Clean White Split Cards with Key Benefit Pills) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E86B12]" />
              {isHi ? 'जन-कल्याण' : 'Public Welfare'}
            </span>
            <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'सरकारी योजनाएँ' : 'Government Schemes'}
            </h2>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold text-[#E86B12] shadow-2xs transition-colors hover:bg-[#E86B12] hover:text-white sm:text-sm"
          >
            <span>{isHi ? 'अधिक जानें' : 'Learn More'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {schemeCards.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="card-3d group flex flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white text-left shadow-md transition-colors hover:border-[#E86B12]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-sm ${item.accent}`}
                >
                  {item.benefit}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E86B12]">
                    {item.tag}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-black text-[#1C1917] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-stone-600 sm:text-sm">{item.sub}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs font-bold text-[#096817]">
                  <span>{isHi ? 'फोटो देखें' : 'View Photo'}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Campaigns & Activities + Featured Video (PM1.mp4) */}
      <section className="border-t border-orange-200/70 bg-[#FFF4EB] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#096817]">
                {isHi ? 'फोटो व वीडियो झलकियाँ' : 'Photos & Video Moments'}
              </span>
              <h2 className="mt-1 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
                {isHi ? 'अभियान एवं गतिविधियाँ' : 'Campaigns & Activities'}
              </h2>
            </div>
            <Link to="/campaigns" className="text-xs font-bold text-[#E86B12] hover:underline sm:text-sm">
              {isHi ? 'सभी अभियान →' : 'All Campaigns →'}
            </Link>
          </div>

          {/* 3 Campaign Photo Cards */}
          <div className="grid gap-5 sm:grid-cols-3">
            {campaignCards.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setSelectedPhoto(item)}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="card-3d group relative aspect-[16/11] overflow-hidden rounded-2xl border border-orange-200 bg-[#1C1917] text-left shadow-md"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#096817] px-3 py-0.5 text-[11px] font-bold">
                    <Flag className="h-3 w-3" aria-hidden="true" />
                    <span>{item.tag}</span>
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold sm:text-xl">{item.title}</h3>
                </div>
              </button>
            ))}
          </div>

          {/* 3 Vertical Video Reels (PM1, PM2, PM3) */}
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {[
              {
                src: '/videos/pm1.mp4',
                poster: '/images/home/campaign-stage.jpg',
                label: isHi ? 'जन-संवाद वीडियो 1' : 'Video Highlight 1',
              },
              {
                src: '/videos/pm2.mp4',
                poster: '/images/home/leadership-rally.jpg',
                label: isHi ? 'जन-संवाद वीडियो 2' : 'Video Highlight 2',
              },
              {
                src: '/videos/pm3.mp4',
                poster: '/images/home/leadership-flag.jpg',
                label: isHi ? 'जन-संवाद वीडियो 3' : 'Video Highlight 3',
              },
            ].map((vid, idx) => (
              <div
                key={vid.src}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#E86B12]/40 bg-[#1C1917] shadow-lg"
              >
                <div className="flex items-center justify-between bg-[#E86B12] px-4 py-2.5 text-xs font-bold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{vid.label}</span>
                  </span>
                  <span>PM</span>
                </div>
                <div className="aspect-[9/16] w-full bg-black">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={vid.poster}
                    className="h-full w-full object-cover"
                  >
                    <source src={vid.src} type="video/mp4" />
                  </video>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Animated Right-to-Left Photo Showcase */}
      <section className="overflow-hidden border-t border-orange-200/80 bg-white py-12 sm:py-14">
        <div className="mx-auto mb-7 flex flex-wrap items-end justify-between gap-3 px-4 max-w-7xl sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'फोटो गैलरी' : 'Photo Gallery'}</span>
            </span>
            <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {isHi ? 'जन-आंदोलन की तस्वीरें' : 'Moments & Photos'}
            </h2>
          </div>
          <Link
            to="/media"
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#FFF4EB] px-4 py-2 text-xs font-bold text-[#E86B12] transition-colors hover:bg-[#E86B12] hover:text-white sm:text-sm"
          >
            <span>{isHi ? 'पूरी गैलरी' : 'Full Gallery'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="animate-marquee gap-5 px-2">
          {[...MARQUEE_PHOTOS, ...MARQUEE_PHOTOS].map((photo, idx) => {
            const title = isHi ? photo.titleHi : photo.titleEn;
            return (
              <button
                key={`${photo.src}-${idx}`}
                type="button"
                onClick={() => setSelectedPhoto({ src: photo.src, title })}
                className="group relative h-52 w-72 shrink-0 overflow-hidden rounded-3xl border-2 border-orange-100 bg-[#1C1917] shadow-md transition-all duration-300 hover:border-[#E86B12] sm:h-60 sm:w-88"
              >
                <img
                  src={photo.src}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-left">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-white sm:text-sm">
                    <span className="h-2 w-2 rounded-full bg-[#E86B12]" />
                    <span>{title}</span>
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#E86B12]">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <LightboxModal
        item={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
