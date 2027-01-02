import { createContext, useContext, useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

const STORAGE_KEY = 'mpi_admin_site_content_v1';

export const DEFAULT_SITE_CONTENT = {
  settings: {
    brandNameHi: 'मिशन प्रोटेक्ट इंडिया',
    brandNameEn: 'Mission Protect India',
    taglineHi: siteConfig.taglineHi,
    taglineEn: 'Nation First | Security Supreme',
    contactEmail: siteConfig.contact.email,
    contactPhone: siteConfig.contact.phone,
    showFloatingJoin: true,
  },
  pageImages: {
    homeIntroMain: '/images/about/hero-banner.jpg',
    homeModiLao: '/images/modi-loader.jpg',
    homeAmitShah: '/images/amit-shah.jpg',
    aboutHero: '/images/about/about-parliament-flag.jpg',
    aboutIntro: '/images/about/about-parliament-front.jpg',
    aboutVision: '/images/about/about-modern-india.jpg',
    campaignsHero: '/images/campaign/modi-lao-rally.jpg',
    modiAnshHero: '/images/modi-ansh/modi-ansh-hero.jpg',
    securityHero: '/images/security/security-hero.jpg',
    mediaHero: '/images/campaign/national-conference.jpg',
    contactHero: '/images/about/about-parliament-front.jpg',
  },
  hero: {
    badgeHi: 'मिशन प्रोटेक्ट इंडिया • राष्ट्र प्रथम',
    badgeEn: 'Mission Protect India • Nation First',
    titleHi: 'सही सोच, मजबूत भारत',
    titleEn: 'Strong Vision, Rising India',
    subtitleHi: 'सबका साथ, सबका विकास — हर गाँव, हर नागरिक का साथ।',
    subtitleEn: 'Sabka Saath, Sabka Vikas — Together for every village and citizen.',
  },
  latestNews: [
    {
      id: 'news-1',
      titleHi: 'राष्ट्रीय सुरक्षा और नागरिक जागरूकता पर विशेष संवाद अभियान',
      titleEn: 'Special Dialogue Drive on National Security & Citizen Awareness',
      subHi: 'सशक्त राष्ट्र निर्माण में नागरिकों, युवाओं और समाज की सक्रिय भूमिका पर केंद्रित पहल।',
      subEn: 'An initiative focused on the active role of citizens and youth in nation-building.',
      tagHi: 'राष्ट्रीय सुरक्षा',
      tagEn: 'National Security',
      src: '/images/home/leadership-parliament.jpg',
      link: '/national-security',
      accent: 'bg-[#E86B12]',
    },
    {
      id: 'news-2',
      titleHi: 'गाँव-गाँव जनसंपर्क एवं जन-संवाद कार्यक्रम तेज़',
      titleEn: 'Village Outreach & Public Connect Programmes Expanded',
      subHi: 'ग्रामीण स्तर पर जन-जागरूकता, स्वच्छता और सामुदायिक सहयोग का विस्तार।',
      subEn: 'Expanding awareness, cleanliness, and community support at the village level.',
      tagHi: 'अभियान अपडेट',
      tagEn: 'Campaign Update',
      src: '/images/campaign/gatividhi-sabha.jpg',
      link: '/campaigns',
      accent: 'bg-[#096817]',
    },
    {
      id: 'news-3',
      titleHi: 'आधुनिक भारत और विकसित राष्ट्र के विजन पर नई पहल',
      titleEn: 'New Outreach on Modern Infrastructure & Viksit Bharat Vision',
      subHi: 'तेज़ विकास, कनेक्टिविटी और आत्मनिर्भर भारत की दिशा में सकारात्मक संवाद।',
      subEn: 'Positive dialogue on rapid infrastructure growth and self-reliant India.',
      tagHi: 'विकास एवं प्रगति',
      tagEn: 'Development',
      src: '/images/home/viksit-vandebharat.jpg',
      link: '/modi-ansh',
      accent: 'bg-[#1C1917]',
    },
    {
      id: 'news-4',
      titleHi: 'युवा एवं सामाजिक जागरूकता शिविरों का आयोजन',
      titleEn: 'Youth & Social Awareness Camps Organized',
      subHi: 'शिक्षा, तकनीक और राष्ट्र सेवा के लिए युवा स्वयंसेवकों की बढ़ती भागीदारी।',
      subEn: 'Growing participation of youth volunteers in education and national service.',
      tagHi: 'युवा सहभागिता',
      tagEn: 'Youth Drive',
      src: '/images/about/activity-awareness.jpg',
      link: '/about',
      accent: 'bg-[#E86B12]',
    },
  ],
  galleryPhotos: [
    {
      id: 'mg-1',
      category: 'Campaigns',
      categoryLabelHi: 'अभियान एवं रैली',
      categoryLabelEn: 'Campaigns',
      imageUrl: '/images/campaign/modi-lao-rally.jpg',
      titleHi: 'मोदी लाओ देश बचाओ जन-अभियान',
      titleEn: 'Modi Lao Desh Bachao Public Rally',
    },
    {
      id: 'mg-2',
      category: 'Events',
      categoryLabelHi: 'सम्मेलन एवं संवाद',
      categoryLabelEn: 'Events & Dialogue',
      imageUrl: '/images/campaign/national-conference.jpg',
      titleHi: 'राष्ट्रीय सम्मेलन — भारत शक्ति',
      titleEn: 'National Conference — Bharat Shakti',
    },
    {
      id: 'mg-3',
      category: 'Security',
      categoryLabelHi: 'राष्ट्रीय सुरक्षा',
      categoryLabelEn: 'National Security',
      imageUrl: '/images/security/security-hero.jpg',
      titleHi: 'हिमालयी सीमा एवं राष्ट्रीय सुरक्षा',
      titleEn: 'Himalayan Border & National Security',
    },
    {
      id: 'mg-4',
      category: 'Service',
      categoryLabelHi: 'सामाजिक सेवा',
      categoryLabelEn: 'Social Service',
      imageUrl: '/images/campaign/seva-blood-camp.jpg',
      titleHi: 'रक्तदान एवं स्वास्थ्य सेवा शिविर',
      titleEn: 'Blood Donation & Health Camp',
    },
    {
      id: 'mg-5',
      category: 'Campaigns',
      categoryLabelHi: 'अभियान एवं रैली',
      categoryLabelEn: 'Campaigns',
      imageUrl: '/images/campaign/campaign-1.jpg',
      titleHi: 'तिरंगा यात्रा एवं जन सहभागिता',
      titleEn: 'Tiranga Yatra & Public Rally',
    },
    {
      id: 'mg-6',
      category: 'Events',
      categoryLabelHi: 'सम्मेलन एवं संवाद',
      categoryLabelEn: 'Events & Dialogue',
      imageUrl: '/images/campaign/seminar-dialogue.jpg',
      titleHi: 'विचार गोष्ठी एवं विशेषज्ञ संवाद',
      titleEn: 'Seminar & Expert Dialogue',
    },
    {
      id: 'mg-7',
      category: 'Security',
      categoryLabelHi: 'राष्ट्रीय सुरक्षा',
      categoryLabelEn: 'National Security',
      imageUrl: '/images/security/security-disaster.jpg',
      titleHi: 'आपदा प्रबंधन एवं राहत सेवा',
      titleEn: 'Disaster Relief & Rescue Effort',
    },
    {
      id: 'mg-8',
      category: 'Service',
      categoryLabelHi: 'सामाजिक सेवा',
      categoryLabelEn: 'Social Service',
      imageUrl: '/images/campaign/seva-plantation.jpg',
      titleHi: 'ग्रामीण वृक्षारोपण एवं हरित अभियान',
      titleEn: 'Rural Tree Plantation Drive',
    },
    {
      id: 'mg-9',
      category: 'Events',
      categoryLabelHi: 'सम्मेलन एवं संवाद',
      categoryLabelEn: 'Events & Dialogue',
      imageUrl: '/images/modi-ansh/modi-ansh-pledge.jpg',
      titleHi: 'मोदी अंश — राष्ट्र संकल्प समारोह',
      titleEn: 'Modi Ansh — National Pledge Event',
    },
    {
      id: 'mg-10',
      category: 'Events',
      categoryLabelHi: 'सम्मेलन एवं संवाद',
      categoryLabelEn: 'Events & Dialogue',
      imageUrl: '/images/campaign/press-conference.jpg',
      titleHi: 'प्रेस कॉन्फ्रेंस एवं मीडिया संवाद',
      titleEn: 'Press Conference & Media Briefing',
    },
    {
      id: 'mg-11',
      category: 'Security',
      categoryLabelHi: 'राष्ट्रीय सुरक्षा',
      categoryLabelEn: 'National Security',
      imageUrl: '/images/security/security-citizens.jpg',
      titleHi: 'राष्ट्रीय एकता मार्च एवं युवा शक्ति',
      titleEn: 'National Unity March & Youth',
    },
    {
      id: 'mg-12',
      category: 'Service',
      categoryLabelHi: 'सामाजिक सेवा',
      categoryLabelEn: 'Social Service',
      imageUrl: '/images/campaign/seva-cleanliness.jpg',
      titleHi: 'स्वच्छता एवं जन-श्रमदान अभियान',
      titleEn: 'Cleanliness & Community Shramdaan',
    },
  ],
};

function loadInitialContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_SITE_CONTENT.settings, ...(parsed.settings || {}) },
      pageImages: { ...DEFAULT_SITE_CONTENT.pageImages, ...(parsed.pageImages || {}) },
      hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
      latestNews: Array.isArray(parsed.latestNews) ? parsed.latestNews : DEFAULT_SITE_CONTENT.latestNews,
      galleryPhotos: Array.isArray(parsed.galleryPhotos)
        ? parsed.galleryPhotos
        : DEFAULT_SITE_CONTENT.galleryPhotos,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(loadInitialContent);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Ignore quota errors
    }
  }, [content]);

  function updateSettings(nextSettings) {
    setContent((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...nextSettings },
    }));
  }

  function updatePageImage(key, value) {
    setContent((prev) => ({
      ...prev,
      pageImages: { ...prev.pageImages, [key]: value },
    }));
  }

  function updateHero(nextHero) {
    setContent((prev) => ({
      ...prev,
      hero: { ...prev.hero, ...nextHero },
    }));
  }

  function addNewsItem(item) {
    setContent((prev) => ({
      ...prev,
      latestNews: [{ ...item, id: `news-${Date.now()}` }, ...prev.latestNews],
    }));
  }

  function deleteNewsItem(id) {
    setContent((prev) => ({
      ...prev,
      latestNews: prev.latestNews.filter((n) => n.id !== id),
    }));
  }

  function addGalleryPhoto(photo) {
    setContent((prev) => ({
      ...prev,
      galleryPhotos: [{ ...photo, id: `mg-${Date.now()}` }, ...prev.galleryPhotos],
    }));
  }

  function deleteGalleryPhoto(id) {
    setContent((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos.filter((p) => p.id !== id),
    }));
  }

  function resetToDefaults() {
    setContent(DEFAULT_SITE_CONTENT);
  }

  return (
    <SiteContentContext.Provider
      value={{
        content,
        updateSettings,
        updatePageImage,
        updateHero,
        addNewsItem,
        deleteNewsItem,
        addGalleryPhoto,
        deleteGalleryPhoto,
        resetToDefaults,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used within SiteContentProvider');
  }
  return ctx;
}
