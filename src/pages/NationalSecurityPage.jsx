import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Flag,
  HeartHandshake,
  Lock,
  Route,
  Shield,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';

export function NationalSecurityPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const { content } = useSiteContent();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(
    isHi ? 'राष्ट्रीय सुरक्षा | Mission Protect India' : 'National Security | Mission Protect India',
    isHi
      ? 'सीमा सुरक्षा सम्मान, साइबर सुरक्षा जागरूकता, आपदा प्रबंधन तैयारी और राष्ट्र निर्माण में नागरिकों की भूमिका।'
      : 'Border security respect, cyber safety awareness, disaster preparedness, and the role of citizens in national security.'
  );

  const securityPillars = [
    {
      title: isHi ? 'सीमा सुरक्षा एवं संप्रभुता' : 'Border Security & Sovereignty',
      tag: isHi ? 'सीमा सम्मान' : 'Border Vigilance',
      src: '/images/security/security-border.jpg',
      icon: Shield,
      accent: 'bg-[#0F2942]',
      summary: isHi
        ? 'देश की सीमाओं पर तैनात सुरक्षा बलों के समर्पण के प्रति सम्मान तथा सीमावर्ती क्षेत्रों के विकास और राष्ट्रीय अखंडता के प्रति नागरिक जागरूकता।'
        : 'Respect for the dedication of forces guarding our borders and public awareness of border-area development and national integrity.',
      points: [
        isHi ? 'सीमा सुरक्षा बलों के सेवा-भाव के प्रति सम्मान।' : 'Respect for the service of border forces.',
        isHi ? 'राष्ट्रीय एकता और संप्रभुता का महत्व समझना।' : 'Understanding national unity and sovereignty.',
      ],
    },
    {
      title: isHi ? 'साइबर एवं डिजिटल सुरक्षा' : 'Cyber & Digital Security',
      tag: isHi ? 'डिजिटल सुरक्षा' : 'Cyber Safety',
      src: '/images/security/security-cyber.jpg',
      icon: Lock,
      accent: 'bg-[#E86B12]',
      summary: isHi
        ? 'आधुनिक डिजिटल युग में ऑनलाइन धोखाधड़ी से बचाव, व्यक्तिगत डेटा की सुरक्षा, और किसी भी सूचना या समाचार को साझा करने से पहले तथ्य-जांच की आदत।'
        : 'Preventing online fraud, protecting personal data, and verifying information before forwarding in the digital age.',
      points: [
        isHi ? 'ओटीपी, पासवर्ड और डिजिटल लेन-देन की सावधानी।' : 'Safe practices for OTPs, passwords, and digital payments.',
        isHi ? 'अफवाहों से बचाव और आधिकारिक स्रोतों से सत्यापन।' : 'Avoiding misinformation by verifying with official sources.',
      ],
    },
    {
      title: isHi ? 'आपदा प्रबंधन एवं राहत तैयारी' : 'Disaster Management & Relief',
      tag: isHi ? 'जन-सुरक्षा' : 'Disaster Readiness',
      src: '/images/security/security-disaster.jpg',
      icon: AlertTriangle,
      accent: 'bg-[#096817]',
      summary: isHi
        ? 'बाढ़, भूकंप या अन्य प्राकृतिक आपदाओं के समय सामुदायिक सतर्कता, सुरक्षित निकासी की जानकारी और राहत-बचाव कर्मियों के साथ सकारात्मक सहयोग।'
        : 'Community preparedness during floods or natural calamities, safe evacuation awareness, and cooperation with rescue teams.',
      points: [
        isHi ? 'आपदा के समय स्थानीय स्तर पर आपसी मदद व धैर्य।' : 'Local community support and calm coordination during crises.',
        isHi ? 'राहत एवं बचाव दलों के निर्देशों का पालन।' : 'Following guidelines of trained rescue teams.',
      ],
    },
    {
      title: isHi ? 'नागरिकों की भूमिका एवं एकता' : 'Role of Citizens & Unity',
      tag: isHi ? 'नागरिक कर्तव्य' : 'Civic Duty',
      src: '/images/security/security-citizens.jpg',
      icon: Users,
      accent: 'bg-[#0F2942]',
      summary: isHi
        ? 'एक सुरक्षित राष्ट्र की नींव जागरूक नागरिकों से बनती है। युवाओं की भागीदारी, सामाजिक सद्भाव और संविधान के प्रति सम्मान राष्ट्रीय सुरक्षा को मजबूत करते हैं।'
        : 'A secure nation rests on aware citizens. Youth participation, social harmony, and respect for constitutional duties strengthen security.',
      points: [
        isHi ? 'राष्ट्रीय एकता और सामाजिक सद्भाव को बढ़ावा।' : 'Promoting national unity and social harmony.',
        isHi ? 'सार्वजनिक संपत्ति व पर्यावरण की रक्षा में सहयोग।' : 'Protecting public property and shared surroundings.',
      ],
    },
  ];

  const currentActivities = [
    isHi
      ? 'नागरिकों और युवाओं के साथ राष्ट्रीय एकता एवं कर्तव्य पर जन-संवाद।'
      : 'Public dialogue with citizens and youth on national unity and civic duty.',
    isHi
      ? 'डिजिटल साक्षरता व ऑनलाइन ठगी से बचाव के लिए सामान्य जागरूकता संदेश।'
      : 'General awareness messaging on digital literacy and online fraud prevention.',
    isHi
      ? 'आधिकारिक सरकारी स्रोतों (PIB, MHA) से जानकारी सत्यापित करने की पहल।'
      : 'Encouraging verification of news through official sources before sharing.',
  ];

  const proposedActivities = [
    isHi
      ? 'प्रस्तावित: ग्रामीण एवं विद्यालय स्तर पर साइबर सुरक्षा जागरूकता कार्यशालाएँ।'
      : 'Proposed: Cyber safety awareness workshops in villages and schools.',
    isHi
      ? 'प्रस्तावित: स्थानीय स्तर पर आपदा तैयारी और प्राथमिक सहायता जागरूकता सत्र।'
      : 'Proposed: Community disaster preparedness and first-aid awareness sessions.',
    isHi
      ? 'प्रस्तावित: युवाओं के लिए राष्ट्रीय सुरक्षा एवं नागरिक जिम्मेदारी संवाद श्रृंखला।'
      : 'Proposed: Youth dialogue series on national security and civic responsibility.',
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero Banner (Navy Blue + Saffron + White + Green) */}
      <section className="relative flex min-h-[400px] items-center overflow-hidden bg-[#0F2942] text-white sm:min-h-[480px]">
        <img
          src={content.pageImages.securityHero}
          alt={isHi ? 'भारतीय सुरक्षा बल, तिरंगा और हिमालयी सीमा' : 'Indian Forces, Flag and Himalayan Border'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F2942]/92 via-[#0F2942]/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/80 via-transparent to-[#0F2942]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold tracking-wider text-white shadow-md">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'Mission Protect India • राष्ट्रीय सुरक्षा' : 'Mission Protect India • National Security'}</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-black text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'राष्ट्रीय सुरक्षा एवं नागरिक जागरूकता' : 'National Security & Civic Awareness'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="mt-4 text-base font-medium text-slate-100 sm:text-xl">
              {isHi
                ? 'देश की एकता, संप्रभुता, साइबर सुरक्षा और आपदा तैयारी में प्रत्येक नागरिक की सकारात्मक भूमिका।'
                : 'Every citizen’s positive role in national unity, sovereignty, cyber safety, and disaster readiness.'}
            </p>
          </div>
        </div>
      </section>

      {/* 2-5. चार मुख्य सुरक्षा स्तंभ (Border, Cyber, Disaster, Citizens) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2942]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F2942]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isHi ? 'प्रमुख सुरक्षा स्तंभ' : 'Core Security Pillars'}</span>
          </span>
          <h2 className="mt-3 font-heading text-3xl font-black text-[#0F2942] sm:text-4xl">
            {isHi ? 'सशक्त राष्ट्र के चार सुरक्षा आधार' : 'Four Pillars of a Secure Nation'}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8">
          {securityPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="card-3d group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-colors hover:border-[#E86B12] sm:rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto({ src: pillar.src, title: pillar.title })}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F2942] text-left"
                >
                  <img
                    src={pillar.src}
                    alt={pillar.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/75 via-transparent to-transparent" />
                  <span
                    className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-md sm:left-5 sm:top-5 sm:gap-1.5 sm:px-3.5 sm:py-1 sm:text-xs ${pillar.accent}`}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    <span className="truncate">{pillar.tag}</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-3 sm:p-6 md:p-7">
                  <div>
                    <h3 className="font-heading text-sm font-black leading-snug text-[#0F2942] sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-600 sm:mt-2.5 sm:line-clamp-none sm:text-base sm:leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>

                  <ul className="mt-3 hidden space-y-2 border-t border-slate-100 pt-3 sm:mt-5 sm:block sm:pt-4">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-[#0F2942]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#096817]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* वास्तविक गतिविधियाँ vs प्रस्तावित आगामी कार्यक्रम (Clear Transparency) */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'पारदर्शी कार्य-विवरण' : 'Transparent Activity Overview'}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-black text-[#0F2942] sm:text-4xl">
              {isHi ? 'जागरूकता प्रयास एवं प्रस्तावित कार्यक्रम' : 'Current Efforts & Proposed Programs'}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Current Awareness Activities */}
            <div
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#096817] text-white">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#096817]">
                    {isHi ? 'वर्तमान में सक्रिय' : 'Currently Active'}
                  </span>
                  <h3 className="font-heading text-xl font-black text-[#0F2942]">
                    {isHi ? 'नागरिक जागरूकता गतिविधियाँ' : 'Civic Awareness Initiatives'}
                  </h3>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {currentActivities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium text-[#0F2942]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proposed Upcoming Activities */}
            <div
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E86B12] text-white">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E86B12]">
                    {isHi ? 'भविष्य की योजना' : 'Upcoming Plans'}
                  </span>
                  <h3 className="font-heading text-xl font-black text-[#0F2942]">
                    {isHi ? 'प्रस्तावित जागरूकता कार्यक्रम' : 'Proposed Awareness Programs'}
                  </h3>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {proposedActivities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-orange-50/50 p-4 text-sm font-medium text-[#0F2942]"
                  >
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E86B12]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Expressways & Infrastructure Link Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#0F2942] p-6 text-white shadow-xl sm:p-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E86B12] text-white">
              <Route className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-xl font-bold">
                {isHi ? 'देश के प्रमुख एक्सप्रेसवे एवं राष्ट्रीय राजमार्ग' : 'India’s Major Expressways & Highways'}
              </h2>
              <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                {isHi
                  ? 'मजबूत सड़क और परिवहन नेटवर्क देश की कनेक्टिविटी व सुरक्षा को सशक्त बनाता है।'
                  : 'Strong road and transport networks empower national connectivity and resilience.'}
              </p>
            </div>
          </div>
          <Link
            to="/expressways"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E86B12] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#096817] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
          >
            <span>{isHi ? 'पूरी सूची देखें' : 'View Full List'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
