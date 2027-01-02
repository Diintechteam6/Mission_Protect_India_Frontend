import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  Award,
  Camera,
  Compass,
  Flag,
  HeartHandshake,
  Newspaper,
  Shield,
  Sparkles,
  Target,
  UserPlus,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';
import { LightboxModal } from '../components/LightboxModal';

const HERO_VIDEOS = [
  { src: '/videos/hero-india-3.mp4', startTime: 0, switchAt: 5.7 },
  { src: '/videos/hero-india-4.mp4', startTime: 0, switchAt: 5.4 },
  { src: '/videos/hero-india-2.mp4', startTime: 0, switchAt: 4.5 },
  { src: '/videos/hero-india.mp4', startTime: 8, switchAt: 11.6 },
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const { content } = useSiteContent();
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

  const objectives = [
    {
      title: isHi ? 'राष्ट्र प्रथम एवं राष्ट्रीय सुरक्षा' : 'Nation First & Security',
      sub: isHi
        ? 'देश की एकता, अखंडता और राष्ट्रीय सुरक्षा के प्रति जन-जागरूकता।'
        : 'Public awareness for national unity, integrity, and security.',
      tag: isHi ? 'सुरक्षा एवं एकता' : 'Security & Unity',
      src: '/images/national-security.jpg',
      icon: Shield,
      accent: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'विकसित एवं आत्मनिर्भर भारत' : 'Viksit & Atmanirbhar Bharat',
      sub: isHi
        ? 'आधुनिक विकास, स्वदेशी सोच और मजबूत भारत के निर्माण में योगदान।'
        : 'Contributing to modern progress, self-reliance, and a strong India.',
      tag: isHi ? 'राष्ट्र निर्माण' : 'Nation Building',
      src: '/images/about/thought-viksit.jpg',
      icon: Target,
      accent: 'bg-[#096817]',
    },
    {
      title: isHi ? 'जन-जागरूकता एवं सामाजिक सेवा' : 'Awareness & Social Service',
      sub: isHi
        ? 'गाँव-गाँव और शहर-शहर में युवाओं व नागरिकों को सकारात्मक कार्यों से जोड़ना।'
        : 'Connecting youth and citizens across villages and cities with positive action.',
      tag: isHi ? 'जन सहभागिता' : 'Public Connect',
      src: '/images/about/activity-community.jpg',
      icon: Users,
      accent: 'bg-[#1C1917]',
    },
    {
      title: isHi ? 'युवा नेतृत्व एवं सांस्कृतिक गौरव' : 'Youth Leadership & Heritage',
      sub: isHi
        ? 'युवाओं को राष्ट्र निर्माण, शिक्षा और भारतीय सांस्कृतिक मूल्यों से जोड़ना।'
        : 'Engaging youth in nation building, education, and cultural values.',
      tag: isHi ? 'युवा शक्ति' : 'Youth Power',
      src: '/images/about/mission-youth.jpg',
      icon: Sparkles,
      accent: 'bg-[#E86B12]',
    },
  ];

  const campaigns = [
    {
      title: isHi ? 'तिरंगा यात्रा एवं राष्ट्र गौरव' : 'Tiranga Yatra & National Pride',
      sub: isHi ? 'देशभक्ति और राष्ट्रीय एकता का जन-आंदोलन।' : 'A mass movement for patriotism and unity.',
      tag: isHi ? 'जन अभियान' : 'Mass Campaign',
      src: '/images/campaign/campaign-1.jpg',
    },
    {
      title: isHi ? 'स्वच्छ भारत एवं हरित संकल्प' : 'Swachh Bharat & Green Resolve',
      sub: isHi ? 'स्वच्छ परिवेश और स्वस्थ समाज के लिए सामूहिक प्रयास।' : 'Collective effort for clean surroundings.',
      tag: isHi ? 'स्वच्छता अभियान' : 'Cleanliness Drive',
      src: '/images/home/campaign-swachh.jpg',
    },
    {
      title: isHi ? 'ग्राम जनसंपर्क एवं संवाद' : 'Village Outreach & Dialogue',
      sub: isHi ? 'हर गाँव, हर परिवार तक सीधा संवाद और सहयोग।' : 'Direct outreach and support in every village.',
      tag: isHi ? 'जन-संवाद' : 'Public Outreach',
      src: '/images/campaign/abhiyan-doorstep.jpg',
    },
    {
      title: isHi ? 'युवा एवं नारी सशक्तिकरण' : 'Youth & Women Empowerment',
      sub: isHi ? 'शिक्षा, आत्मनिर्भरता और नेतृत्व के लिए विशेष पहल।' : 'Initiatives for education and self-reliance.',
      tag: isHi ? 'सशक्त समाज' : 'Empowerment',
      src: '/images/campaign/campaign-2.jpg',
    },
  ];

  const galleryItems = [
    {
      title: isHi ? 'जन सभा एवं राष्ट्र संवाद' : 'Public Rally & Dialogue',
      tag: isHi ? 'जन संवाद' : 'Public Connect',
      src: '/images/gallery/gallery-campaign.jpg',
    },
    {
      title: isHi ? 'राष्ट्रीय सम्मेलन' : 'National Conclave',
      tag: isHi ? 'कार्यक्रम' : 'Events',
      src: '/images/gallery/gallery-events.jpg',
    },
    {
      title: isHi ? 'नागरिक एवं युवा सहभागिता' : 'Citizen & Youth Participation',
      tag: isHi ? 'युवा शक्ति' : 'Youth Power',
      src: '/images/gallery/gallery-public.jpg',
    },
    {
      title: isHi ? 'एकता मार्च' : 'Unity March',
      tag: isHi ? 'अभियान' : 'Campaign',
      src: '/images/campaign/campaign-3.jpg',
    },
    {
      title: isHi ? 'ग्राम जनसंपर्क' : 'Village Outreach',
      tag: isHi ? 'ग्रामीण भारत' : 'Rural India',
      src: '/images/campaign/campaign-4.jpg',
    },
    {
      title: isHi ? 'जनता का संकल्प' : 'Citizens Resolve',
      tag: isHi ? 'संकल्प' : 'Resolve',
      src: '/images/campaign/campaign-5.jpg',
    },
  ];

  const latestNews = content.latestNews.map((n) => ({
    title: isHi ? n.titleHi : n.titleEn,
    sub: isHi ? n.subHi : n.subEn,
    tag: isHi ? n.tagHi : n.tagEn,
    src: n.src,
    link: n.link,
    accent: n.accent,
  }));

  return (
    <div className="overflow-x-hidden bg-white">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-[500px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[calc(100dvh-102px)]"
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
            className={`absolute inset-0 h-full w-full scale-[1.16] object-cover object-center transition-opacity duration-700 ease-in-out sm:scale-[1.08] ${activeVideo === index ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <source src={video.src} type="video/mp4" />
          </video>
        ))}

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/82 via-[#1C1917]/38 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/75 via-transparent to-[#1C1917]/15"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 pb-20 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <div className="hero-animate inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm backdrop-blur-md sm:px-4 sm:py-1.5 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#E86B12]" aria-hidden="true" />
              <span>{isHi ? content.hero.badgeHi : content.hero.badgeEn}</span>
            </div>

            <h1 className="hero-animate mt-4 font-heading text-3xl font-black leading-[1.15] tracking-tight text-white drop-shadow-lg sm:mt-5 sm:text-5xl lg:text-6xl">
              {isHi ? content.hero.titleHi : content.hero.titleEn}
            </h1>

            <div className="hero-animate mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817] sm:mt-4 sm:h-1.5 sm:w-24" />

            <p className="hero-animate mt-3 max-w-xl text-sm font-medium leading-relaxed text-stone-100 drop-shadow-xs sm:mt-4 sm:text-xl">
              {isHi ? content.hero.subtitleHi : content.hero.subtitleEn}
            </p>

            {/* Hero Primary & Secondary CTA Buttons */}
            <div className="hero-animate mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3.5">
              <Link
                to="/join-us"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E86B12] to-[#D25A08] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-xl shadow-[#E86B12]/30 ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:from-[#096817] hover:to-[#075212] hover:shadow-[#096817]/30 sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>{isHi ? 'अभियान से जुड़ें' : 'Join Campaign'}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/join-us"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-2 text-xs font-bold tracking-wide text-white shadow-lg backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#096817] hover:bg-[#096817] sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <UserPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>{isHi ? 'सदस्य बनें' : 'Become a Member'}</span>
              </Link>
            </div>

            {/* Mobile-only Social Media Strip */}
            <div className="hero-animate mt-6 flex flex-wrap items-center gap-3 md:hidden">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-300">
                {isHi ? 'हमसे जुड़ें:' : 'Follow Us:'}
              </span>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-2.5 py-1.5 backdrop-blur-md">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:scale-110 hover:bg-[#1877F2]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.5v3h2.7v8h3.3z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:scale-110 hover:bg-[#FF0000]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15.2V8.8L15.6 12 10 15.2z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:scale-110 hover:bg-[#E4405F]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                  </svg>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:scale-110 hover:bg-black"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.2 2.25h3.3l-7.2 8.23 8.5 11.27h-6.65l-5.2-6.8-5.95 6.8H1.7l7.7-8.8L1.25 2.25h6.82l4.7 6.22 5.43-6.22zm-1.16 17.52h1.83L7.08 4.13H5.12l11.92 15.64z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Floating Vertical Social Media Dock (Desktop & Tablet) */}
        <div className="hero-animate absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-white/25 bg-black/45 p-2 shadow-2xl backdrop-blur-md md:flex lg:right-8">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            title="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-[#1877F2] hover:shadow-lg"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.5v3h2.7v8h3.3z" />
            </svg>
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            title="YouTube"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-[#FF0000] hover:shadow-lg"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15.2V8.8L15.6 12 10 15.2z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-[#E4405F] hover:shadow-lg"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
            </svg>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            title="X"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-black hover:shadow-lg"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.2 2.25h3.3l-7.2 8.23 8.5 11.27h-6.65l-5.2-6.8-5.95 6.8H1.7l7.7-8.8L1.25 2.25h6.82l4.7 6.22 5.43-6.22zm-1.16 17.52h1.83L7.08 4.13H5.12l11.92 15.64z" />
            </svg>
          </a>
        </div>

        {/* Bottom Video Progress Dots */}
        <div className="absolute bottom-5 left-4 z-10 flex items-center gap-2 sm:left-8">
          {HERO_VIDEOS.map((vid, idx) => (
            <button
              key={vid.src}
              type="button"
              onClick={() => switchToVideo(idx)}
              aria-label={`Play hero video ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${activeVideo === idx ? 'w-8 bg-[#E86B12]' : 'w-2 bg-white/45 hover:bg-white/80'
                }`}
            />
          ))}
        </div>
      </section>

      {/* 1. संगठन का परिचय (Organization Introduction) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Large Visual Showcase */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-4">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: content.pageImages.homeIntroMain,
                    title: isHi ? 'मिशन प्रोटेक्ट इंडिया – राष्ट्र प्रथम' : 'Mission Protect India – Nation First',
                  })
                }
                className="group relative col-span-2 aspect-[16/9] overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-lg sm:col-span-12"
              >
                <img
                  src={content.pageImages.homeIntroMain}
                  alt={isHi ? 'मिशन प्रोटेक्ट इंडिया' : 'Mission Protect India'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-white">
                  <div>
                    <span className="inline-block rounded-full bg-[#E86B12] px-3 py-1 text-[11px] font-bold">
                      {isHi ? 'राष्ट्र प्रथम' : 'Nation First'}
                    </span>
                    <p className="mt-2 font-heading text-lg font-bold sm:text-xl">
                      {isHi ? 'एक विचारधारा, एक राष्ट्रीय दृष्टिकोण' : 'An Ideology, A National Vision'}
                    </p>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/home/leadership-flag.jpg',
                    title: isHi ? 'तिरंगा एवं राष्ट्र गौरव' : 'National Flag & Pride',
                  })
                }
                className="group relative col-span-1 aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] shadow-md sm:col-span-6"
              >
                <img
                  src="/images/home/leadership-flag.jpg"
                  alt={isHi ? 'राष्ट्र गौरव' : 'National Pride'}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-bold text-white sm:text-sm">
                  {isHi ? 'तिरंगा व राष्ट्र गौरव' : 'National Pride'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/about/vision-india.jpg',
                    title: isHi ? 'उभरता हुआ सशक्त भारत' : 'Rising Strong India',
                  })
                }
                className="group relative col-span-1 aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] shadow-md sm:col-span-6"
              >
                <img
                  src="/images/about/vision-india.jpg"
                  alt={isHi ? 'उभरता भारत' : 'Rising India'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-bold text-white sm:text-sm">
                  {isHi ? 'विकसित भारत का संकल्प' : 'Vision of Viksit Bharat'}
                </span>
              </button>
            </div>
          </div>

          {/* Minimal Text + Visual Cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'संगठन का परिचय' : 'About Organization'}</span>
              </span>

              <h2 className="mt-3 font-heading text-2xl font-black leading-tight text-[#1C1917] sm:text-4xl">
                {isHi ? 'मिशन प्रोटेक्ट इंडिया' : 'Mission Protect India'}
              </h2>

              <p className="mt-2 text-sm font-medium text-stone-600 sm:text-base">
                {isHi
                  ? 'राष्ट्र सुरक्षा, एकता और विकास का जन-अभियान।'
                  : 'A public movement for national security, unity, and development.'}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  isHi ? 'राष्ट्र सुरक्षा' : 'National Security',
                  isHi ? 'सामाजिक एकता' : 'Social Unity',
                  isHi ? 'आत्मनिर्भर भारत' : 'Self-Reliant India',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-bold text-[#1C1917]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 2 Visual Image Cards instead of long text */}
            <div className="grid flex-1 grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/about/about-parliament-front.jpg',
                    title: isHi ? 'सशक्त लोकतंत्र' : 'Strong Democracy',
                  })
                }
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] text-left shadow-md lg:aspect-auto lg:h-full lg:min-h-[150px]"
              >
                <img
                  src="/images/about/about-parliament-front.jpg"
                  alt={isHi ? 'सशक्त लोकतंत्र' : 'Strong Democracy'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white">
                  {isHi ? 'राष्ट्र प्रथम' : 'Nation First'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/about/thought-nation-first.jpg',
                    title: isHi ? 'गाँव व समाज से जुड़ाव' : 'Village & Society Connect',
                  })
                }
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] text-left shadow-md lg:aspect-auto lg:h-full lg:min-h-[150px]"
              >
                <img
                  src="/images/about/thought-nation-first.jpg"
                  alt={isHi ? 'गाँव व समाज से जुड़ाव' : 'Village & Society Connect'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white">
                  {isHi ? 'जन-सहभागिता' : 'Public Connect'}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isHi ? 'विस्तार से जानें' : 'Read More'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/join-us"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold text-[#1C1917] transition-colors hover:border-[#E86B12] hover:text-[#E86B12] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isHi ? 'अभियान से जुड़ें' : 'Join Campaign'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. मुख्य उद्देश्य (Main Objectives) */}
      <section className="border-y border-stone-200 bg-stone-50 py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'हमारा लक्ष्य' : 'Our Core Focus'}</span>
              </span>
              <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'मुख्य उद्देश्य' : 'Main Objectives'}
              </h2>
            </div>
            <Link
              to="/national-security"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-bold text-[#1C1917] shadow-2xs transition-colors hover:border-[#E86B12] hover:text-[#E86B12] sm:text-sm"
            >
              <span>{isHi ? 'राष्ट्रीय सुरक्षा देखें' : 'National Security'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {objectives.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
                  className="card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-md transition-all hover:border-[#E86B12] sm:rounded-3xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span
                      className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-4 sm:top-4 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs ${item.accent}`}
                    >
                      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span className="truncate">{item.tag}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-6">
                    <div>
                      <h3 className="font-heading text-sm font-black leading-snug text-[#1C1917] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-600 sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                        {item.sub}
                      </p>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between border-t border-stone-100 pt-2 text-[11px] font-bold text-[#E86B12] sm:mt-5 sm:pt-3.5 sm:text-xs">
                      <span>{isHi ? 'तस्वीर देखें' : 'View Image'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. प्रमुख अभियान (Key Campaigns) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'ज़मीनी पहल' : 'Ground Initiatives'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'प्रमुख अभियान' : 'Key Campaigns'}
            </h2>
          </div>
          <Link
            to="/campaigns"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#096817] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>{isHi ? 'सभी अभियान देखें' : 'All Campaigns'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6">
          {campaigns.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
              className="card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-md transition-all hover:border-[#E86B12] sm:rounded-3xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#096817] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-3.5 sm:top-3.5 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px]">
                  <Flag className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  <span className="truncate">{item.tag}</span>
                </span>
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:gap-3 sm:p-5">
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-black leading-snug text-[#1C1917] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-600 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                    {item.sub}
                  </p>
                </div>
                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 text-[#1C1917] transition-colors group-hover:bg-[#E86B12] group-hover:text-white sm:flex sm:h-10 sm:w-10">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. मोदी लाओ देश बचाओ (Modi Lao Desh Bachao) */}
      <section className="border-y border-stone-200 bg-stone-50 py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'नेतृत्व की कसौटी' : 'Benchmark of Leadership'}</span>
              </span>
              <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'मोदी लाओ देश बचाओ' : 'Modi Lao Desh Bachao'}
              </h2>
            </div>
            <Link
              to="/modi-ansh"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>{isHi ? 'मोदी अंश देखें' : 'Explore Modi Ansh'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: content.pageImages.homeModiLao,
                  title: isHi ? 'मोदी लाओ देश बचाओ — सशक्त नेतृत्व' : 'Modi Lao Desh Bachao — Strong Leadership',
                })
              }
              className="card-3d group relative aspect-[16/11] overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-lg lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
            >
              <img
                src={content.pageImages.homeModiLao}
                alt={isHi ? 'श्री नरेंद्र मोदी' : 'Shri Narendra Modi'}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <span className="inline-block rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold shadow-sm">
                  {isHi ? 'राष्ट्र प्रथम' : 'Nation First'}
                </span>
                <h3 className="mt-2.5 font-heading text-2xl font-black sm:text-3xl">
                  {isHi ? 'सशक्त नेतृत्व, सुरक्षित एवं विकसित भारत' : 'Decisive Leadership, Strong & Developed India'}
                </h3>
                <p className="mt-1.5 max-w-xl text-xs text-stone-200 sm:text-sm">
                  {isHi
                    ? 'मजबूत राष्ट्र, पारदर्शी प्रशासन और हर नागरिक के सम्मान का संकल्प।'
                    : 'A resolve for a strong nation, transparent governance, and dignity for every citizen.'}
                </p>
              </div>
            </button>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/home/leadership-rally.jpg',
                    title: isHi ? 'जन-जन का विश्वास' : 'Trust of the People',
                  })
                }
                className="card-3d group relative aspect-[16/10] overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-md lg:aspect-auto lg:min-h-[198px]"
              >
                <img
                  src="/images/home/leadership-rally.jpg"
                  alt={isHi ? 'जन-जन का विश्वास' : 'Public Trust'}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block rounded-full bg-[#096817] px-3 py-0.5 text-[11px] font-bold">
                    {isHi ? 'जन विश्वास' : 'Public Connect'}
                  </span>
                  <h3 className="mt-1.5 font-heading text-lg font-bold sm:text-xl">
                    {isHi ? 'जन-जन का अटूट विश्वास' : 'Unwavering Public Trust'}
                  </h3>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/home/leadership-global.jpg',
                    title: isHi ? 'विश्व मंच पर बढ़ता भारत' : 'Rising India on the Global Stage',
                  })
                }
                className="card-3d group relative aspect-[16/10] overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-md lg:aspect-auto lg:min-h-[198px]"
              >
                <img
                  src="/images/home/leadership-global.jpg"
                  alt={isHi ? 'विश्व मंच पर भारत' : 'India on Global Stage'}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block rounded-full bg-[#E86B12] px-3 py-0.5 text-[11px] font-bold">
                    {isHi ? 'वैश्विक नेतृत्व' : 'Global Leadership'}
                  </span>
                  <h3 className="mt-1.5 font-heading text-lg font-bold sm:text-xl">
                    {isHi ? 'विश्व मंच पर भारत का बढ़ता सम्मान' : 'India’s Rising Global Stature'}
                  </h3>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. First Honouree – श्री अमित शाह जी */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div
          className="grid items-center gap-6 overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 shadow-lg sm:p-6 lg:grid-cols-12 lg:gap-8"
        >
          {/* Portrait */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: content.pageImages.homeAmitShah,
                  title: isHi ? 'First Honouree – श्री अमित शाह जी' : 'First Honouree – Shri Amit Shah Ji',
                })
              }
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-md"
            >
              <img
                src={content.pageImages.homeAmitShah}
                alt={isHi ? 'श्री अमित शाह जी' : 'Shri Amit Shah Ji'}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3 py-1 text-xs font-bold text-white shadow-sm">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>First Honouree</span>
              </span>
            </button>
          </div>

          {/* Details */}
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'मोदी अंश सम्मान' : 'Modi Ansh Recognition'}</span>
            </span>

            <h2 className="mt-3 font-heading text-2xl font-black leading-tight text-[#1C1917] sm:text-4xl">
              {isHi ? 'First Honouree – श्री अमित शाह जी' : 'First Honouree – Shri Amit Shah Ji'}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
              {isHi
                ? '‘मोदी अंश’ के अंतर्गत माननीय श्री अमित शाह जी को आंतरिक सुरक्षा, राष्ट्रीय एकता और सशक्त नेतृत्व के लिए प्रथम सम्मानित व्यक्तित्व चुना गया है।'
                : 'Under Modi Ansh, Shri Amit Shah Ji is recognized as First Honouree for internal security, national unity, and decisive leadership.'}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                isHi ? 'आंतरिक सुरक्षा' : 'Internal Security',
                isHi ? 'संवैधानिक एकीकरण' : 'Constitutional Unity',
                isHi ? 'सहकारिता नेतृत्व' : 'Cooperation Drive',
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-bold text-[#1C1917] sm:text-sm"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/modi-ansh"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isHi ? 'मोदी अंश देखें' : 'Explore Modi Ansh'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. मीडिया गैलरी (Media Gallery) */}
      <section className="border-t border-stone-200 bg-stone-50 py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'तस्वीरें एवं झलकियाँ' : 'Photos & Highlights'}</span>
              </span>
              <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'मीडिया गैलरी' : 'Media Gallery'}
              </h2>
            </div>
            <Link
              to="/media"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#096817] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>{isHi ? 'पूरी गैलरी देखें' : 'Full Media Gallery'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
                className="card-3d group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] text-left shadow-md sm:rounded-3xl"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5 text-white sm:gap-3 sm:p-5">
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-[#E86B12] px-2 py-0.5 text-[9px] font-bold sm:px-3 sm:text-[11px]">
                      {item.tag}
                    </span>
                    <h3 className="mt-1 truncate font-heading text-xs font-bold sm:mt-1.5 sm:whitespace-normal sm:text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#E86B12] sm:flex">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. नवीनतम समाचार (Latest News) */}
      <section className="bg-white py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
                <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'ताज़ा अपडेट' : 'Latest Updates'}</span>
              </span>
              <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'नवीनतम समाचार (Latest News)' : 'Latest News'}
              </h2>
            </div>
            <Link
              to="/campaigns"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-bold text-[#1C1917] shadow-2xs transition-colors hover:border-[#E86B12] hover:bg-[#E86B12] hover:text-white sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>{isHi ? 'सभी अपडेट देखें' : 'View All Updates'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Featured Large News Card */}
            <div className="card-3d group col-span-1 flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg sm:col-span-2 sm:rounded-3xl lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({ src: latestNews[0].src, title: latestNews[0].title })
                }
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1917] text-left lg:flex-1"
              >
                <img
                  src={latestNews[0].src}
                  alt={latestNews[0].title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span
                  className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs ${latestNews[0].accent}`}
                >
                  {latestNews[0].tag}
                </span>
              </button>

              <Link
                to={latestNews[0].link}
                className="block p-3 transition-colors hover:text-[#E86B12] sm:p-5"
              >
                <h3 className="line-clamp-3 font-heading text-xs font-black leading-snug text-[#1C1917] group-hover:text-[#E86B12] sm:line-clamp-none sm:text-xl">
                  {latestNews[0].title}
                </h3>
              </Link>
            </div>

            {/* Right Stacked News Cards */}
            <div className="contents lg:col-span-6 lg:grid lg:gap-5">
              {latestNews.slice(1).map((item) => (
                <div
                  key={item.title}
                  className="card-3d group col-span-1 flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-stone-50/70 shadow-sm transition-colors hover:border-[#E86B12] sm:col-span-2 sm:grid sm:grid-cols-12 sm:rounded-3xl lg:col-span-1"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1917] sm:col-span-6 sm:h-full"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-2 top-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-3 sm:top-3 sm:px-2.5 sm:text-[11px] ${item.accent}`}
                    >
                      {item.tag}
                    </span>
                  </button>

                  <Link
                    to={item.link}
                    className="flex flex-1 flex-col justify-center p-3 transition-colors hover:text-[#E86B12] sm:col-span-6 sm:p-5"
                  >
                    <h3 className="line-clamp-3 font-heading text-xs font-black leading-snug text-[#1C1917] group-hover:text-[#E86B12] sm:line-clamp-none sm:text-lg">
                      {item.title}
                    </h3>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        item={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
