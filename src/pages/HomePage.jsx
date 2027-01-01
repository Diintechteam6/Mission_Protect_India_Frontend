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
  Users,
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
      nextEl.play().catch(() => {});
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

  const latestNews = [
    {
      title: isHi
        ? 'राष्ट्रीय सुरक्षा और नागरिक जागरूकता पर विशेष संवाद अभियान'
        : 'Special Dialogue Drive on National Security & Citizen Awareness',
      sub: isHi
        ? 'सशक्त राष्ट्र निर्माण में नागरिकों, युवाओं और समाज की सक्रिय भूमिका पर केंद्रित पहल।'
        : 'An initiative focused on the active role of citizens and youth in nation-building.',
      tag: isHi ? 'राष्ट्रीय सुरक्षा' : 'National Security',
      src: '/images/home/leadership-parliament.jpg',
      link: '/national-security',
      accent: 'bg-[#E86B12]',
    },
    {
      title: isHi
        ? 'गाँव-गाँव जनसंपर्क एवं जन-संवाद कार्यक्रम तेज़'
        : 'Village Outreach & Public Connect Programmes Expanded',
      sub: isHi
        ? 'ग्रामीण स्तर पर जन-जागरूकता, स्वच्छता और सामुदायिक सहयोग का विस्तार।'
        : 'Expanding awareness, cleanliness, and community support at the village level.',
      tag: isHi ? 'अभियान अपडेट' : 'Campaign Update',
      src: '/images/campaign/gatividhi-sabha.jpg',
      link: '/campaigns',
      accent: 'bg-[#096817]',
    },
    {
      title: isHi
        ? 'आधुनिक भारत और विकसित राष्ट्र के विजन पर नई पहल'
        : 'New Outreach on Modern Infrastructure & Viksit Bharat Vision',
      sub: isHi
        ? 'तेज़ विकास, कनेक्टिविटी और आत्मनिर्भर भारत की दिशा में सकारात्मक संवाद।'
        : 'Positive dialogue on rapid infrastructure growth and self-reliant India.',
      tag: isHi ? 'विकास एवं प्रगति' : 'Development',
      src: '/images/home/viksit-vandebharat.jpg',
      link: '/modi-ansh',
      accent: 'bg-[#1C1917]',
    },
    {
      title: isHi
        ? 'युवा एवं सामाजिक जागरूकता शिविरों का आयोजन'
        : 'Youth & Social Awareness Camps Organized',
      sub: isHi
        ? 'शिक्षा, तकनीक और राष्ट्र सेवा के लिए युवा स्वयंसेवकों की बढ़ती भागीदारी।'
        : 'Growing participation of youth volunteers in education and national service.',
      tag: isHi ? 'युवा सहभागिता' : 'Youth Drive',
      src: '/images/about/activity-awareness.jpg',
      link: '/about',
      accent: 'bg-[#E86B12]',
    },
  ];

  return (
    <div className="overflow-x-hidden bg-white">
      {/* Hero Section */}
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
            className={`absolute inset-0 h-full w-full object-cover object-[center_35%] transition-opacity duration-700 ease-in-out ${
              activeVideo === index ? 'opacity-100' : 'opacity-0'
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

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 pb-24 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-xl">
            <div className="hero-animate inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1C1917]/75 px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E86B12]" aria-hidden="true" />
              <span>{isHi ? 'मिशन प्रोटेक्ट इंडिया • राष्ट्र प्रथम' : 'Mission Protect India • Nation First'}</span>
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

            <div className="hero-animate mt-6 grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E86B12] text-white sm:h-8 sm:w-8">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white sm:text-xs">
                    {isHi ? 'राष्ट्र प्रथम' : 'Nation First'}
                  </p>
                  <p className="text-xs text-orange-100/85 sm:text-[11px]">
                    {isHi ? 'सुरक्षित भारत' : 'Strong India'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1C1917] sm:h-8 sm:w-8">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white sm:text-xs">
                    {isHi ? 'सबका विकास' : 'Inclusive Growth'}
                  </p>
                  <p className="text-xs text-orange-100/85 sm:text-[11px]">
                    {isHi ? 'हर गाँव, हर घर' : 'Every Village'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#096817] text-white sm:h-8 sm:w-8">
                  <Flag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white sm:text-xs">
                    {isHi ? 'विकसित भारत' : 'Viksit Bharat'}
                  </p>
                  <p className="text-xs text-orange-100/85 sm:text-[11px]">
                    {isHi ? 'आत्मनिर्भर देश' : 'Self-Reliant'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. संगठन का परिचय (Organization Introduction) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Large Visual Showcase */}
          <div className="lg:col-span-7" data-aos="fade-up">
            <div className="grid gap-4 sm:grid-cols-12">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/about/hero-banner.jpg',
                    title: isHi ? 'मिशन प्रोटेक्ट इंडिया – राष्ट्र प्रथम' : 'Mission Protect India – Nation First',
                  })
                }
                className="group relative aspect-[16/11] overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-lg sm:col-span-12"
              >
                <img
                  src="/images/about/hero-banner.jpg"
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
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] shadow-md sm:col-span-6"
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
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] shadow-md sm:col-span-6"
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

          {/* Concise Intro Content */}
          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="100">
            <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'संगठन का परिचय' : 'About Organization'}</span>
            </span>

            <h2 className="mt-3 font-heading text-3xl font-black leading-tight text-[#1C1917] sm:text-4xl">
              {isHi ? 'मिशन प्रोटेक्ट इंडिया' : 'Mission Protect India'}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-stone-700">
              {isHi
                ? 'मिशन प्रोटेक्ट इंडिया एक जन-जागरूकता और राष्ट्र-निर्माण मंच है, जो हर नागरिक को देश की सुरक्षा, एकता और विकास की सकारात्मक विचारधारा से जोड़ने के लिए समर्पित है।'
                : 'Mission Protect India is a public awareness and nation-building platform dedicated to uniting citizens with a positive vision of national security, unity, and progress.'}
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  icon: Shield,
                  text: isHi ? 'राष्ट्रहित एवं राष्ट्रीय सुरक्षा सर्वोपरि' : 'National interest & security above all',
                  color: 'text-[#E86B12] bg-orange-50',
                },
                {
                  icon: HeartHandshake,
                  text: isHi ? 'गाँव, युवा और समाज के हर वर्ग से सीधा जुड़ाव' : 'Direct connect with villages, youth & society',
                  color: 'text-[#096817] bg-green-50',
                },
                {
                  icon: Sparkles,
                  text: isHi ? 'सशक्त, आत्मनिर्भर और विकसित भारत का विजन' : 'Vision for a strong, self-reliant India',
                  color: 'text-[#1C1917] bg-stone-100',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3.5 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-3.5"
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-[#1C1917]">{item.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isHi ? 'विस्तार से जानें' : 'Read More'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/join-us"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-[#1C1917] transition-colors hover:border-[#096817] hover:text-[#096817] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isHi ? 'अभियान से जुड़ें' : 'Join Us'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. मुख्य उद्देश्य (Main Objectives) */}
      <section className="border-y border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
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

          <div className="grid gap-6 lg:grid-cols-3">
            {objectives.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                  className="card-3d group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white text-left shadow-md transition-all hover:border-[#E86B12]"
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
                      className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm ${item.accent}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.tag}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-heading text-xl font-black text-[#1C1917]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.sub}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3.5 text-xs font-bold text-[#E86B12]">
                      <span>{isHi ? 'बड़ी तस्वीर देखें' : 'View Large Image'}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. प्रमुख अभियान (Key Campaigns) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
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

        <div className="grid gap-6 md:grid-cols-2">
          {campaigns.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="card-3d group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-lg"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                <div className="text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#096817] px-3 py-1 text-[11px] font-bold shadow-xs">
                    <Flag className="h-3 w-3" aria-hidden="true" />
                    <span>{item.tag}</span>
                  </span>
                  <h3 className="mt-2.5 font-heading text-xl font-black sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-200 sm:text-sm">{item.sub}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#E86B12]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. मोदी लाओ देश बचाओ (Modi Lao Desh Bachao) */}
      <section className="border-y border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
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
                  src: '/images/modi-loader.jpg',
                  title: isHi ? 'मोदी लाओ देश बचाओ — सशक्त नेतृत्व' : 'Modi Lao Desh Bachao — Strong Leadership',
                })
              }
              data-aos="fade-up"
              className="card-3d group relative aspect-[16/11] overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-lg lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
            >
              <img
                src="/images/modi-loader.jpg"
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
                data-aos="fade-up"
                data-aos-delay="80"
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
                data-aos="fade-up"
                data-aos-delay="140"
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
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div
          data-aos="fade-up"
          className="grid items-center gap-8 overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 shadow-lg sm:p-8 lg:grid-cols-12 lg:gap-12"
        >
          {/* Large Portrait */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/amit-shah.jpg',
                  title: isHi ? 'First Honouree – श्री अमित शाह जी' : 'First Honouree – Shri Amit Shah Ji',
                })
              }
              className="group relative block aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-md"
            >
              <img
                src="/images/amit-shah.jpg"
                alt={isHi ? 'श्री अमित शाह जी' : 'Shri Amit Shah Ji'}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>First Honouree</span>
              </span>
            </button>
          </div>

          {/* Details */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'मोदी अंश सम्मान' : 'Modi Ansh Recognition'}</span>
            </span>

            <h2 className="mt-3 font-heading text-3xl font-black leading-tight text-[#1C1917] sm:text-4xl">
              {isHi ? 'First Honouree – श्री अमित शाह जी' : 'First Honouree – Shri Amit Shah Ji'}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-stone-700">
              {isHi
                ? 'मिशन प्रोटेक्ट इंडिया ने अपनी ‘मोदी अंश’ विचारधारा के अंतर्गत माननीय श्री अमित शाह जी को प्रथम सम्मानित व्यक्तित्व (First Honouree) के रूप में चयनित किया है। आंतरिक सुरक्षा समन्वय, संवैधानिक एकीकरण और प्रभावी प्रशासनिक नेतृत्व में उनका योगदान इस मंच के सिद्धांतों को दर्शाता है।'
                : 'Under its Modi Ansh ideological concept, Mission Protect India recognizes Shri Amit Shah Ji as its First Honouree—highlighting his contribution to internal security coordination, constitutional integration, and decisive administrative execution.'}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                {
                  title: isHi ? 'आंतरिक सुरक्षा' : 'Internal Security',
                  sub: isHi ? 'मजबूत समन्वय व निर्णय' : 'Strong coordination',
                },
                {
                  title: isHi ? 'संवैधानिक एकीकरण' : 'Constitutional Unity',
                  sub: isHi ? 'एक भारत, श्रेष्ठ भारत' : 'National integration',
                },
                {
                  title: isHi ? 'सहकारिता नेतृत्व' : 'Cooperation Drive',
                  sub: isHi ? 'सशक्त ग्रामीण अर्थव्यवस्था' : 'Rural empowerment',
                },
              ].map((pill) => (
                <div
                  key={pill.title}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-4"
                >
                  <p className="font-heading text-sm font-black text-[#1C1917]">{pill.title}</p>
                  <p className="mt-1 text-xs text-stone-600">{pill.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/modi-ansh"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isHi ? 'पूरा विवरण पढ़ें' : 'Read Full Details'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. मीडिया गैलरी (Media Gallery) */}
      <section className="border-t border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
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

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="card-3d group relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-md"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <div>
                    <span className="inline-block rounded-full bg-[#E86B12] px-3 py-0.5 text-[11px] font-bold">
                      {item.tag}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-bold">{item.title}</h3>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#E86B12]">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. नवीनतम समाचार (Latest News) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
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

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Featured Large News Card */}
            <div
              data-aos="fade-up"
              className="card-3d group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-lg lg:col-span-6"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({ src: latestNews[0].src, title: latestNews[0].title })
                }
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917] text-left"
              >
                <img
                  src={latestNews[0].src}
                  alt={latestNews[0].title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span
                  className={`absolute left-5 top-5 rounded-full px-3.5 py-1 text-xs font-bold text-white shadow-sm ${latestNews[0].accent}`}
                >
                  {latestNews[0].tag}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-heading text-xl font-black leading-snug text-[#1C1917] sm:text-2xl">
                    {latestNews[0].title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {latestNews[0].sub}
                  </p>
                </div>
                <div className="mt-5 border-t border-stone-100 pt-4">
                  <Link
                    to={latestNews[0].link}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#E86B12] transition-colors hover:text-[#096817]"
                  >
                    <span>{isHi ? 'विस्तार से पढ़ें' : 'Read More'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Stacked News Cards */}
            <div className="grid gap-5 lg:col-span-6">
              {latestNews.slice(1).map((item, idx) => (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={(idx + 1) * 70}
                  className="card-3d group grid overflow-hidden rounded-3xl border border-stone-200 bg-stone-50/70 shadow-sm transition-colors hover:border-[#E86B12] sm:grid-cols-12"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917] sm:col-span-5 sm:aspect-auto sm:h-full"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>

                  <div className="flex flex-col justify-between p-5 sm:col-span-7">
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-bold text-white ${item.accent}`}
                      >
                        {item.tag}
                      </span>
                      <h3 className="mt-2 font-heading text-base font-black leading-snug text-[#1C1917] sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                        {item.sub}
                      </p>
                    </div>

                    <div className="mt-3 pt-2">
                      <Link
                        to={item.link}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#096817] transition-colors hover:text-[#E86B12]"
                      >
                        <span>{isHi ? 'और पढ़ें' : 'Read More'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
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
