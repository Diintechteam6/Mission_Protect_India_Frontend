import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  FileText,
  Flag,
  Globe,
  HeartHandshake,
  Landmark,
  Scale,
  Shield,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';
import { useSiteContent } from '../context/SiteContentContext';

export function ModiAnshPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';
  const { content } = useSiteContent();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(
    isHi ? 'मोदी अंश (Modi Ansh) | Mission Protect India' : 'Modi Ansh | Mission Protect India',
    isHi
      ? 'मोदी अंश — Mission Protect India की राष्ट्रीय वैचारिक अवधारणा, सात मूल सिद्धांत, प्रथम सम्मानित व्यक्तित्व श्री अमित शाह जी और भविष्य की दिशा।'
      : 'Modi Ansh — Mission Protect India’s national ideological concept, seven core principles, First Honouree Shri Amit Shah Ji, and future direction.'
  );

  const whyPoints = [
    isHi ? 'भारत के भविष्य के नेतृत्व को लेकर संस्था का स्पष्ट दृष्टिकोण।' : 'Clear institutional vision for India’s future leadership.',
    isHi ? 'राष्ट्रीय सुरक्षा और समग्र विकास का सर्वोच्च महत्व।' : 'Paramount importance of national security and holistic development.',
    isHi ? 'भारतीय सभ्यतागत एवं सांस्कृतिक पहचान का संरक्षण।' : 'Preservation of India’s civilizational and cultural identity.',
    isHi ? 'सामाजिक न्याय, समान अवसर एवं सर्वधर्म सम्मान।' : 'Social justice, equal opportunity, and respect for all faiths.',
    isHi ? 'मजबूत, पारदर्शी और जिम्मेदार नेतृत्व की आवश्यकता।' : 'Need for strong, transparent, and accountable leadership.',
    isHi ? '‘मोदी अंश’ नाम के पीछे राष्ट्र-समर्पित कार्यशैली की सोच।' : 'Idea behind the name: nation-first leadership ethos.',
  ];

  const sevenPrinciples = [
    {
      num: '01',
      title: isHi ? 'सनातन सभ्यतागत चेतना' : 'Sanatan Civilizational Consciousness',
      desc: isHi
        ? 'भारत की प्राचीन सांस्कृतिक विरासत, आध्यात्मिक मूल्यों और सभ्यतागत जड़ों का सम्मान व संरक्षण।'
        : 'Respecting and preserving India’s ancient cultural heritage and civilizational roots.',
      src: '/images/modi-ansh/principle-sanatan.jpg',
      icon: Landmark,
      accent: 'bg-[#E86B12]',
    },
    {
      num: '02',
      title: isHi ? 'सर्वधर्म सम्मान' : 'Respect for All Faiths',
      desc: isHi
        ? 'सभी धर्मों, पंथों और आस्थाओं के प्रति समान सम्मान, भाईचारा और सामाजिक सद्भाव।'
        : 'Equal respect, brotherhood, and harmony toward all religions and faiths.',
      src: '/images/modi-ansh/principle-sarvadharma.jpg',
      icon: HeartHandshake,
      accent: 'bg-[#096817]',
    },
    {
      num: '03',
      title: isHi ? 'सामाजिक न्याय' : 'Social Justice',
      desc: isHi
        ? 'प्रत्येक नागरिक के लिए शिक्षा, सम्मान, समान अवसर और बिना भेदभाव के न्याय।'
        : 'Education, dignity, equal opportunity, and justice for every citizen.',
      src: '/images/modi-ansh/principle-nyay.jpg',
      icon: Scale,
      accent: 'bg-[#1C1917]',
    },
    {
      num: '04',
      title: isHi ? 'राष्ट्र प्रथम' : 'Nation First',
      desc: isHi
        ? 'राष्ट्रीय हित को व्यक्तिगत एवं राजनीतिक स्वार्थ से सदैव ऊपर रखने का संकल्प।'
        : 'Placing national interest above personal or political considerations.',
      src: '/images/modi-ansh/principle-nation-first.jpg',
      icon: Flag,
      accent: 'bg-[#E86B12]',
    },
    {
      num: '05',
      title: isHi ? 'राष्ट्रीय सुरक्षा' : 'National Security',
      desc: isHi
        ? 'देश की संप्रभुता, सीमाओं, सैन्य शक्ति और आंतरिक सुरक्षा की अटल रक्षा।'
        : 'Unwavering protection of sovereignty, borders, and internal security.',
      src: '/images/modi-ansh/principle-security.jpg',
      icon: Shield,
      accent: 'bg-[#096817]',
    },
    {
      num: '06',
      title: isHi ? 'समग्र विकास' : 'Holistic Development',
      desc: isHi
        ? 'आधुनिक बुनियादी ढाँचा, गाँव-शहर का संतुलित विकास और आत्मनिर्भर अर्थव्यवस्था।'
        : 'Modern infrastructure, balanced rural-urban progress, and self-reliant growth.',
      src: '/images/about/vision-india.jpg',
      icon: Building2,
      accent: 'bg-[#1C1917]',
    },
    {
      num: '07',
      title: isHi ? 'वैश्विक नेतृत्व' : 'Global Leadership',
      desc: isHi
        ? 'विश्व मंच पर शांति, सहयोग और सशक्त भारत की निर्णायक भूमिका।'
        : 'India’s decisive role on the global stage for peace and cooperation.',
      src: '/images/home/leadership-global.jpg',
      icon: Globe,
      accent: 'bg-[#E86B12]',
    },
  ];

  const futureIndiaPillars = [
    {
      num: '01',
      title: isHi ? 'सुरक्षित और मजबूत भारत' : 'Secure & Strong India',
      sub: isHi ? 'सशक्त सीमाएँ, आधुनिक रक्षा और आंतरिक शांति।' : 'Strong borders and internal peace.',
    },
    {
      num: '02',
      title: isHi ? 'सांस्कृतिक रूप से जागरूक भारत' : 'Culturally Conscious India',
      sub: isHi ? 'अपनी विरासत और सभ्यता पर गर्व करने वाला समाज।' : 'Society proud of its civilizational roots.',
    },
    {
      num: '03',
      title: isHi ? 'सामाजिक न्याय वाला भारत' : 'Socially Just India',
      sub: isHi ? 'हर वर्ग, महिला, किसान और युवा को समान अवसर।' : 'Equal opportunity for every citizen.',
    },
    {
      num: '04',
      title: isHi ? 'आर्थिक रूप से आत्मनिर्भर भारत' : 'Self-Reliant Economy',
      sub: isHi ? 'स्वदेशी उत्पादन, रोजगार और नवाचार की शक्ति।' : 'Local enterprise, jobs, and innovation.',
    },
    {
      num: '05',
      title: isHi ? 'वैश्विक नेतृत्व करने वाला भारत' : 'Global Leader India',
      sub: isHi ? 'विश्व कल्याण और अंतरराष्ट्रीय मंच पर भारत का सम्मान।' : 'Respected leadership on the world stage.',
    },
  ];

  const amitShahPoints = [
    {
      title: isHi ? 'सार्वजनिक एवं राजनीतिक जीवन' : 'Public & Political Journey',
      desc: isHi
        ? 'गुजरात विधानसभा, राज्यसभा और गांधीनगर से लोकसभा सांसद के रूप में लंबा सार्वजनिक व संगठनात्मक अनुभव।'
        : 'Long public and legislative experience from Gujarat Assembly and Rajya Sabha to Lok Sabha MP from Gandhinagar.',
    },
    {
      title: isHi ? 'केंद्रीय गृह एवं सहकारिता मंत्री' : 'Union Home & Cooperation Minister',
      desc: isHi
        ? 'मई 2019 से केंद्रीय गृह मंत्री तथा जुलाई 2021 में सहकारिता मंत्रालय के गठन के बाद प्रथम केंद्रीय सहकारिता मंत्री।'
        : 'Serving as Union Minister of Home Affairs since May 2019 and first Union Minister of Cooperation since July 2021.',
    },
    {
      title: isHi ? 'राष्ट्रीय सुरक्षा एवं संवैधानिक कार्य' : 'National Security & Constitutional Measures',
      desc: isHi
        ? 'आंतरिक सुरक्षा समन्वय, वामपंथी उग्रवाद नियंत्रण नीति और संसद में जम्मू-कश्मीर पुनर्गठन (अगस्त 2019) जैसे ऐतिहासिक कदम।'
        : 'Internal security coordination, LWE action plan, and piloting the Jammu & Kashmir Reorganisation measures (August 2019).',
    },
    {
      title: isHi ? 'चयन का घोषित आधार (MPI निर्णय)' : 'MPI Selection Basis',
      desc: isHi
        ? 'प्रधानमंत्री नरेंद्र मोदी जी के नेतृत्व में निर्णायक प्रशासनिक कार्यशैली और ‘राष्ट्र प्रथम’ सिद्धांतों के अनुरूप योगदान के आधार पर MPI द्वारा स्वतंत्र चयन।'
        : 'Independent organizational recognition by MPI for administrative execution and alignment with Nation First principles.',
    },
  ];

  const awardProcess = [
    {
      title: isHi ? 'सम्मान का उद्देश्य' : 'Objective of Honour',
      desc: isHi
        ? 'राष्ट्र प्रथम, सुरक्षा, सामाजिक न्याय और सद्भाव के सिद्धांतों पर कार्य करने वाले व्यक्तित्वों को प्रोत्साहित करना।'
        : 'Encouraging individuals working on Nation First, security, justice, and harmony principles.',
      icon: Target,
    },
    {
      title: isHi ? 'पात्रता के मानदंड' : 'Eligibility Criteria',
      desc: isHi
        ? 'सार्वजनिक जीवन में प्रमाणित योगदान, ईमानदारी, राष्ट्रीय एकता और समाज सेवा के वास्तविक कार्य।'
        : 'Verified public contribution, integrity, national unity, and real social service.',
      icon: CheckCircle2,
    },
    {
      title: isHi ? 'चयन की प्रक्रिया' : 'Selection Process',
      desc: isHi
        ? 'पूर्णतः पारदर्शी, तथ्य-आधारित समीक्षा और सार्वजनिक जीवन के वास्तविक कार्यों का निष्पक्ष मूल्यांकन।'
        : 'Transparent, fact-based review and impartial evaluation of real public work.',
      icon: Compass,
    },
    {
      title: isHi ? 'मूल्यांकन समिति' : 'Evaluation Committee',
      desc: isHi
        ? 'संगठन के वरिष्ठ विचारकों, सामाजिक कार्यकर्ताओं और विषय विशेषज्ञों की स्वतंत्र समिति।'
        : 'Independent panel of senior thinkers, social workers, and domain experts.',
      icon: Users,
    },
    {
      title: isHi ? 'सम्मान समारोह' : 'Felicitation Ceremony',
      desc: isHi
        ? 'राष्ट्रीय स्तर पर आयोजित गरिमामय समारोह, संवाद और प्रेरणादायक दस्तावेजीकरण।'
        : 'Dignified national felicitation ceremony, dialogue, and public documentation.',
      icon: Award,
    },
    {
      title: isHi ? 'पूर्व सम्मानित रिकॉर्ड' : 'Past Honourees Record',
      desc: isHi
        ? 'प्रथम सम्मानित व्यक्तित्व: माननीय श्री अमित शाह जी — सार्वजनिक रिकॉर्ड वेबसाइट पर सुरक्षित।'
        : 'First Honouree: Shri Amit Shah Ji — public record maintained on the platform.',
      icon: FileText,
    },
  ];

  const articles = [
    {
      title: isHi ? 'भारत में आदर्श नेतृत्व की अवधारणा' : 'Concept of Ideal Leadership in India',
      tag: isHi ? 'नेतृत्व अध्ययन' : 'Leadership Study',
      summary: isHi
        ? 'भारतीय परंपरा और आधुनिक लोकतंत्र में जिम्मेदार, दूरदर्शी और राष्ट्र-समर्पित नेतृत्व के मूल तत्व।'
        : 'Core elements of accountable, visionary, and nation-dedicated leadership in Indian democracy.',
    },
    {
      title: isHi ? 'राष्ट्रीय सुरक्षा और नेतृत्व' : 'National Security & Leadership',
      tag: isHi ? 'सुरक्षा विमर्श' : 'Security Discourse',
      summary: isHi
        ? 'सीमा सुरक्षा, आंतरिक स्थिरता और मजबूत राजनीतिक इच्छाशक्ति के बीच गहरा संबंध।'
        : 'The link between border security, internal stability, and decisive political will.',
    },
    {
      title: isHi ? 'भारतीय सभ्यता एवं आधुनिक भारत' : 'Indian Civilization & Modern India',
      tag: isHi ? 'सांस्कृतिक चेतना' : 'Cultural Consciousness',
      summary: isHi
        ? 'अपनी सनातन जड़ों से जुड़े रहते हुए विज्ञान, तकनीक और आधुनिक विकास की ओर बढ़ते कदम।'
        : 'Advancing toward science and modern development while staying rooted in civilization.',
    },
    {
      title: isHi ? 'सामाजिक न्याय और राष्ट्र निर्माण' : 'Social Justice & Nation Building',
      tag: isHi ? 'सामाजिक विमर्श' : 'Social Discourse',
      summary: isHi
        ? 'सबका साथ, सर्वधर्म सम्मान और समान अवसर कैसे एक मजबूत राष्ट्र की नींव रखते हैं।'
        : 'How inclusive growth, equal respect, and opportunity build a stronger nation.',
    },
    {
      title: isHi ? 'वैश्विक नेतृत्व में भारत की भूमिका' : 'India’s Role in Global Leadership',
      tag: isHi ? 'अंतरराष्ट्रीय दृष्टिकोण' : 'Global Outlook',
      summary: isHi
        ? 'विश्व शांति, सहयोग और उभरती अर्थव्यवस्था के रूप में भारत का बढ़ता अंतरराष्ट्रीय योगदान।'
        : 'India’s growing contribution to global peace, cooperation, and economic progress.',
    },
    {
      title: isHi ? 'सात मूल सिद्धांतों का विस्तृत अध्ययन' : 'Detailed Study of Seven Principles',
      tag: isHi ? 'मुख्य शोध' : 'Core Research',
      summary: isHi
        ? 'मोदी अंश के सातों सिद्धांतों का व्यावहारिक विश्लेषण और भविष्य के भारत के लिए उनकी प्रासंगिकता।'
        : 'Practical analysis of all seven principles of Modi Ansh and their future relevance.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[400px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[480px]">
        <img
          src={content.pageImages.modiAnshHero}
          alt={isHi ? 'भारतीय संसद भवन और तिरंगा — मोदी अंश' : 'Parliament of India and Flag — Modi Ansh'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/92 via-[#1C1917]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-[#1C1917]/20" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold tracking-wider text-white shadow-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'Mission Protect India • वैचारिक अवधारणा' : 'Mission Protect India • Ideology'}</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-black text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'मोदी अंश (Modi Ansh)' : 'Modi Ansh'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="mt-4 text-base font-semibold text-orange-100 sm:text-xl">
              {isHi
                ? 'राष्ट्र प्रथम, राष्ट्रीय सुरक्षा, सांस्कृतिक चेतना और सक्षम नेतृत्व की कसौटी।'
                : 'A national ideological benchmark for Nation First, security, cultural consciousness, and capable leadership.'}
            </p>
          </div>
        </div>
      </section>

      {/* 1. मोदी अंश क्या है? & इसकी परिकल्पना क्यों की गई? */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'मुख्य अवधारणा' : 'Core Concept'}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'मोदी अंश क्या है?' : 'What is Modi Ansh?'}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700">
              <p>
                {isHi
                  ? 'मोदी अंश Mission Protect India द्वारा परिकल्पित एक राष्ट्रीय वैचारिक अवधारणा है। इसका उद्देश्य भारत के वर्तमान और भविष्य के नेतृत्व के लिए कुछ स्पष्ट राष्ट्रीय सिद्धांतों एवं मूल्यों को स्थापित करना है।'
                  : 'Modi Ansh is a national ideological concept envisioned by Mission Protect India to establish clear national principles and values for India’s present and future leadership.'}
              </p>
              <p>
                {isHi
                  ? 'हमारा मानना है कि भारत जैसे महान और विविधतापूर्ण राष्ट्र का नेतृत्व ऐसे व्यक्तित्व के हाथों में होना चाहिए, जिसमें राष्ट्रीय सुरक्षा, सांस्कृतिक चेतना, सामाजिक न्याय, सर्वधर्म सम्मान, विकास और वैश्विक नेतृत्व की स्पष्ट दृष्टि हो।'
                  : 'We believe a diverse nation like India must be guided by leadership with a clear vision of national security, cultural consciousness, social justice, respect for all faiths, development, and global leadership.'}
              </p>
              <p className="rounded-2xl border-l-4 border-[#E86B12] bg-stone-50 p-4 font-semibold text-[#1C1917]">
                {isHi
                  ? 'यह किसी व्यक्ति की लोकप्रियता मात्र पर आधारित अवधारणा नहीं, बल्कि राष्ट्र के प्रति दृष्टिकोण, सार्वजनिक जीवन में योगदान और नेतृत्व की जिम्मेदारी को महत्व देने वाली विचारधारा है।'
                  : 'This is not based merely on personal popularity; it is an ideology valuing national vision, public contribution, and leadership accountability.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/modi-ansh/modi-ansh-pledge.jpg',
                  title: isHi ? 'मोदी अंश — राष्ट्र सेवा एवं नेतृत्व संकल्प' : 'Modi Ansh — National Leadership Pledge',
                })
              }
              className="card-3d group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-xl"
            >
              <img
                src="/images/modi-ansh/modi-ansh-pledge.jpg"
                alt={isHi ? 'राष्ट्र संकल्प' : 'National Pledge'}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 rounded-full bg-[#096817] px-4 py-1.5 text-xs font-bold text-white shadow-md">
                {isHi ? 'दीर्घकालिक राष्ट्रीय संवाद' : 'Long-Term National Dialogue'}
              </span>
            </button>
          </div>
        </div>

        {/* इसकी परिकल्पना क्यों की गई? */}
        <div className="mt-12 rounded-3xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
          <h3 className="font-heading text-2xl font-black text-[#1C1917]">
            {isHi ? 'इसकी परिकल्पना क्यों की गई?' : 'Why Was Modi Ansh Envisioned?'}
          </h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {whyPoints.map((pt, idx) => (
              <div
                key={pt}
                className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white ${
                    idx % 2 === 0 ? 'bg-[#E86B12]' : 'bg-[#096817]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="text-sm font-semibold text-[#1C1917]">{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. मोदी अंश के सात मूल सिद्धांत */}
      <section className="border-y border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'सात आधार स्तंभ' : 'Seven Core Pillars'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'मोदी अंश के सात मूल सिद्धांत' : 'Seven Core Principles of Modi Ansh'}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {sevenPrinciples.map((item, idx) => {
              const Icon = item.icon;
              const isLast = idx === sevenPrinciples.length - 1;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: item.src, title: item.title })}
                  className={`card-3d group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-md transition-colors hover:border-[#E86B12] sm:rounded-3xl ${
                    isLast ? 'col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : 'col-span-1'
                  }`}
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden bg-[#1C1917] ${
                      isLast ? 'lg:col-span-5 lg:aspect-auto lg:min-h-[240px]' : ''
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-sm sm:left-4 sm:top-4 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs ${item.accent}`}
                    >
                      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>{item.num}</span>
                    </span>
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-center p-3 sm:p-6 ${
                      isLast ? 'lg:col-span-7 lg:p-8' : ''
                    }`}
                  >
                    <h3 className="font-heading text-sm font-black leading-snug text-[#1C1917] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-600 sm:mt-2 sm:line-clamp-none sm:text-base sm:leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. मोदी अंश और भारत का भविष्य */}
      <section className="bg-[#1C1917] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'भविष्य की दिशा' : 'Future Direction'}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-black text-white sm:text-4xl">
              {isHi ? 'मोदी अंश और भारत का भविष्य' : 'Modi Ansh & the Future of India'}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {futureIndiaPillars.map((pillar, idx) => (
              <div
                key={pillar.num}
                className={`rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs transition-colors hover:border-[#E86B12] sm:rounded-3xl sm:p-6 ${
                  idx === futureIndiaPillars.length - 1 ? 'col-span-2 lg:col-span-1' : 'col-span-1'
                }`}
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#E86B12] text-[11px] font-black text-white sm:h-9 sm:w-9 sm:text-xs">
                  {pillar.num}
                </span>
                <h3 className="mt-2.5 font-heading text-sm font-black text-white sm:mt-4 sm:text-lg">
                  {pillar.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-200 sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                  {pillar.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. प्रथम मोदी अंश सम्मानित व्यक्ति – श्री अमित शाह जी */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-stone-200 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/modi-ansh/amit-shah-honouree.jpg',
                  title: isHi ? 'प्रथम मोदी अंश सम्मानित व्यक्ति — श्री अमित शाह जी' : 'First Modi Ansh Honouree — Shri Amit Shah Ji',
                })
              }
              className="group relative block aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 text-left shadow-lg"
            >
              <img
                src="/images/modi-ansh/amit-shah-honouree.jpg"
                alt={isHi ? 'श्री अमित शाह जी' : 'Shri Amit Shah Ji'}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold text-white shadow-md">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'प्रथम सम्मानित व्यक्तित्व' : 'First Honouree'}</span>
              </span>
            </button>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'प्रथम मोदी अंश सम्मानित व्यक्ति' : 'First Modi Ansh Honouree'}</span>
            </span>

            <h2 className="mt-3 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'श्री अमित शाह जी' : 'Shri Amit Shah Ji'}
            </h2>

            <p className="mt-3 text-xs font-semibold text-stone-500 sm:text-sm">
              {isHi
                ? 'संगठनात्मक घोषणा: Mission Protect India द्वारा यह सम्मान एक स्वतंत्र वैचारिक निर्णय है, कोई सरकारी पुरस्कार नहीं।'
                : 'Organizational Note: This recognition is an independent ideological decision by Mission Protect India, not a government award.'}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {amitShahPoints.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-4"
                >
                  <h3 className="font-heading text-base font-black text-[#1C1917]">{pt.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. मोदी अंश सम्मान (Award Framework & Process) */}
      <section className="border-y border-stone-200 bg-stone-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto({
                    src: '/images/modi-ansh/modi-ansh-award.jpg',
                    title: isHi ? 'मोदी अंश सम्मान समारोह' : 'Modi Ansh Felicitation Stage',
                  })
                }
                className="card-3d group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-xl"
              >
                <img
                  src="/images/modi-ansh/modi-ansh-award.jpg"
                  alt={isHi ? 'मोदी अंश सम्मान' : 'Modi Ansh Honour'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="inline-block rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold">
                    {isHi ? 'पारदर्शी चयन प्रक्रिया' : 'Transparent Selection'}
                  </span>
                  <p className="mt-2 font-heading text-lg font-black">
                    {isHi ? 'मोदी अंश सम्मान' : 'Modi Ansh Honour'}
                  </p>
                </div>
              </button>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
                {isHi ? 'मोदी अंश सम्मान की रूपरेखा' : 'Modi Ansh Honour Framework'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                {isHi
                  ? 'भविष्य में मोदी अंश के सिद्धांतों के अनुरूप कार्य करने वाले व्यक्तियों को पारदर्शी प्रक्रिया और वास्तविक सार्वजनिक कार्यों के आधार पर सम्मानित किया जाएगा।'
                  : 'Individuals working in alignment with Modi Ansh principles will be honoured through a transparent, merit-based process.'}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {awardProcess.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E86B12]/10 text-[#E86B12]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="font-heading text-sm font-black text-[#1C1917] sm:text-base">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. मोदी अंश – Articles & Research */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'वैचारिक एवं शोध सामग्री' : 'Ideology & Research'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'मोदी अंश – Articles & Research' : 'Modi Ansh – Articles & Research'}
            </h2>
          </div>
          <Link
            to="/join-us"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#096817] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#E86B12] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>{isHi ? 'अभियान से जुड़ें' : 'Join the Initiative'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {articles.map((art) => (
            <div
              key={art.title}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-3.5 shadow-xs transition-colors hover:border-[#E86B12] sm:rounded-3xl sm:p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#096817] shadow-2xs sm:px-3 sm:py-1 sm:text-[11px]">
                  {art.tag}
                </span>
                <h3 className="mt-2 font-heading text-sm font-black leading-snug text-[#1C1917] sm:mt-3 sm:text-lg">
                  {art.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-600 sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                  {art.summary}
                </p>
              </div>

              <div className="mt-3 border-t border-stone-200/80 pt-2.5 sm:mt-5 sm:pt-3.5">
                <Link
                  to="/national-security"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E86B12] hover:text-[#096817] sm:gap-1.5 sm:text-xs"
                >
                  <span>{isHi ? 'विमर्श देखें' : 'Explore'}</span>
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
