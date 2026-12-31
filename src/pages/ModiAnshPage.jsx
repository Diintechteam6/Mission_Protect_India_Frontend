import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Flag,
  Globe,
  Play,
  Quote,
  Route,
  Shield,
  Sparkles,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';
import {
  FOUR_PILLAR_INITIATIVES,
  MODI_QUOTES,
  MODI_TIMELINE,
  NATIONAL_CAMPAIGNS,
  WELFARE_SCHEMES,
} from '../data/modiAnshDetailedData';

export function ModiAnshPage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const m = t.modiAnsh;
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  usePageMeta(m.title, m.tagline);

  const galleryPhotos = [
    { src: '/images/home/leadership-flag.jpg', title: isHi ? 'तिरंगा व राष्ट्र गौरव' : 'National Pride & Flag' },
    { src: '/images/home/leadership-rally.jpg', title: isHi ? 'जन-जन का विश्वास' : 'Mass Public Rally' },
    { src: '/images/home/leadership-parliament.jpg', title: isHi ? 'संसद में नेतृत्व' : 'Parliamentary Leadership' },
    { src: '/images/home/leadership-global.jpg', title: isHi ? 'विश्व मंच पर भारत' : 'Global Leadership' },
    { src: '/images/home/campaign-stage.jpg', title: isHi ? 'जन संवाद मंच' : 'Public Dialogue Stage' },
    { src: '/images/about/intro-modi.jpg', title: isHi ? 'नागरिकों के बीच' : 'Among Citizens' },
  ];

  return (
    <div className="bg-[#FFFAF5]">
      {/* 1. Full-Bleed Hero Section */}
      <section className="relative flex min-h-[400px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[480px]">
        <img
          src="/images/home/leadership-flag.jpg"
          alt={isHi ? 'श्री नरेंद्र मोदी — मोदी अंश' : 'Shri Narendra Modi — Modi Ansh'}
          className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/92 via-[#1C1917]/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{m.eyebrow}</span>
            </span>
            <h1 className="mt-4 font-heading text-4xl font-black text-white drop-shadow-md sm:text-5xl">
              {m.title}
            </h1>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
            <p className="mt-4 text-base font-semibold text-orange-100 sm:text-xl">
              {m.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://www.pmindia.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-[#E86B12] hover:border-[#E86B12]"
              >
                <span>pmindia.gov.in</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.youtube.com/@NarendraModi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-[#E86B12] hover:border-[#E86B12]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>YouTube</span>
              </a>
              <a
                href="https://www.facebook.com/narendramodi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-[#096817] hover:border-[#096817]"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. नरेंद्र मोदी जी का परिचय और राजनीतिक सफर */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-orange-200/80 bg-white p-6 shadow-md sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border-4 border-[#FFF4EB] shadow-lg">
              <img
                src="/images/modi-loader.jpg"
                alt={isHi ? 'प्रधानमंत्री श्री नरेंद्र मोदी' : 'Prime Minister Shri Narendra Modi'}
                className="aspect-square w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'परिचय एवं नेतृत्व' : 'Introduction & Leadership'}</span>
            </span>
            <h2 className="mt-3 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {isHi
                ? 'नरेंद्र मोदी जी का परिचय और राजनीतिक सफर'
                : 'Shri Narendra Modi — Introduction & Political Journey'}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-stone-700 sm:text-base">
              <p>
                {isHi
                  ? 'श्री नरेंद्र दामोदरदास मोदी स्वतंत्र भारत में जन्म लेने वाले देश के पहले प्रधानमंत्री हैं। 26 मई 2014 को भारत के 14वें प्रधानमंत्री के रूप में शपथ लेने के बाद, उन्होंने 2019 और फिर 9 जून 2024 को लगातार तीसरी बार ऐतिहासिक जनादेश के साथ प्रधानमंत्री पद का दायित्व संभाला।'
                  : 'Shri Narendra Damodardas Modi is the first Prime Minister of India born after Independence. After taking oath as India’s 14th Prime Minister on 26 May 2014, he was re-elected in 2019 and took oath for a historic third consecutive term on 9 June 2024.'}
              </p>
              <p>
                {isHi
                  ? '“मोदी अंश” उनके इसी कर्मयोग, निर्णायक नेतृत्व, राष्ट्र प्रथम की भावना और अंत्योदय से जुड़े सेवा-दर्शन को समर्पित एक वैचारिक पहल है। एक सामान्य परिवार से निकलकर विश्व के सबसे बड़े लोकतंत्र का नेतृत्व करने की उनकी यात्रा करोड़ों नागरिकों के लिए प्रेरणा है।'
                  : '“Modi Ansh” reflects this philosophy of selfless service, decisive leadership, Nation First commitment, and Antyodaya. Rising from humble beginnings to lead the world’s largest democracy, his journey inspires crores of citizens.'}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#FFF4EB] p-3.5 text-center">
                <p className="font-heading text-lg font-black text-[#E86B12] sm:text-2xl">2001–14</p>
                <p className="text-[11px] font-bold text-[#1C1917]">{isHi ? 'गुजरात CM' : 'Gujarat CM'}</p>
              </div>
              <div className="rounded-2xl bg-[#E8F5EA] p-3.5 text-center">
                <p className="font-heading text-lg font-black text-[#096817] sm:text-2xl">3 बार</p>
                <p className="text-[11px] font-bold text-[#1C1917]">{isHi ? 'प्रधानमंत्री (2014, 19, 24)' : 'Prime Minister'}</p>
              </div>
              <div className="rounded-2xl bg-[#FFF4EB] p-3.5 text-center">
                <p className="font-heading text-lg font-black text-[#E86B12] sm:text-2xl">2047</p>
                <p className="text-[11px] font-bold text-[#1C1917]">{isHi ? 'विकसित भारत लक्ष्य' : 'Viksit Bharat Goal'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. प्रारंभिक जीवन एवं शिक्षा + संगठनात्मक यात्रा */}
      <section className="border-y border-orange-200/70 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Early Life & Education */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-[#FFFAF5] shadow-sm">
              <img
                src="/images/home/leadership-rally.jpg"
                alt={isHi ? 'प्रारंभिक जीवन एवं जन जुड़ाव' : 'Early Life and Public Connect'}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-center"
              />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3 py-1 text-xs font-bold text-white">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{isHi ? 'प्रारंभिक जीवन एवं शिक्षा' : 'Early Life & Education'}</span>
                </span>
                <h2 className="mt-3 font-heading text-2xl font-black text-[#1C1917]">
                  {isHi ? 'वडनगर से राष्ट्र सेवा की नींव' : 'Roots in Vadnagar & Early Education'}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-stone-700">
                  <p>
                    {isHi
                      ? 'नरेंद्र मोदी जी का जन्म 17 सितंबर 1950 को गुजरात के मेहसाणा जिले के वडनगर में श्री दामोदरदास मोदी और श्रीमती हीराबा मोदी के परिवार में हुआ। बचपन में उन्होंने परिवार की आर्थिक मदद के लिए वडनगर रेलवे स्टेशन पर चाय की दुकान पर सहयोग किया।'
                      : 'Born on 17 September 1950 in Vadnagar, Mehsana (Gujarat) to Damodardas Modi and Hiraba Modi, he helped at his family’s tea stall at Vadnagar railway station during his youth.'}
                  </p>
                  <p>
                    {isHi
                      ? 'कठिन परिस्थितियों के बावजूद उन्होंने राजनीति विज्ञान में उच्च शिक्षा प्राप्त की। उनकी प्रारंभिक यात्रा ने उन्हें आम भारतीय नागरिक के संघर्षों, आकांक्षाओं और जमीनी हकीकत से गहराई से जोड़ा।'
                      : 'Despite humble circumstances, he pursued higher education in Political Science, building a lifelong understanding of the aspirations of ordinary Indian families.'}
                  </p>
                </div>
              </div>
            </article>

            {/* Organizational Life */}
            <article className="flex flex-col overflow-hidden rounded-3xl border border-green-200 bg-[#FFFAF5] shadow-sm">
              <img
                src="/images/home/leadership-parliament.jpg"
                alt={isHi ? 'संगठनात्मक जीवन और नेतृत्व' : 'Organizational Leadership'}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-top"
              />
              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#096817] px-3 py-1 text-xs font-bold text-white">
                  <Compass className="h-3.5 w-3.5" />
                  <span>{isHi ? 'संगठनात्मक जीवन' : 'Organizational Journey'}</span>
                </span>
                <h2 className="mt-3 font-heading text-2xl font-black text-[#1C1917]">
                  {isHi ? 'संगठन कौशल और नेतृत्व यात्रा' : 'Organizational Strength & Leadership'}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-stone-700">
                  <p>
                    {isHi
                      ? 'युवावस्था से ही सामाजिक और राष्ट्रीय कार्यों से जुड़कर उन्होंने अनुशासन, परिश्रम और संगठन निर्माण का गहन अनुभव प्राप्त किया। 1987 में वे भारतीय जनता पार्टी (गुजरात) से जुड़े और अपनी कार्यशैली से संगठन को बूथ स्तर तक मज़बूत किया।'
                      : 'Dedicated to social and national service from youth, he joined BJP Gujarat in 1987 and strengthened the grassroots booth-level organization with tireless discipline.'}
                  </p>
                  <p>
                    {isHi
                      ? 'बाद में राष्ट्रीय महामंत्री के रूप में उन्होंने देश के विभिन्न राज्यों में संगठनात्मक विस्तार, कार्यकर्ता प्रशिक्षण और जन-संवाद की मजबूत परंपरा स्थापित की।'
                      : 'As National General Secretary, he expanded organizational networks across states, emphasizing cadre training and direct citizen outreach.'}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. गुजरात के मुख्यमंत्री के रूप में कार्यकाल (2001–2014) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl bg-[#1C1917] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold text-white">
              <Building2 className="h-3.5 w-3.5" />
              <span>{isHi ? '2001 – 2014 • गुजरात विकास मॉडल' : '2001 – 2014 • Gujarat Model'}</span>
            </span>
            <h2 className="mt-3 font-heading text-2xl font-black text-white sm:text-3xl">
              {isHi ? 'गुजरात के मुख्यमंत्री के रूप में कार्यकाल' : 'Tenure as Chief Minister of Gujarat'}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-stone-300 sm:text-base">
              <p>
                {isHi
                  ? 'अक्टूबर 2001 में कच्छ भूकंप के कठिन समय के बाद नरेंद्र मोदी जी ने गुजरात के मुख्यमंत्री का पद संभाला और मई 2014 तक लगभग 13 वर्षों तक राज्य के सबसे लंबे समय तक सेवा देने वाले मुख्यमंत्री रहे।'
                  : 'Assuming office in October 2001 following the devastating Gujarat earthquake, Shri Modi served until May 2014 as Gujarat’s longest-serving Chief Minister.'}
              </p>
              <p>
                {isHi
                  ? 'उनके नेतृत्व में वाइब्रेंट गुजरात समिट, 24 घंटे ग्रामीण बिजली (ज्योतिग्राम योजना), जल संरक्षण, आधुनिक सड़क नेटवर्क और औद्योगिक निवेश ने गुजरात को देश के प्रमुख विकास मॉडल के रूप में स्थापित किया।'
                  : 'Initiatives like Vibrant Gujarat, Jyotigram 24x7 rural electrification, water conservation, and modern highways transformed Gujarat into a benchmark for governance.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setSelectedPhoto({
                  src: '/images/hero-statue-of-unity.jpg',
                  title: isHi ? 'स्टैच्यू ऑफ यूनिटी, गुजरात' : 'Statue of Unity, Gujarat',
                })
              }
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-white/20 shadow-lg"
            >
              <img
                src="/images/hero-statue-of-unity.jpg"
                alt={isHi ? 'स्टैच्यू ऑफ यूनिटी, गुजरात' : 'Statue of Unity, Gujarat'}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </div>
        </div>
      </section>

      {/* 5. प्रधानमंत्री के रूप में प्रमुख उपलब्धियाँ व कल्याणकारी योजनाएँ */}
      <section className="border-y border-orange-200/70 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Award className="h-3.5 w-3.5" />
              <span>{isHi ? 'जन-कल्याण एवं सुशासन' : 'Welfare & Governance'}</span>
            </span>
            <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
              {isHi
                ? 'प्रधानमंत्री के रूप में प्रमुख उपलब्धियाँ एवं योजनाएँ'
                : 'Major Achievements & Welfare Schemes as Prime Minister'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
              {isHi
                ? 'सरकारी आंकड़ों (PIB) के अनुसार, पिछले एक दशक की लक्षित जनकल्याणकारी योजनाओं ने लगभग 25 करोड़ लोगों को बहुआयामी गरीबी से बाहर निकालने में अहम भूमिका निभाई है।'
                : 'According to official PIB estimates, targeted welfare interventions over the past decade have helped nearly 25 crore people escape multidimensional poverty.'}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {WELFARE_SCHEMES.map((item, idx) => (
              <article
                key={item.titleEn}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-[#FFFAF5] shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: item.image,
                      title: isHi ? item.titleHi : item.titleEn,
                    })
                  }
                  className="group relative aspect-[16/9] w-full overflow-hidden bg-stone-100"
                >
                  <img
                    src={item.image}
                    alt={isHi ? item.titleHi : item.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                    {isHi ? item.badgeHi : item.badgeEn}
                  </span>
                </button>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-black text-[#1C1917]">
                    {isHi ? item.titleHi : item.titleEn}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-stone-700">
                    {isHi ? item.descHi : item.descEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. आत्मनिर्भर भारत और विकसित भारत का विजन */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Route className="h-3.5 w-3.5" />
              <span>{isHi ? 'विकसित भारत 2047' : 'Viksit Bharat 2047'}</span>
            </span>
            <h2 className="mt-3 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {isHi
                ? 'आत्मनिर्भर भारत और विकसित भारत का विजन'
                : 'Vision of Aatmanirbhar Bharat & Viksit Bharat'}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-stone-700 sm:text-base">
              <p>
                {isHi
                  ? 'आत्मनिर्भर भारत का संकल्प केवल आर्थिक आत्मनिर्भरता तक सीमित नहीं है, बल्कि यह आधुनिक इंफ्रास्ट्रक्चर, स्वदेशी रक्षा निर्माण, अंतरिक्ष विज्ञान (इसरो), सेमीकंडक्टर और नवीकरणीय ऊर्जा के क्षेत्र में भारत को विश्व का नेतृत्वकर्ता बनाने का मिशन है।'
                  : 'Aatmanirbhar Bharat aims to make India self-reliant across modern infrastructure, indigenous defence, space science (ISRO), semiconductors, and green energy.'}
              </p>
              <p>
                {isHi
                  ? 'वंदे भारत ट्रेनें, 1.46 लाख किमी से अधिक का राष्ट्रीय राजमार्ग नेटवर्क, आधुनिक एक्सप्रेसवे, डिजिटल कनेक्टिविटी और पीएम गति शक्ति मास्टर प्लान 2047 तक विकसित भारत की मजबूत नींव रख रहे हैं।'
                  : 'Vande Bharat trains, 1.46+ lakh km of National Highways, greenfield expressways, and PM Gati Shakti are laying the foundation for a Viksit Bharat by 2047.'}
              </p>
            </div>
            <div className="mt-5">
              <Link
                to="/expressways"
                className="inline-flex items-center gap-2 rounded-xl bg-[#096817] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#075212] sm:text-sm"
              >
                <span>{isHi ? 'भारत के प्रमुख एक्सप्रेसवे देखें' : 'Explore Expressways'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <img
              src="/images/home/viksit-vandebharat.jpg"
              alt="Vande Bharat Express"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl border-2 border-white object-cover shadow-md"
            />
            <img
              src="/images/home/viksit-isro.jpg"
              alt="ISRO Rocket Launch"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl border-2 border-white object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      {/* 7. डिजिटल इंडिया, मेक इन इंडिया और स्वच्छ भारत अभियान */}
      <section className="border-y border-orange-200/70 bg-[#FFF4EB] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
              {isHi
                ? 'डिजिटल इंडिया, मेक इन इंडिया और स्वच्छ भारत'
                : 'Digital India, Make in India & Swachh Bharat'}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {NATIONAL_CAMPAIGNS.map((camp, idx) => (
              <article
                key={camp.titleEn}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-md"
              >
                <img
                  src={camp.image}
                  alt={isHi ? camp.titleHi : camp.titleEn}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <span className="inline-block rounded-full bg-[#096817] px-3 py-0.5 text-[11px] font-bold text-white">
                    {isHi ? camp.tagHi : camp.tagEn}
                  </span>
                  <h3 className="mt-2.5 font-heading text-xl font-black text-[#1C1917]">
                    {isHi ? camp.titleHi : camp.titleEn}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-stone-600">
                    {isHi ? camp.descHi : camp.descEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. अंतरराष्ट्रीय स्तर पर भारत की भूमिका */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-orange-200/80 bg-white p-6 shadow-md sm:p-10 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <img
              src="/images/home/campaign-g20.jpg"
              alt="G20 India 2023"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
            />
            <img
              src="/images/home/leadership-global.jpg"
              alt="Global Diplomacy"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#096817]">
              <Globe className="h-3.5 w-3.5" />
              <span>{isHi ? 'वसुधैव कुटुम्बकम' : 'Vasudhaiva Kutumbakam'}</span>
            </span>
            <h2 className="mt-3 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {isHi ? 'अंतरराष्ट्रीय स्तर पर भारत की भूमिका' : 'India’s Leadership on the Global Stage'}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-stone-700 sm:text-base">
              <p>
                {isHi
                  ? 'भारत की 2023 की ऐतिहासिक G20 अध्यक्षता के दौरान नई दिल्ली लीडर्स डिक्लेरेशन पर सर्वसम्मति बनी और अफ्रीकन यूनियन को G20 का स्थायी सदस्य बनाकर भारत ने “ग्लोबल साउथ” की मज़बूत आवाज़ बुलंद की।'
                  : 'During India’s 2023 G20 Presidency, consensus was forged on the New Delhi Leaders’ Declaration and the African Union was inducted as a permanent member, amplifying the voice of the Global South.'}
              </p>
              <p>
                {isHi
                  ? 'इंटरनेशनल सोलर अलायंस (ISA), अंतर्राष्ट्रीय योग दिवस, आपदा प्रबंधन गठबंधन (CDRI) और संकट के समय मानवीय सहायता (ऑपरेशन दोस्त / वैक्सीन मैत्री) ने विश्व में भारत की विश्वसनीयता को नई ऊँचाई दी।'
                  : 'Initiatives like the International Solar Alliance (ISA), International Yoga Day, CDRI, and global humanitarian aid elevated India’s standing as a trusted global partner.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. युवाओं, महिलाओं, किसानों और गरीबों के लिए पहल */}
      <section className="border-y border-orange-200/70 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
              {isHi
                ? 'युवाओं, महिलाओं, किसानों और गरीबों के लिए पहल'
                : 'Initiatives for Youth, Women, Farmers & the Poor'}
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_PILLAR_INITIATIVES.map((item, idx) => (
              <div
                key={item.groupEn}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="card-3d flex flex-col overflow-hidden rounded-3xl border border-orange-200/80 bg-[#FFFAF5] shadow-sm"
              >
                <img
                  src={item.image}
                  alt={isHi ? item.groupHi : item.groupEn}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="font-heading text-lg font-black text-[#E86B12]">
                    {isHi ? item.groupHi : item.groupEn}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-stone-700 sm:text-sm">
                    {isHi ? item.descHi : item.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. प्रमुख उपलब्धियों की Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
            <Calendar className="h-3.5 w-3.5" />
            <span>{isHi ? 'प्रमुख पड़ाव' : 'Key Milestones'}</span>
          </span>
          <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
            {isHi ? 'प्रमुख उपलब्धियों की टाइमलाइन' : 'Timeline of Key Milestones'}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODI_TIMELINE.map((step, idx) => (
            <div
              key={step.year}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="rounded-3xl border border-orange-200/80 bg-white p-6 shadow-sm"
            >
              <span
                className={`inline-block rounded-full px-3.5 py-1 text-xs font-black text-white ${
                  idx % 2 === 0 ? 'bg-[#E86B12]' : 'bg-[#096817]'
                }`}
              >
                {step.year}
              </span>
              <h3 className="mt-3 font-heading text-lg font-black text-[#1C1917]">
                {isHi ? step.titleHi : step.titleEn}
              </h3>
              <p className="mt-2 text-xs leading-6 text-stone-600 sm:text-sm">
                {isHi ? step.descHi : step.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. 7 Core Principles (#principles) */}
      <section id="principles" className="scroll-mt-24 border-y border-orange-200/70 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-4xl">
              {m.principlesHeading}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.sevenPrinciples.map((p, idx) => (
              <div
                key={p.number}
                className="card-3d rounded-3xl border border-orange-200/80 bg-[#FFFAF5] p-5 shadow-xs"
              >
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-white ${
                    idx % 2 === 0 ? 'bg-[#E86B12]' : 'bg-[#096817]'
                  }`}
                >
                  {p.number}
                </span>
                <h3 className="mt-3 font-heading text-lg font-black text-[#1C1917]">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. महत्वपूर्ण विचार, वीडियो व आधिकारिक लिंक + Image Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Quotes & Official Links */}
          <div className="space-y-4 lg:col-span-8">
            <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {isHi ? 'प्रमुख विचार एवं प्रेरणादायक संदेश' : 'Inspiring Quotes & Messages'}
            </h2>
            {MODI_QUOTES.map((q) => (
              <div
                key={q.quoteEn}
                className="flex items-start gap-3 rounded-2xl border-l-4 border-[#E86B12] bg-white p-5 shadow-sm"
              >
                <Quote className="mt-1 h-5 w-5 shrink-0 text-[#E86B12]" aria-hidden="true" />
                <p className="font-heading text-sm font-bold leading-relaxed text-[#1C1917] sm:text-base">
                  {isHi ? q.quoteHi : q.quoteEn}
                </p>
              </div>
            ))}

            {/* Image Gallery Strip */}
            <div className="pt-4">
              <h3 className="mb-3 font-heading text-xl font-black text-[#1C1917]">
                {isHi ? 'नेतृत्व गैलरी' : 'Leadership Photo Gallery'}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {galleryPhotos.map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-orange-200 bg-[#1C1917] text-left shadow-sm"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <p className="absolute inset-x-0 bottom-0 p-2.5 text-xs font-bold text-white">
                      {photo.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Featured Video Card + Official Links */}
          <div className="space-y-5 lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border-2 border-[#E86B12]/40 bg-[#1C1917] shadow-lg">
              <div className="flex items-center justify-between bg-[#E86B12] px-4 py-2.5 text-xs font-bold text-white">
                <span className="inline-flex items-center gap-1.5">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isHi ? 'विशेष वीडियो संदेश' : 'Featured Video'}</span>
                </span>
                <span>PM</span>
              </div>
              <div className="aspect-[9/16] w-full bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/home/campaign-stage.jpg"
                  className="h-full w-full object-cover"
                >
                  <source src="/videos/pm1.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            <div className="rounded-3xl border border-orange-200 bg-white p-5 shadow-sm">
              <h3 className="font-heading text-base font-black text-[#1C1917]">
                {isHi ? 'आधिकारिक स्रोत एवं मीडिया' : 'Official Sources & Media'}
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-[#096817] sm:text-sm">
                <li>
                  <a
                    href="https://www.pmindia.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>pmindia.gov.in</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://pib.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>pib.gov.in (PIB India)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@NarendraModi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>youtube.com/@NarendraModi</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/narendramodi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>facebook.com/narendramodi</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
