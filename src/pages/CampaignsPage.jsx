import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flag,
  HeartHandshake,
  Laptop,
  Leaf,
  Megaphone,
  MessageSquare,
  Mic2,
  Newspaper,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';

export function CampaignsPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const { content } = useSiteContent();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(
    isHi ? 'अभियान एवं गतिविधियाँ | Mission Protect India' : 'Campaigns & Activities | Mission Protect India',
    isHi
      ? 'Mission Protect India के प्रमुख राष्ट्रीय अभियान, संगठनात्मक गतिविधियाँ, मोदी अंश पहल, जनजागरूकता कार्यक्रम और सामाजिक सेवा कार्य।'
      : 'Major national campaigns, organizational activities, Modi Ansh initiatives, awareness programs, and social service activities of Mission Protect India.'
  );

  const modiLaoDetails = [
    {
      label: isHi ? 'शुरुआत एवं उद्देश्य' : 'Launch & Objective',
      text: isHi
        ? 'देश में निर्णायक, पारदर्शी और राष्ट्र-समर्पित नेतृत्व के समर्थन में जन-जागरूकता एवं जन-संवाद अभियान के रूप में इसकी शुरुआत की गई।'
        : 'Launched as a public awareness and dialogue campaign supporting decisive, transparent, and nation-first leadership.',
    },
    {
      label: isHi ? 'तत्कालीन परिस्थितियाँ एवं चिंताएँ' : 'Concerns & Context',
      text: isHi
        ? 'राष्ट्रीय सुरक्षा, आंतरिक स्थिरता, भ्रष्टाचार-मुक्त प्रशासन और तेज़ बुनियादी विकास की आवश्यकता को लेकर संगठन ने जन-चेतना का आह्वान किया।'
        : 'Addressed public concerns around national security, internal stability, clean governance, and rapid development.',
    },
    {
      label: isHi ? 'प्रमुख संदेश और नारे' : 'Key Messages & Slogans',
      text: isHi
        ? '“मोदी लाओ देश बचाओ”, “राष्ट्र प्रथम, सुरक्षा सर्वोपरि” और “सशक्त नेतृत्व, सुरक्षित भारत” जैसे संदेश जन-जन तक पहुँचाए गए।'
        : 'Spread core messages such as “Modi Lao Desh Bachao”, “Nation First, Security Supreme”, and “Strong Leadership, Secure India”.',
    },
    {
      label: isHi ? 'कार्यक्रम, पोस्टर-वीडियो व मीडिया' : 'Programs, Media & Posters',
      text: isHi
        ? 'जन-संवाद सभाएँ, तिरंगा यात्राएँ, पोस्टर-बैनर अभियान, डिजिटल वीडियो संदेश और स्थानीय प्रेस एवं मीडिया कवरेज के माध्यम से व्यापक जनसंपर्क किया गया।'
        : 'Included public rallies, Tiranga Yatras, posters/banners, digital video outreach, and local press coverage.',
    },
  ];

  const nationalCampaigns = [
    {
      title: isHi ? 'राष्ट्रीय सुरक्षा जागरूकता अभियान' : 'National Security Awareness Campaign',
      src: '/images/campaign/security-awareness.jpg',
      icon: Shield,
      accent: 'bg-[#E86B12]',
      points: [
        isHi ? 'राष्ट्रीय सुरक्षा के प्रति नागरिक जागरूकता।' : 'Citizen awareness toward national security.',
        isHi ? 'सीमाओं और संप्रभुता का महत्व।' : 'Importance of borders and national sovereignty.',
        isHi ? 'आंतरिक सुरक्षा संबंधी जनसंवाद।' : 'Public dialogue on internal security.',
        isHi ? 'सुरक्षा बलों के प्रति सम्मान और नागरिक जिम्मेदारी।' : 'Respect for security forces and civic duty.',
      ],
    },
    {
      title: isHi ? 'राष्ट्र प्रथम अभियान' : 'Nation First Campaign',
      src: '/images/campaign/nation-first-drive.jpg',
      icon: Flag,
      accent: 'bg-[#096817]',
      points: [
        isHi ? 'राष्ट्रहित को सर्वोपरि रखने का संदेश।' : 'Message of placing national interest above all.',
        isHi ? 'नागरिक कर्तव्यों के प्रति जागरूकता।' : 'Awareness of fundamental civic duties.',
        isHi ? 'राष्ट्रीय एकता और अखंडता।' : 'Strengthening national unity and integrity.',
        isHi ? 'जिम्मेदार नागरिकता को प्रोत्साहन।' : 'Encouraging responsible citizenship.',
      ],
    },
    {
      title: isHi ? 'सामाजिक सद्भाव एवं न्याय अभियान' : 'Social Harmony & Justice Campaign',
      src: '/images/campaign/social-harmony.jpg',
      icon: HeartHandshake,
      accent: 'bg-[#1C1917]',
      points: [
        isHi ? 'सभी धर्मों और पंथों का सम्मान।' : 'Respect for all religions and faiths.',
        isHi ? 'सामाजिक एकता और भाईचारा।' : 'Social unity and brotherhood.',
        isHi ? 'समान अवसर एवं सामाजिक न्याय।' : 'Equal opportunity and social justice.',
        isHi ? 'समाज में सकारात्मक संवाद।' : 'Positive dialogue across society.',
      ],
    },
  ];

  const orgActivities = [
    {
      title: isHi ? 'राष्ट्रीय सम्मेलन' : 'National Conferences',
      desc: isHi
        ? 'राष्ट्रीय मुद्दों, सुरक्षा, विकास और नेतृत्व पर सम्मेलन।'
        : 'Conferences on national issues, security, development, and leadership.',
      src: '/images/campaign/national-conference.jpg',
      icon: Users,
      accent: 'bg-[#E86B12]',
    },
    {
      title: isHi ? 'विचार गोष्ठियाँ' : 'Seminars & Roundtables',
      desc: isHi
        ? 'राष्ट्रीय एवं सामाजिक विषयों पर विशेषज्ञों के साथ चर्चा।'
        : 'Discussions with experts on national and social subjects.',
      src: '/images/campaign/seminar-dialogue.jpg',
      icon: MessageSquare,
      accent: 'bg-[#096817]',
    },
    {
      title: isHi ? 'प्रेस कॉन्फ्रेंस' : 'Press Conferences',
      desc: isHi
        ? 'संगठन के विचारों, अभियानों और गतिविधियों की जानकारी मीडिया तक पहुँचाना।'
        : 'Sharing organizational views, campaigns, and activities with the media.',
      src: '/images/campaign/press-conference.jpg',
      icon: Mic2,
      accent: 'bg-[#1C1917]',
    },
    {
      title: isHi ? 'जनसंपर्क कार्यक्रम' : 'Public Outreach Programs',
      desc: isHi
        ? 'नागरिकों से संवाद और संगठन के उद्देश्यों की जानकारी।'
        : 'Direct dialogue with citizens and sharing organizational objectives.',
      src: '/images/campaign/public-outreach.jpg',
      icon: Megaphone,
      accent: 'bg-[#E86B12]',
    },
  ];

  const modiAnshActivities = [
    isHi ? 'मोदी अंश की अवधारणा का सार्वजनिक परिचय।' : 'Public introduction of the Modi Ansh concept.',
    isHi ? 'मोदी अंश के सात मूल सिद्धांतों पर विचार गोष्ठियाँ।' : 'Seminars on the seven core principles of Modi Ansh.',
    isHi ? 'राष्ट्रीय नेतृत्व पर संवाद एवं अध्ययन।' : 'Dialogue and study on national leadership.',
    isHi ? 'मोदी अंश सम्मान समारोह।' : 'Modi Ansh Felicitation Ceremony.',
    isHi
      ? 'प्रथम सम्मानित व्यक्ति श्री अमित शाह जी से संबंधित दस्तावेज और कार्यक्रम।'
      : 'Documentation and programs related to First Honouree Shri Amit Shah Ji.',
    isHi ? 'भविष्य के नेतृत्व के लिए निर्धारित मानदंडों पर चर्चा।' : 'Discussions on leadership benchmarks for the future.',
    isHi ? 'मोदी अंश से संबंधित लेख, वीडियो और वैचारिक दस्तावेज।' : 'Articles, videos, and ideological documents on Modi Ansh.',
  ];

  const awarenessPrograms = [
    { title: isHi ? 'राष्ट्रीय सुरक्षा जागरूकता' : 'National Security Awareness', icon: Shield, color: 'bg-[#E86B12]' },
    { title: isHi ? 'साइबर सुरक्षा जागरूकता' : 'Cyber Security Awareness', icon: ShieldCheck, color: 'bg-[#1C1917]' },
    { title: isHi ? 'संविधान एवं नागरिक कर्तव्य जागरूकता' : 'Constitution & Civic Duty', icon: Scale, color: 'bg-[#096817]' },
    { title: isHi ? 'सामाजिक सद्भाव' : 'Social Harmony', icon: HeartHandshake, color: 'bg-[#E86B12]' },
    { title: isHi ? 'महिला सशक्तीकरण' : 'Women Empowerment', icon: Users, color: 'bg-[#096817]' },
    { title: isHi ? 'युवाओं में नेतृत्व विकास' : 'Youth Leadership Development', icon: Compass, color: 'bg-[#1C1917]' },
    { title: isHi ? 'पर्यावरण संरक्षण' : 'Environmental Conservation', icon: Leaf, color: 'bg-[#096817]' },
    { title: isHi ? 'शिक्षा एवं डिजिटल साक्षरता' : 'Education & Digital Literacy', icon: Laptop, color: 'bg-[#E86B12]' },
  ];

  const socialServices = [
    {
      title: isHi ? 'रक्तदान एवं स्वास्थ्य सेवा शिविर' : 'Blood Donation & Health Camps',
      sub: isHi ? 'जरूरतमंदों के लिए स्वैच्छिक रक्तदान व स्वास्थ्य सहायता।' : 'Voluntary blood donation and medical support.',
      src: '/images/campaign/seva-blood-camp.jpg',
      tag: isHi ? 'स्वास्थ्य सेवा' : 'Healthcare',
    },
    {
      title: isHi ? 'वृक्षारोपण एवं हरित ग्राम अभियान' : 'Tree Plantation & Green Village',
      sub: isHi ? 'गाँव-गाँव में पौधारोपण और पर्यावरण संरक्षण।' : 'Community tree plantation and eco-care.',
      src: '/images/campaign/seva-plantation.jpg',
      tag: isHi ? 'पर्यावरण' : 'Environment',
    },
    {
      title: isHi ? 'शिक्षा एवं बाल साक्षरता सहयोग' : 'Education & Child Literacy',
      sub: isHi ? 'बच्चों की पढ़ाई, मार्गदर्शन और डिजिटल साक्षरता।' : 'Guiding children in education and literacy.',
      src: '/images/campaign/seva-education.jpg',
      tag: isHi ? 'शिक्षा सेवा' : 'Education',
    },
    {
      title: isHi ? 'स्वच्छता एवं जन-श्रमदान' : 'Cleanliness & Community Shramdaan',
      sub: isHi ? 'सार्वजनिक स्थलों की स्वच्छता में सामूहिक भागीदारी।' : 'Collective cleanliness drives in public spaces.',
      src: '/images/campaign/seva-cleanliness.jpg',
      tag: isHi ? 'स्वच्छता' : 'Cleanliness',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[460px]">
        <img
          src={content.pageImages.campaignsHero}
          alt={isHi ? 'अभियान एवं गतिविधियाँ' : 'Campaigns & Activities'}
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
              <span>{isHi ? 'Mission Protect India • जन अभियान' : 'Mission Protect India • Campaigns'}</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-black tracking-tight text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'अभियान एवं गतिविधियाँ' : 'Campaigns & Activities'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="mt-4 text-base font-medium text-stone-100 sm:text-lg">
              {isHi
                ? 'राष्ट्रीय अभियान, संगठनात्मक संवाद, जनजागरूकता कार्यक्रम और सामाजिक सेवा कार्य।'
                : 'National campaigns, organizational dialogues, awareness drives, and social service initiatives.'}
            </p>
          </div>
        </div>
      </section>

      {/* 1. प्रमुख राष्ट्रीय अभियान – Featured: मोदी लाओ देश बचाओ अभियान */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'प्रमुख राष्ट्रीय अभियान' : 'Major National Campaigns'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'मोदी लाओ देश बचाओ अभियान' : 'Modi Lao Desh Bachao Campaign'}
            </h2>
          </div>
          <Link
            to="/media"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-bold text-[#1C1917] shadow-2xs transition-colors hover:border-[#E86B12] hover:bg-[#E86B12] hover:text-white sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>{isHi ? 'पोस्टर, वीडियो व मीडिया देखें' : 'View Posters, Videos & Media'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Large Campaign Visuals */}
          <div className="space-y-4 lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/campaign/modi-lao-rally.jpg',
                  title: isHi ? 'मोदी लाओ देश बचाओ जन-अभियान' : 'Modi Lao Desh Bachao Public Rally',
                })
              }
              className="card-3d group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-xl"
            >
              <img
                src="/images/campaign/modi-lao-rally.jpg"
                alt={isHi ? 'मोदी लाओ देश बचाओ अभियान' : 'Modi Lao Desh Bachao Campaign'}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="inline-block rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold">
                  {isHi ? 'जन-आंदोलन' : 'Mass Campaign'}
                </span>
                <p className="mt-2 font-heading text-xl font-black">
                  {isHi ? 'सशक्त नेतृत्व, सुरक्षित राष्ट्र' : 'Strong Leadership, Secure Nation'}
                </p>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/campaign/campaign-1.jpg',
                    title: isHi ? 'तिरंगा यात्रा एवं बैनर अभियान' : 'Tiranga Yatra & Banner Drive',
                  })
                }
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] text-left shadow-md"
              >
                <img
                  src="/images/campaign/campaign-1.jpg"
                  alt={isHi ? 'अभियान पोस्टर एवं रैली' : 'Campaign Poster & Rally'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white">
                  {isHi ? 'रैली एवं पोस्टर' : 'Rally & Posters'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/home/campaign-stage.jpg',
                    title: isHi ? 'मीडिया कवरेज एवं जनसभा' : 'Media Coverage & Public Stage',
                  })
                }
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 bg-[#1C1917] text-left shadow-md"
              >
                <img
                  src="/images/home/campaign-stage.jpg"
                  alt={isHi ? 'मीडिया कवरेज' : 'Media Coverage'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white">
                  {isHi ? 'कार्यक्रम व मीडिया' : 'Programs & Media'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Clear Details */}
          <div className="grid gap-4 lg:col-span-6">
            {modiLaoDetails.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-3xl border border-stone-200 bg-stone-50 p-5 shadow-xs transition-colors hover:border-[#E86B12]"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white ${
                      idx % 2 === 0 ? 'bg-[#E86B12]' : 'bg-[#096817]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg font-black text-[#1C1917]">{item.label}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Other National Campaigns */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3">
          {nationalCampaigns.map((camp, idx) => {
            const Icon = camp.icon;
            return (
              <div
                key={camp.title}
                className={`card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-md transition-colors hover:border-[#E86B12] sm:rounded-3xl ${
                  idx === 2 ? 'col-span-2 lg:col-span-1' : 'col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto({ src: camp.src, title: camp.title })}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 text-left"
                >
                  <img
                    src={camp.src}
                    alt={camp.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-4 sm:top-4 sm:gap-1.5 sm:px-3.5 sm:py-1 sm:text-xs ${camp.accent}`}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    <span>{isHi ? 'राष्ट्रीय अभियान' : 'National Drive'}</span>
                  </span>
                </button>

                <div className="flex-1 p-3 sm:p-6">
                  <h3 className="font-heading text-sm font-black leading-snug text-[#1C1917] sm:text-xl">
                    {camp.title}
                  </h3>
                  <ul className="mt-2 space-y-1.5 sm:mt-4 sm:space-y-2.5">
                    {camp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5 text-[11px] text-stone-700 sm:gap-2.5 sm:text-sm">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#096817] sm:h-4 sm:w-4"
                          aria-hidden="true"
                        />
                        <span className="line-clamp-2 sm:line-clamp-none">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. संगठनात्मक गतिविधियाँ (Organizational Activities) */}
      <section className="border-y border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'संवाद एवं सम्मेलन' : 'Dialogue & Conferences'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'संगठनात्मक गतिविधियाँ' : 'Organizational Activities'}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2">
            {orgActivities.map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.title}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: act.src, title: act.title })}
                  className="card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-md transition-colors hover:border-[#E86B12] sm:rounded-3xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917]">
                    <img
                      src={act.src}
                      alt={act.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-4 sm:top-4 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs ${act.accent}`}
                    >
                      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span className="truncate">{act.title}</span>
                    </span>
                  </div>
                  <div className="p-3 sm:p-5">
                    <p className="line-clamp-2 text-[11px] font-medium text-stone-700 sm:line-clamp-none sm:text-base">
                      {act.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. मोदी अंश से संबंधित गतिविधियाँ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/campaign/modi-ansh-activity.jpg',
                  title: isHi ? 'मोदी अंश से संबंधित गतिविधियाँ' : 'Modi Ansh Activities',
                })
              }
              className="card-3d group relative block aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-xl"
            >
              <img
                src="/images/campaign/modi-ansh-activity.jpg"
                alt={isHi ? 'मोदी अंश गतिविधियाँ' : 'Modi Ansh Activities'}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isHi ? 'मोदी अंश पहल' : 'Modi Ansh Initiative'}</span>
                </span>
                <p className="mt-2 font-heading text-lg font-bold">
                  {isHi ? 'नेतृत्व, सिद्धांत एवं सम्मान समारोह' : 'Leadership, Principles & Felicitation'}
                </p>
              </div>
            </button>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'वैचारिक कार्यक्रम' : 'Ideological Programs'}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'मोदी अंश से संबंधित गतिविधियाँ' : 'Modi Ansh Related Activities'}
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {modiAnshActivities.map((item, idx) => (
                <div
                  key={item}
                  className={`flex items-start gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 ${
                    idx === modiAnshActivities.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white ${
                      idx % 2 === 0 ? 'bg-[#E86B12]' : 'bg-[#096817]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-[#1C1917]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                to="/modi-ansh"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>{isHi ? 'मोदी अंश पेज देखें' : 'Explore Modi Ansh'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. जनजागरूकता कार्यक्रम (Awareness Programs) */}
      <section className="border-y border-stone-200 bg-[#1C1917] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'नागरिक चेतना' : 'Civic Consciousness'}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-black text-white sm:text-4xl">
              {isHi ? 'जनजागरूकता कार्यक्रम (Awareness Programs)' : 'Awareness Programs'}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {awarenessPrograms.map((prog) => {
              const Icon = prog.icon;
              return (
                <div
                  key={prog.title}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-xs transition-colors hover:border-[#E86B12] sm:gap-4 sm:p-5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm sm:h-12 sm:w-12 ${prog.color}`}
                  >
                    <Icon className="h-4 w-4 sm:h-6 sm:w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xs font-bold leading-snug text-white sm:text-base">
                    {prog.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. सामाजिक सेवा गतिविधियाँ (Social Service Activities) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'समाज सेवा' : 'Community Service'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'सामाजिक सेवा गतिविधियाँ' : 'Social Service Activities'}
            </h2>
          </div>
          <Link
            to="/join-us"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#096817] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>{isHi ? 'सेवा अभियान से जुड़ें' : 'Join Service Drives'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2">
          {socialServices.map((svc) => (
            <button
              key={svc.src}
              type="button"
              onClick={() => setSelectedPhoto({ src: svc.src, title: svc.title })}
              className="card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-md transition-colors hover:border-[#E86B12] sm:rounded-3xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917]">
                <img
                  src={svc.src}
                  alt={svc.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2.5 top-2.5 inline-block rounded-full bg-[#096817] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-[11px]">
                  {svc.tag}
                </span>
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:gap-4 sm:p-5">
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-black leading-snug text-[#1C1917] sm:text-xl">
                    {svc.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] text-stone-600 sm:line-clamp-none sm:text-sm">
                    {svc.sub}
                  </p>
                </div>
                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 text-[#1C1917] transition-colors group-hover:bg-[#E86B12] group-hover:text-white sm:flex">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
