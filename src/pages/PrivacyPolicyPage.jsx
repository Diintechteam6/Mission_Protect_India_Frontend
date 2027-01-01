import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  CheckCircle2,
  Cookie,
  Database,
  ExternalLink,
  FileCheck2,
  Info,
  Lock,
  Mail,
  Phone,
  RefreshCw,
  Share2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';

export function PrivacyPolicyPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';

  usePageMeta(
    isHi ? 'गोपनीयता नीति | Mission Protect India' : 'Privacy Policy | Mission Protect India',
    isHi
      ? 'Mission Protect India वेबसाइट की विस्तृत गोपनीयता नीति, डेटा सुरक्षा, कुकीज़ नीति और उपयोगकर्ता अधिकार।'
      : 'Detailed Privacy Policy, data protection, cookie practices, and user rights for Mission Protect India.'
  );

  const sections = [
    {
      id: 'introduction',
      num: '01',
      icon: Info,
      accent: 'bg-[#E86B12]',
      title: isHi ? 'परिचय (Introduction)' : 'Introduction',
      sub: isHi ? 'हमारी प्रतिबद्धता और इस नीति का उद्देश्य' : 'Our commitment and scope of this policy',
      paragraphs: isHi
        ? [
            'Mission Protect India (मिशन प्रोटेक्ट इंडिया) राष्ट्रीय एकता, सुरक्षा जागरूकता, सामाजिक सद्भाव और जन-सहभागिता को समर्पित एक वैचारिक एवं सामाजिक डिजिटल मंच है। हम अपने सभी आगंतुकों, नागरिकों और स्वयंसेवकों की व्यक्तिगत गोपनीयता का पूर्ण सम्मान करते हैं।',
            'यह गोपनीयता नीति (Privacy Policy) स्पष्ट रूप से बताती है कि जब आप हमारी वेबसाइट का उपयोग करते हैं, हमारे संपर्क फ़ॉर्म या अभियान से जुड़ने (Join Us) वाले फ़ॉर्म के माध्यम से जानकारी साझा करते हैं, तो हम उस जानकारी को किस प्रकार एकत्र, सुरक्षित और उपयोग करते हैं।',
            'इस वेबसाइट का उपयोग करके आप इस नीति में वर्णित पारदर्शी प्रक्रियाओं से सहमत होते हैं। हमारा उद्देश्य केवल आवश्यक और स्वैच्छिक जानकारी के साथ आपको बेहतर संवाद प्रदान करना है।',
          ]
        : [
            'Mission Protect India is a civic and ideological digital platform dedicated to national unity, security awareness, social harmony, and public participation. We deeply respect the privacy of every visitor, citizen, and volunteer.',
            'This Privacy Policy clearly explains how information is collected, safeguarded, and used when you browse our website or voluntarily submit details through our Contact or Join Us forms.',
            'By using this website, you agree to the transparent practices outlined in this policy, designed solely to enable meaningful communication and civic coordination.',
          ],
    },
    {
      id: 'collection',
      num: '02',
      icon: Database,
      accent: 'bg-[#096817]',
      title: isHi ? 'जानकारी का संग्रहण (Information Collection)' : 'Information Collection',
      sub: isHi ? 'हम कौन-सी जानकारी एकत्र करते हैं और क्या नहीं' : 'What details we collect and what we never ask for',
      paragraphs: isHi
        ? [
            'हम वेबसाइट पर किसी भी उपयोगकर्ता से अनावश्यक व्यक्तिगत या संवेदनशील जानकारी नहीं मांगते हैं। आप बिना किसी पंजीकरण या लॉगिन के हमारी वेबसाइट के सभी पेज, फोटो गैलरी और वीडियो देख सकते हैं।',
            'व्यक्तिगत विवरण केवल तभी एकत्र किया जाता है जब आप स्वेच्छा से “अभियान से जुड़ें (Join Us)” या “संपर्क करें (Contact)” फ़ॉर्म भरकर सबमिट करते हैं।',
          ]
        : [
            'We do not require account registration or login to browse pages, galleries, or videos on this website.',
            'Personal details are collected only when you voluntarily complete and submit our Join Us or Contact forms.',
          ],
      bullets: isHi
        ? [
            'आपका नाम, शहर एवं राज्य की जानकारी',
            'संपर्क हेतु मोबाइल नंबर या ईमेल पता',
            'आपका व्यवसाय, योगदान की रुचि (स्वयंसेवा / जन-संवाद) एवं संदेश',
            'हम आधार नंबर, बैंक विवरण, पासवर्ड या कोई वित्तीय जानकारी कभी एकत्र नहीं करते',
          ]
        : [
            'Your name, city, and state',
            'Mobile number or email address for communication',
            'Your occupation, participation interest, and message',
            'We never collect Aadhaar numbers, bank/card details, or financial passwords',
          ],
    },
    {
      id: 'usage',
      num: '03',
      icon: FileCheck2,
      accent: 'bg-[#E86B12]',
      title: isHi ? 'जानकारी का उपयोग (Information Usage)' : 'Information Usage',
      sub: isHi ? 'सबमिट की गई जानकारी का संगठनात्मक उपयोग' : 'How submitted details are used responsibly',
      paragraphs: isHi
        ? [
            'आपके द्वारा फ़ॉर्म में दी गई जानकारी का उपयोग केवल उन्हीं उद्देश्यों के लिए किया जाता है जिनके लिए आपने हमसे संपर्क किया है। हम किसी भी अनचाहे विज्ञापन या स्पैम के लिए आपके नंबर या ईमेल का उपयोग नहीं करते।',
            'संगठनात्मक समन्वय और जन-संवाद को सुगम बनाने के लिए निम्नलिखित कार्यों में इस जानकारी की आवश्यकता हो सकती है:',
          ]
        : [
            'Information submitted through forms is used strictly for the purpose for which you contacted us. We never use your phone number or email for spam or commercial marketing.',
            'To support civic outreach and volunteer coordination, submitted details may be used for:',
          ],
      numbered: isHi
        ? [
            'आपके द्वारा पूछे गए प्रश्नों, सुझावों या संदेशों का समय पर उत्तर देने के लिए।',
            'जन-जागरूकता कार्यक्रमों, जन-संवाद और स्वयंसेवी गतिविधियों में आपके समन्वय के लिए।',
            'वेबसाइट की भाषा, उपयोगिता और सामग्री की गुणवत्ता को बेहतर बनाने के लिए।',
            'आंतरिक संगठनात्मक अभिलेख (Internal Records) को व्यवस्थित रखने के लिए।',
          ]
        : [
            'Responding promptly to your questions, feedback, or inquiries.',
            'Coordinating participation in awareness drives, public dialogue, and volunteer activities.',
            'Improving website usability, accessibility, and bilingual content clarity.',
            'Maintaining accurate internal organizational records.',
          ],
    },
    {
      id: 'cookies',
      num: '04',
      icon: Cookie,
      accent: 'bg-[#096817]',
      title: isHi ? 'कुकीज़ एवं ब्राउज़र प्राथमिकता नीति (Cookies Policy)' : 'Cookies & Browser Preferences Policy',
      sub: isHi ? 'भाषा चयन और ब्राउज़र स्टोरेज की पारदर्शी जानकारी' : 'Transparent use of browser storage for language settings',
      paragraphs: isHi
        ? [
            'हमारी वेबसाइट किसी भी प्रकार की थर्ड-पार्टी विज्ञापन कुकीज़ (Advertising Cookies) या व्यवहार ट्रैकिंग टूल्स का उपयोग नहीं करती है। हम आपकी ऑनलाइन गतिविधियों पर नज़र नहीं रखते।',
            'वेबसाइट केवल आपकी चुनी हुई भाषा की प्राथमिकता (जैसे हिन्दी या English) और आपके द्वारा फ़ॉर्म में दर्ज संदर्भ विवरण को याद रखने के लिए ब्राउज़र के लोकल स्टोरेज (Local Storage) का उपयोग करती है।',
          ]
        : [
            'This website does not use third-party advertising cookies or cross-site behavioral tracking tools.',
            'We use lightweight browser local storage strictly to remember your selected language preference (Hindi or English) and local form submission confirmation.',
          ],
      bullets: isHi
        ? [
            'कोई थर्ड-पार्टी विज्ञापन या मार्केटिंग ट्रैकर सक्रिय नहीं है',
            'आप अपने ब्राउज़र की सेटिंग्स से कभी भी लोकल स्टोरेज या कुकीज़ साफ़ कर सकते हैं',
          ]
        : [
            'Zero third-party ad networks or marketing trackers are active',
            'You can clear browser storage or cookies anytime via your browser settings',
          ],
    },
    {
      id: 'security',
      num: '05',
      icon: Lock,
      accent: 'bg-[#E86B12]',
      title: isHi ? 'डेटा सुरक्षा एवं संरक्षण (Data Security)' : 'Data Security & Protection',
      sub: isHi ? 'जानकारी को सुरक्षित रखने के व्यावहारिक उपाय' : 'Practical measures to protect your submitted details',
      paragraphs: isHi
        ? [
            'हम उपयोगकर्ताओं द्वारा साझा की गई जानकारी को अनधिकृत पहुँच, परिवर्तन या दुरुपयोग से बचाने के लिए उचित तकनीकी और प्रशासनिक सावधानियाँ अपनाते हैं।',
            'साथ ही, हम स्पष्ट करते हैं कि इंटरनेट पर कोई भी डिजिटल प्रणाली 100% अभेद्य नहीं होती, इसलिए हम उपयोगकर्ताओं को केवल आवश्यक और सामान्य संपर्क विवरण ही साझा करने की सलाह देते हैं।',
          ]
        : [
            'We follow reasonable technical and administrative safeguards to protect submitted contact and volunteer details against unauthorized access or misuse.',
            'As no online transmission is completely immune to risk, we advise sharing only essential contact information.',
          ],
    },
    {
      id: 'third-party',
      num: '06',
      icon: ExternalLink,
      accent: 'bg-[#096817]',
      title: isHi ? 'तीसरे पक्ष के लिंक (Third-Party Links)' : 'Third-Party Links',
      sub: isHi ? 'बाहरी वेबसाइटों एवं सोशल मीडिया पोर्टल्स से जुड़ाव' : 'External references and social media platforms',
      paragraphs: isHi
        ? [
            'हमारी वेबसाइट के कुछ पेजों पर आधिकारिक संदर्भों, सरकारी पोर्टल्स या सोशल मीडिया प्लेटफॉर्म (जैसे Facebook, YouTube, X) के बाहरी लिंक दिए जा सकते हैं।',
            'जब आप किसी बाहरी लिंक पर क्लिक करके दूसरी वेबसाइट पर जाते हैं, तो वहाँ उस संबंधित वेबसाइट की अपनी गोपनीयता नीति लागू होती है। बाहरी वेबसाइटों की सामग्री या डेटा नीतियों के लिए Mission Protect India उत्तरदायी नहीं है।',
          ]
        : [
            'Certain pages on this website may include external links to public reference records or social media platforms such as Facebook, YouTube, or X.',
            'Once you leave our website via an external link, the privacy policy of that destination site applies. Mission Protect India is not responsible for external websites’ content or privacy practices.',
          ],
    },
    {
      id: 'sharing',
      num: '07',
      icon: Share2,
      accent: 'bg-[#E86B12]',
      title: isHi ? 'जानकारी साझा करना एवं गैर-प्रकटीकरण (Information Sharing)' : 'Information Sharing & Non-Disclosure',
      sub: isHi ? 'तीसरे पक्ष को डेटा न बेचने की स्पष्ट नीति' : 'Strict policy against selling or publicizing user data',
      paragraphs: isHi
        ? [
            'हम आपके व्यक्तिगत संपर्क विवरण (मोबाइल नंबर, ईमेल या पता) को किसी भी बाहरी कंपनी, मार्केटिंग एजेंसी या तीसरे पक्ष को न तो बेचते हैं, न किराए पर देते हैं और न ही सार्वजनिक रूप से वेबसाइट पर प्रदर्शित करते हैं।',
            'किसी व्यक्ति की जानकारी केवल उसी स्थिति में साझा की जा सकती है जब किसी वैधानिक कानून, न्यायालय के आदेश या सरकारी जांच एजेंसी के विधिक निर्देश का पालन करना अनिवार्य हो।',
          ]
        : [
            'We never sell, rent, trade, or publicly display your personal contact details (mobile number, email, or address) to any third party or marketing agency.',
            'Information may only be disclosed if strictly required to comply with applicable law, court orders, or lawful government directives.',
          ],
    },
    {
      id: 'rights',
      num: '08',
      icon: UserCheck,
      accent: 'bg-[#096817]',
      title: isHi ? 'उपयोगकर्ता के अधिकार (User Rights)' : 'Your Rights as a User',
      sub: isHi ? 'अपनी जानकारी देखने, सुधारने और हटाने का अधिकार' : 'Right to review, correct, or remove your submitted details',
      paragraphs: isHi
        ? [
            'आपने वेबसाइट पर जो भी जानकारी साझा की है, उस पर आपका पूरा नियंत्रण रहता है। आप किसी भी समय अपने विवरण में सुधार या उसे हटाने का अनुरोध कर सकते हैं।',
          ]
        : [
            'You retain full control over any personal details you have voluntarily submitted through our forms and can request updates at any time.',
          ],
      bullets: isHi
        ? [
            'अपने द्वारा सबमिट किए गए संपर्क या स्वयंसेवक विवरण की पुष्टि करने का अधिकार',
            'गलत नाम, शहर या संपर्क नंबर में सुधार (Correction) करवाने का अधिकार',
            'अपने रिकॉर्ड को स्थायी रूप से हटवाने (Deletion) का अधिकार',
            'भविष्य में किसी भी समन्वय संदेश से ऑप्ट-आउट (Opt-out) करने का अधिकार',
          ]
        : [
            'Right to verify the contact or volunteer details you submitted',
            'Right to request corrections to your name, city, or contact information',
            'Right to request permanent removal of your submitted record',
            'Right to opt out of any future outreach communication',
          ],
    },
    {
      id: 'children',
      num: '09',
      icon: Baby,
      accent: 'bg-[#E86B12]',
      title: isHi ? 'बच्चों की गोपनीयता (Children’s Privacy)' : 'Children’s Privacy',
      sub: isHi ? 'नाबालिगों के डेटा संरक्षण के प्रति संवेदनशीलता' : 'Protecting minors and requiring guardian consent',
      paragraphs: isHi
        ? [
            'हमारी वेबसाइट सामान्य नागरिक जागरूकता, राष्ट्रीय विकास और वयस्क व युवा सहभागिता के लिए बनाई गई है। हम जानबूझकर 13 वर्ष से कम आयु के बच्चों से कोई भी व्यक्तिगत जानकारी एकत्र नहीं करते हैं।',
            'यदि किसी माता-पिता या अभिभावक को लगता है कि उनके बच्चे ने बिना सहमति के कोई संपर्क विवरण सबमिट कर दिया है, तो वे हमारे संपर्क पेज के माध्यम से तुरंत सूचित कर सकते हैं और हम उस जानकारी को शीघ्र हटा देंगे।',
          ]
        : [
            'This website is intended for general civic awareness and adult/youth participation. We do not knowingly collect personal information from children under the age of 13.',
            'If a parent or guardian believes a child has submitted personal details without consent, please notify us via the Contact page so we can promptly remove the record.',
          ],
    },
  ];

  const tocItems = [
    ...sections.map((s) => ({ id: s.id, num: s.num, title: s.title.split(' (')[0] })),
    { id: 'updates', num: '10', title: isHi ? 'नीति में अपडेट' : 'Policy Updates' },
    { id: 'contact-info', num: '11', title: isHi ? 'संपर्क जानकारी' : 'Contact Info' },
  ];

  return (
    <div className="bg-white">
      {/* 1. Full-Bleed Hero Banner (Matching All Redesigned Pages) */}
      <section className="relative flex min-h-[400px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[480px]">
        <img
          src="/images/about/about-parliament-flag.jpg"
          alt={isHi ? 'गोपनीयता नीति एवं डेटा सुरक्षा' : 'Privacy Policy & Data Protection'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/92 via-[#1C1917]/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-[#1C1917]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#096817] px-4 py-1.5 text-xs font-bold tracking-wider text-white shadow-md">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'Mission Protect India • गोपनीयता नीति' : 'Mission Protect India • Privacy Policy'}</span>
            </span>

            <h1 className="mt-4 font-heading text-4xl font-black text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'गोपनीयता नीति एवं डेटा सुरक्षा' : 'Privacy Policy & Data Security'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="mt-4 text-base font-medium text-stone-100 sm:text-xl">
              {isHi
                ? 'आपकी व्यक्तिगत जानकारी की सुरक्षा, पारदर्शिता और सम्मान हमारी सर्वोच्च प्राथमिकता है।'
                : 'Protecting your personal information with transparency and respect is our top priority.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content with Sticky Sidebar Navigation */}
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
        {/* Left Sticky Quick Navigation */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
          <div className="rounded-3xl border border-stone-200 bg-stone-50 p-6 shadow-sm">
            <h2 className="font-heading text-lg font-black text-[#1C1917]">
              {isHi ? 'मुख्य बिंदु (त्वरित नेविगेशन)' : 'Quick Navigation'}
            </h2>
            <nav className="mt-4 space-y-1.5" aria-label="Privacy policy sections">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-bold text-stone-700 transition-colors hover:bg-white hover:text-[#E86B12] sm:text-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E86B12]/10 text-[11px] font-black text-[#E86B12]">
                    {item.num}
                  </span>
                  <span className="truncate">{item.title}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="rounded-3xl border border-green-200 bg-[#E8F5EA] p-6">
            <div className="flex items-center gap-2 text-sm font-black text-[#096817]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <span>{isHi ? 'हमारी गारंटी' : 'Our Commitment'}</span>
            </div>
            <ul className="mt-3 space-y-2 text-xs font-semibold text-[#1C1917] sm:text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                <span>{isHi ? 'कोई डेटा बिक्री या विज्ञापन नहीं' : 'No data selling or ads'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                <span>{isHi ? 'कोई थर्ड-पार्टी ट्रैकिंग नहीं' : 'No third-party tracking'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#096817]" aria-hidden="true" />
                <span>{isHi ? '100% स्वैच्छिक व पारदर्शी' : '100% voluntary & transparent'}</span>
              </li>
            </ul>
          </div>
        </aside>

        {/* Right Detailed Sections */}
        <div className="space-y-6 lg:col-span-8">
          {sections.map((sec, idx) => {
            const Icon = sec.icon;
            const isAltBg = idx % 2 === 1;
            return (
              <section
                key={sec.id}
                id={sec.id}
                data-aos="fade-up"
                className={`scroll-mt-24 rounded-3xl border border-stone-200 p-6 shadow-sm sm:p-8 ${
                  isAltBg ? 'bg-stone-50' : 'bg-white'
                }`}
              >
                <div className="flex flex-wrap items-start gap-4 border-b border-stone-200/70 pb-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm ${sec.accent}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#E86B12]">
                      {isHi ? `अनुभाग ${sec.num}` : `Section ${sec.num}`}
                    </span>
                    <h2 className="mt-0.5 font-heading text-xl font-black text-[#1C1917] sm:text-2xl">
                      {sec.title}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-[#096817] sm:text-sm">
                      {sec.sub}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-7 text-stone-700 sm:text-base sm:leading-8">
                  {sec.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {sec.bullets && (
                  <ul className="mt-5 space-y-2.5 rounded-2xl border border-stone-200/70 bg-white p-5 text-sm text-[#1C1917]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#096817]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.numbered && (
                  <ol className="mt-5 space-y-3 rounded-2xl border border-stone-200/70 bg-white p-5 text-sm text-[#1C1917]">
                    {sec.numbered.map((item, nIdx) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E86B12] text-xs font-bold text-white">
                          {nIdx + 1}
                        </span>
                        <span className="pt-0.5">{item}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            );
          })}

          {/* 10. Distinct Visual Card: Policy Updates */}
          <section
            id="updates"
            data-aos="fade-up"
            className="scroll-mt-24 rounded-3xl border-l-4 border-[#096817] bg-[#E8F5EA] p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#096817] text-white">
                <RefreshCw className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#096817]">
                  {isHi ? 'अनुभाग 10 • महत्वपूर्ण सूचना' : 'Section 10 • Important Notice'}
                </span>
                <h2 className="mt-1 font-heading text-xl font-black text-[#1C1917] sm:text-2xl">
                  {isHi ? 'गोपनीयता नीति में अपडेट (Policy Updates)' : 'Updates to This Privacy Policy'}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-stone-700 sm:text-base">
                  <p>
                    {isHi
                      ? 'समय-समय पर वेबसाइट की सुविधाओं, जन-संवाद प्रक्रियाओं या विधिक आवश्यकताओं के अनुरूप हम इस गोपनीयता नीति को अद्यतन (Update) कर सकते हैं। किसी भी नए बदलाव को तुरंत इसी पेज पर प्रकाशित किया जाएगा।'
                      : 'We may update this Privacy Policy periodically to reflect improvements in website features, outreach workflows, or legal requirements. Any updates are published directly on this page.'}
                  </p>
                  <p>
                    {isHi
                      ? 'आगंतुकों को सलाह दी जाती है कि वे नवीनतम जानकारी के लिए समय-समय पर इस पेज की समीक्षा करते रहें। नीति में बदलाव के बाद वेबसाइट का निरंतर उपयोग संशोधित शर्तों की स्वीकृति माना जाएगा।'
                      : 'Visitors are encouraged to review this page periodically. Continued use of the website following any update signifies acceptance of the revised policy.'}
                  </p>
                </div>
                <p className="mt-4 inline-block rounded-full bg-white px-4 py-1 text-xs font-bold text-[#096817] shadow-2xs">
                  {isHi ? 'अंतिम अद्यतन: जनवरी 2027' : 'Last Updated: January 2027'}
                </p>
              </div>
            </div>
          </section>

          {/* 11. Distinct Visual Card: Contact Information */}
          <section
            id="contact-info"
            data-aos="fade-up"
            className="scroll-mt-24 overflow-hidden rounded-3xl bg-[#1C1917] p-6 text-white shadow-xl sm:p-10"
          >
            <div className="flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isHi ? 'अनुभाग 11 • संपर्क जानकारी' : 'Section 11 • Contact Information'}</span>
                </span>
                <h2 className="mt-3 font-heading text-2xl font-black text-white sm:text-3xl">
                  {isHi
                    ? 'गोपनीयता या डेटा से जुड़ा कोई प्रश्न है?'
                    : 'Questions About Your Privacy or Data?'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-300 sm:text-base">
                  {isHi
                    ? 'यदि आप अपनी सबमिट की गई जानकारी की समीक्षा करना चाहते हैं, उसमें सुधार करवाना चाहते हैं या उसे हटवाना चाहते हैं, तो कृपया नीचे दिए गए ईमेल, फ़ोन या संपर्क पेज के माध्यम से संदेश भेजें।'
                    : 'If you wish to review, update, or request removal of your submitted details, please reach out via email, phone, or our Contact page.'}
                </p>

                <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-white hover:border-[#E86B12]"
                  >
                    <Mail className="h-4 w-4 text-[#E86B12]" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-white hover:border-[#096817]"
                  >
                    <Phone className="h-4 w-4 text-[#096817]" aria-hidden="true" />
                    <span>{siteConfig.contact.phone}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#096817] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? 'संपर्क करें' : 'Contact Us'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-600 bg-stone-800 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[#E86B12] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? 'मुख्य पृष्ठ' : 'Home'}</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
