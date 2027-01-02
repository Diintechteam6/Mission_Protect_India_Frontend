import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Flag,
  Globe,
  HeartHandshake,
  History,
  Landmark,
  Megaphone,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';
import { LightboxModal } from '../components/LightboxModal';

export function AboutPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const { content } = useSiteContent();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(
    isHi ? 'हमारे बारे में | Mission Protect India' : 'About Us | Mission Protect India',
    isHi
      ? 'Mission Protect India — राष्ट्र प्रथम | सुरक्षा सर्वोपरि। हमारा परिचय, स्थापना, विचारधारा, विजन, मोदी अंश और कार्यक्षेत्र।'
      : 'Mission Protect India — Nation First | Security Supreme. Our introduction, foundation, ideology, vision, Modi Ansh, and areas of work.'
  );

  const foundationMilestones = [
    {
      step: '01',
      title: isHi ? 'स्थापना एवं मूल विचार' : 'Foundation & Core Idea',
      desc: isHi
        ? 'राष्ट्रहित, सुरक्षा और जन-जागरूकता के उद्देश्य से समाज के जागरूक व देशभक्त नागरिकों के सामूहिक प्रयास से Mission Protect India की नींव रखी गई।'
        : 'Mission Protect India was founded through a collective civic effort to strengthen national security awareness, unity, and public responsibility.',
    },
    {
      step: '02',
      title: isHi ? 'देश की परिस्थितियाँ एवं प्रेरणा' : 'Inspiration & National Context',
      desc: isHi
        ? 'देश की आंतरिक व बाहरी सुरक्षा, राष्ट्रीय अखंडता और सांस्कृतिक चेतना को सुदृढ़ करने की आवश्यकता ने इस वैचारिक मंच को जन्म दिया।'
        : 'The need to reinforce national unity, security consciousness, and cultural roots inspired the creation of this platform.',
    },
    {
      step: '03',
      title: isHi ? 'शुरुआती प्राथमिकताएँ' : 'Early Priorities',
      desc: isHi
        ? 'शुरुआत में राष्ट्रीय सुरक्षा जागरूकता, नागरिक कर्तव्य, सामाजिक सद्भाव और युवा जुड़ाव को प्रमुख प्राथमिकता दी गई।'
        : 'Initially, priority was given to national security awareness, civic duty, social harmony, and youth engagement.',
    },
    {
      step: '04',
      title: isHi ? 'मोदी लाओ देश बचाओ अभियान' : 'Modi Lao Desh Bachao Campaign',
      desc: isHi
        ? 'देश में निर्णायक, पारदर्शी और राष्ट्र-समर्पित नेतृत्व के समर्थन में जन-संवाद और जागरूकता अभियान के रूप में इसकी शुरुआत हुई।'
        : 'Launched as a public dialogue and awareness drive supporting decisive, nation-first leadership.',
    },
    {
      step: '05',
      title: isHi ? 'सोच और कार्यक्षेत्र का विस्तार' : 'Growth & Evolution',
      desc: isHi
        ? 'समय के साथ संगठन की सोच गाँव-गाँव जनसंपर्क, महिला व युवा सहभागिता, विकास संवाद और ‘मोदी अंश’ जैसे राष्ट्रीय दृष्टिकोण तक विस्तृत हुई।'
        : 'Over time, the initiative expanded into village outreach, youth and women participation, development dialogue, and the Modi Ansh concept.',
    },
  ];

  const historicalPhotos = [
    {
      src: '/images/about/about-red-fort.jpg',
      title: isHi ? 'ऐतिहासिक विरासत एवं तिरंगा गौरव' : 'Historical Heritage & Tricolour Pride',
      tag: isHi ? 'विरासत' : 'Heritage',
    },
    {
      src: '/images/campaign/campaign-1.jpg',
      title: isHi ? 'तिरंगा यात्रा एवं जन-जागरूकता' : 'Tiranga Yatra & Public Awareness',
      tag: isHi ? 'जन अभियान' : 'Campaign',
    },
    {
      src: '/images/campaign/gatividhi-sabha.jpg',
      title: isHi ? 'ग्राम एवं नगर जन-संवाद सभा' : 'Village & Town Public Dialogue',
      tag: isHi ? 'जन-संवाद' : 'Dialogue',
    },
    {
      src: '/images/home/leadership-rally.jpg',
      title: isHi ? 'जनता का विश्वास और एकजुटता' : 'Public Trust & Unity',
      tag: isHi ? 'ऐतिहासिक झलक' : 'Archive',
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

  const areasOfWork = [
    {
      title: isHi ? 'राष्ट्रीय सुरक्षा जागरूकता' : 'National Security Awareness',
      sub: isHi ? 'देश की सुरक्षा, एकता और अखंडता के प्रति जन-चेतना।' : 'Public awareness for security and integrity.',
      src: '/images/national-security.jpg',
      icon: Shield,
      accent: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'सांस्कृतिक विरासत' : 'Cultural Heritage',
      sub: isHi ? 'भारतीय सभ्यता, संस्कृति और परंपराओं का संरक्षण।' : 'Preserving Indian civilization and traditions.',
      src: '/images/hero-ram-mandir.jpg',
      icon: Landmark,
      accent: 'bg-[#096817]',
    },
    {
      title: isHi ? 'सामाजिक सद्भाव' : 'Social Harmony',
      sub: isHi ? 'सर्वधर्म सम्मान, भाईचारा और सामाजिक न्याय।' : 'Mutual respect, brotherhood, and social justice.',
      src: '/images/about/activity-community.jpg',
      icon: HeartHandshake,
      accent: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'युवा सहभागिता' : 'Youth Engagement',
      sub: isHi ? 'राष्ट्र निर्माण में युवाओं की ऊर्जा और नेतृत्व।' : 'Channeling youth energy into nation building.',
      src: '/images/about/mission-youth.jpg',
      icon: Users,
      accent: 'bg-[#096817]',
    },
    {
      title: isHi ? 'राष्ट्रीय विकास' : 'National Development',
      sub: isHi ? 'आधुनिक बुनियादी ढाँचा और आत्मनिर्भर भारत।' : 'Modern infrastructure and self-reliant growth.',
      src: '/images/about/vision-india.jpg',
      icon: Building2,
      accent: 'bg-[#1C1917]',
    },
    {
      title: isHi ? 'नेतृत्व एवं सुशासन जागरूकता' : 'Leadership & Governance Awareness',
      sub: isHi ? 'सक्षम नेतृत्व, पारदर्शी प्रशासन और लोकतंत्र।' : 'Capable leadership and transparent governance.',
      src: '/images/home/leadership-parliament.jpg',
      icon: BookOpen,
      accent: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'जन-संवाद' : 'Public Dialogue',
      sub: isHi ? 'गाँव-गाँव और शहर-शहर में सीधा संवाद।' : 'Direct dialogue across villages and towns.',
      src: '/images/campaign/abhiyan-doorstep.jpg',
      icon: Megaphone,
      accent: 'bg-[#096817]',
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. Full-Width Hero Banner */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[460px]">
        <img
          src={content.pageImages.aboutHero}
          alt={isHi ? 'भारतीय संसद और तिरंगा' : 'Indian Parliament and Flag'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-[#1C1917]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold tracking-wider text-white shadow-md">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'Mission Protect India • परिचय' : 'Mission Protect India • About Us'}</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-black tracking-tight text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'हमारे बारे में' : 'About Us'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="mt-4 text-base font-bold tracking-wide text-orange-100 sm:text-xl">
              {isHi ? 'राष्ट्र प्रथम | सुरक्षा सर्वोपरि' : 'Nation First | Security Supreme'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Mission Protect India – हमारा परिचय */}
      <section
        id="objectives"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'हमारा परिचय' : 'Introduction'}</span>
            </span>

            <h2 className="mt-3 font-heading text-3xl font-black leading-tight text-[#1C1917] sm:text-4xl">
              {isHi ? 'Mission Protect India – हमारा परिचय' : 'Mission Protect India – Who We Are'}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700">
              <p>
                {isHi
                  ? 'Mission Protect India एक राष्ट्रहित केंद्रित सामाजिक एवं वैचारिक पहल है, जिसकी स्थापना भारत की राष्ट्रीय सुरक्षा, एकता, अखंडता, सांस्कृतिक विरासत, सामाजिक न्याय और समग्र विकास के प्रति जन-जागरूकता बढ़ाने के उद्देश्य से की गई है।'
                  : 'Mission Protect India is a nation-first social and ideological initiative established to raise public awareness about national security, unity, integrity, cultural heritage, social justice, and holistic development.'}
              </p>
              <p>
                {isHi
                  ? 'हमारा मानना है कि किसी भी राष्ट्र की वास्तविक शक्ति उसकी मजबूत राष्ट्रीय चेतना, सांस्कृतिक पहचान, सामाजिक एकता, सक्षम नेतृत्व और सुरक्षित भविष्य में निहित होती है।'
                  : 'We believe the true strength of a nation lies in strong national consciousness, cultural identity, social unity, capable leadership, and a secure future.'}
              </p>
              <p className="rounded-2xl border-l-4 border-[#E86B12] bg-stone-50 p-4 font-semibold text-[#1C1917]">
                {isHi
                  ? 'Mission Protect India का प्रयास है कि देश के नागरिकों में राष्ट्र के प्रति जिम्मेदारी, जागरूकता और सकारात्मक योगदान की भावना विकसित हो।'
                  : 'Mission Protect India strives to cultivate civic responsibility, awareness, and positive contribution toward the nation.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: content.pageImages.aboutIntro,
                  title: isHi ? 'भारतीय लोकतंत्र एवं राष्ट्र चेतना' : 'Indian Democracy & National Consciousness',
                })
              }
              className="group relative block aspect-[16/11] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] shadow-xl"
            >
              <img
                src={content.pageImages.aboutIntro}
                alt={isHi ? 'भारतीय संसद भवन' : 'Parliament of India'}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold text-white shadow-md">
                {isHi ? 'सशक्त लोकतंत्र, सुरक्षित राष्ट्र' : 'Strong Democracy, Secure Nation'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. हमारी स्थापना एवं पृष्ठभूमि */}
      <section className="border-y border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'स्थापना और यात्रा' : 'Foundation & Journey'}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'हमारी स्थापना एवं पृष्ठभूमि' : 'Our Foundation & Background'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-700">
              {isHi
                ? 'हम एक ऐसे भारत की कल्पना करते हैं जो अपनी सभ्यतागत जड़ों से जुड़ा रहे, सभी धर्मों एवं पंथों का सम्मान करे और आधुनिक विकास के साथ विश्व में अपनी मजबूत पहचान बनाए।'
                : 'We envision an India deeply rooted in its civilization, respecting all faiths, and building a strong global presence through modern development.'}
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Large Featured Historical Visual + 3 Photo Strip */}
            <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: historicalPhotos[0].src,
                    title: historicalPhotos[0].title,
                  })
                }
                className="card-3d group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-xl"
              >
                <img
                  src={historicalPhotos[0].src}
                  alt={historicalPhotos[0].title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="inline-block rounded-full bg-[#E86B12] px-3.5 py-1 text-[11px] font-bold shadow-sm">
                    {historicalPhotos[0].tag}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-black">
                    {historicalPhotos[0].title}
                  </h3>
                </div>
              </button>

              <div className="grid grid-cols-3 gap-3">
                {historicalPhotos.slice(1).map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedPhoto({ src: photo.src, title: photo.title })}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] text-left shadow-sm"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 truncate p-2.5 text-[11px] font-bold text-white">
                      {photo.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Connected Vertical Timeline */}
            <div className="relative space-y-4 pl-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-[#E86B12] before:via-stone-300 before:to-[#096817] lg:col-span-7">
              {foundationMilestones.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative rounded-3xl border border-stone-200 bg-white p-5 shadow-sm transition-all hover:border-[#E86B12] hover:shadow-md sm:p-6"
                >
                  <span
                    className={`absolute -left-[30px] top-6 flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-white shadow-md ring-4 ring-stone-50 ${
                      idx % 2 === 0 ? 'bg-[#E86B12]' : 'bg-[#096817]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-black text-[#1C1917] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. हमारी विचारधारा */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/about/thought-nation-first.jpg',
                  title: isHi ? 'हमारी विचारधारा — राष्ट्रहित सर्वोपरि' : 'Our Ideology — Nation First',
                })
              }
              className="group relative block aspect-[16/11] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] shadow-xl"
            >
              <img
                src="/images/about/thought-nation-first.jpg"
                alt={isHi ? 'हमारी विचारधारा' : 'Our Ideology'}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 rounded-full bg-[#096817] px-4 py-1.5 text-xs font-bold text-white shadow-md">
                {isHi ? 'एकता • सद्भाव • राष्ट्रहित' : 'Unity • Harmony • Nation First'}
              </span>
            </button>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'वैचारिक आधार' : 'Ideological Foundation'}</span>
            </span>

            <h2 className="mt-3 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'हमारी विचारधारा' : 'Our Ideology'}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700">
              <p>
                {isHi
                  ? 'हमारी विचारधारा का मूल आधार राष्ट्रहित है। हम मानते हैं कि भारत की सांस्कृतिक एवं सभ्यतागत पहचान का संरक्षण, राष्ट्रीय सुरक्षा, सामाजिक न्याय, सर्वधर्म सम्मान और समग्र विकास एक सशक्त राष्ट्र के आवश्यक आधार हैं।'
                  : 'National interest is the core of our ideology. Preserving India’s cultural and civilizational identity, national security, social justice, respect for all faiths, and holistic growth are essential pillars of a strong nation.'}
              </p>
              <p>
                {isHi
                  ? 'हमारी सोच किसी वर्ग, धर्म या समुदाय के विरुद्ध नहीं, बल्कि भारत की एकता, अखंडता और सभी नागरिकों के सम्मान के पक्ष में है।'
                  : 'Our thinking is not against any class, religion, or community; rather, it stands for India’s unity, integrity, and dignity for every citizen.'}
              </p>
              <p className="rounded-2xl border-l-4 border-[#096817] bg-stone-50 p-4 font-semibold text-[#1C1917]">
                {isHi
                  ? 'हमारा विश्वास है कि राष्ट्र की प्रगति तभी सार्थक है जब विकास के साथ सामाजिक सद्भाव, न्याय, सुरक्षा और नागरिकों की गरिमा भी सुनिश्चित हो।'
                  : 'Progress is truly meaningful only when development goes hand in hand with social harmony, justice, security, and citizen dignity.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. हमारा विजन */}
      <section
        id="vision"
        className="scroll-mt-24 bg-[#1C1917] py-14 text-white sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'भविष्य की दृष्टि' : 'Future Outlook'}</span>
            </span>

            <h2 className="mt-3 font-heading text-3xl font-black text-white sm:text-4xl">
              {isHi ? 'हमारा विजन' : 'Our Vision'}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-200">
              <p>
                {isHi
                  ? 'एक ऐसे भारत का निर्माण करने की वैचारिक पहल में योगदान देना जो सुरक्षित, समृद्ध, आत्मनिर्भर, विकसित और विश्व में सम्मानित हो।'
                  : 'To contribute toward building an India that is secure, prosperous, self-reliant, developed, and respected across the world.'}
              </p>
              <p>
                {isHi
                  ? 'ऐसा भारत जहाँ सांस्कृतिक विरासत सुरक्षित रहे, सभी नागरिकों को समान अवसर प्राप्त हों और राष्ट्रीय एकता तथा सामाजिक सद्भाव मजबूत हों।'
                  : 'An India where cultural heritage is protected, equal opportunities reach every citizen, and national unity and social harmony grow stronger.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: content.pageImages.aboutVision,
                  title: isHi ? 'हमारा विजन — विकसित और आधुनिक भारत' : 'Our Vision — Developed & Modern India',
                })
              }
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-white/20 shadow-2xl"
            >
              <img
                src={content.pageImages.aboutVision}
                alt={isHi ? 'आधुनिक और विकसित भारत' : 'Modern and Developed India'}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 rounded-full bg-[#096817] px-4 py-1.5 text-xs font-bold text-white shadow-md">
                {isHi ? 'सुरक्षित, समृद्ध एवं विकसित भारत' : 'Secure, Prosperous & Developed India'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. हमारे मूल सिद्धांत (Existing Core Values Section Preserved) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isHi ? 'हमारे आधार स्तंभ' : 'Guiding Pillars'}</span>
          </span>
          <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
            {isHi ? 'हमारे मूल सिद्धांत' : 'Our Core Principles'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 lg:flex-nowrap lg:justify-between lg:gap-1.5">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="flex items-center gap-1.5 lg:flex-1 lg:min-w-0">
                <div
                  className="card-3d flex w-full flex-col items-center rounded-2xl border border-stone-200 bg-white px-3 py-4 text-center shadow-sm"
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

      {/* 7. मोदी अंश – हमारी वैचारिक पहल */}
      <section className="border-y border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/modi-ansh-parliament.jpg',
                    title: isHi ? 'मोदी अंश – हमारी वैचारिक पहल' : 'Modi Ansh – Ideological Initiative',
                  })
                }
                className="group relative block aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] shadow-xl"
              >
                <img
                  src="/images/modi-ansh-parliament.jpg"
                  alt={isHi ? 'मोदी अंश वैचारिक पहल' : 'Modi Ansh Initiative'}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold text-white shadow-md">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isHi ? 'सात राष्ट्रीय सिद्धांत' : 'Seven Core Principles'}</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'वैचारिक पहल' : 'Ideological Initiative'}</span>
              </span>

              <h2 className="mt-3 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'मोदी अंश – हमारी वैचारिक पहल' : 'Modi Ansh – Our Ideological Initiative'}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700">
                <p>
                  {isHi
                    ? 'मोदी अंश Mission Protect India द्वारा परिकल्पित एक वैचारिक पहल है, जिसका उद्देश्य भारत के भविष्य के नेतृत्व को कुछ स्पष्ट राष्ट्रीय सिद्धांतों के आधार पर समझना और परखना है।'
                    : 'Modi Ansh is an ideological concept envisioned by Mission Protect India to evaluate and understand India’s future leadership through clear national principles.'}
                </p>
                <p>
                  {isHi
                    ? 'यह अवधारणा सनातन सभ्यतागत चेतना, सर्वधर्म सम्मान, सामाजिक न्याय, राष्ट्र प्रथम, राष्ट्रीय सुरक्षा, विकास और वैश्विक नेतृत्व जैसे सात मूल सिद्धांतों पर आधारित है।'
                    : 'It rests on seven core principles: Sanatan civilizational consciousness, respect for all faiths, social justice, Nation First, national security, development, and global leadership.'}
                </p>
                <p>
                  {isHi
                    ? 'मोदी अंश के माध्यम से Mission Protect India ऐसे नेतृत्व और सार्वजनिक योगदान को प्रोत्साहित करना चाहता है जो इन सिद्धांतों के अनुरूप हों।'
                    : 'Through Modi Ansh, Mission Protect India seeks to encourage leadership and public contribution aligned with these principles.'}
                </p>
              </div>

              <div className="mt-7">
                <Link
                  to="/modi-ansh"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  <span>Explore Modi Ansh</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. हमारा कार्यक्षेत्र (Our Areas of Work) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'प्रमुख क्षेत्र' : 'Key Focus Areas'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'हमारा कार्यक्षेत्र (Our Areas of Work)' : 'Our Areas of Work'}
            </h2>
          </div>
          <Link
            to="/activities"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#096817] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>{isHi ? 'सभी गतिविधियाँ देखें' : 'View All Activities'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {/* Row 1: 2 Large Spotlight Image Cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-12">
            {areasOfWork.slice(0, 2).map((area, idx) => {
              const Icon = area.icon;
              return (
                <button
                  key={area.title}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: area.src, title: area.title })}
                  className={`card-3d group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] text-left shadow-lg sm:aspect-[16/10] sm:rounded-3xl lg:aspect-auto lg:min-h-[340px] ${
                    idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                  }`}
                >
                  <img
                    src={area.src}
                    alt={area.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:gap-4 sm:p-6">
                    <div className="min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm sm:gap-1.5 sm:px-3.5 sm:py-1 sm:text-xs ${area.accent}`}
                      >
                        <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span className="truncate">{area.title}</span>
                      </span>
                      <p className="mt-1.5 line-clamp-2 text-[11px] font-medium text-stone-100 sm:mt-2.5 sm:line-clamp-none sm:text-base">
                        {area.sub}
                      </p>
                    </div>
                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#E86B12] sm:flex">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Row 2: 3 Clean Editorial Image Cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
            {areasOfWork.slice(2, 5).map((area, idx) => {
              const Icon = area.icon;
              return (
                <button
                  key={area.title}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: area.src, title: area.title })}
                  className={`card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-md transition-colors hover:border-[#E86B12] sm:rounded-3xl ${
                    idx === 2 ? 'col-span-2 md:col-span-1' : 'col-span-1'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    <img
                      src={area.src}
                      alt={area.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-4 sm:top-4 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px] ${area.accent}`}
                    >
                      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>{isHi ? 'कार्यक्षेत्र' : 'Focus Area'}</span>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                    <div>
                      <h3 className="font-heading text-sm font-black leading-snug text-[#1C1917] sm:text-xl">
                        {area.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11px] text-stone-600 sm:mt-1.5 sm:line-clamp-none sm:text-sm">
                        {area.sub}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Row 3: 2 Wide Horizontal Split Cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-2">
            {areasOfWork.slice(5, 7).map((area) => {
              const Icon = area.icon;
              return (
                <button
                  key={area.title}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: area.src, title: area.title })}
                  className="card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 text-left shadow-md transition-colors hover:border-[#E86B12] sm:grid sm:grid-cols-12 sm:rounded-3xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917] sm:col-span-5 sm:aspect-auto sm:min-h-[200px]">
                    <img
                      src={area.src}
                      alt={area.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-3 sm:col-span-7 sm:p-6">
                    <span
                      className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-2xs sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px] ${area.accent}`}
                    >
                      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>{isHi ? 'जन-जागरूकता' : 'Awareness'}</span>
                    </span>
                    <h3 className="mt-2 font-heading text-sm font-black leading-snug text-[#1C1917] sm:mt-3 sm:text-xl">
                      {area.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-600 sm:mt-1.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                      {area.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
