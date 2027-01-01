import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Film, Play, Sparkles } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export function MediaGalleryPage() {
  const { lang } = useLanguage();
  const isHi = lang === 'hi';

  usePageMeta(
    isHi ? 'मीडिया गैलरी | Mission Protect India' : 'Media Gallery | Mission Protect India',
    isHi
      ? 'Mission Protect India के अभियानों, राष्ट्रीय सम्मेलनों, सामाजिक सेवा और जन-संवाद की प्रमुख तस्वीरें व वीडियो।'
      : 'Photos and video highlights from Mission Protect India’s campaigns, national conferences, social service, and public dialogues.'
  );

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = [
    { key: 'All', label: isHi ? 'सभी' : 'All' },
    { key: 'Campaigns', label: isHi ? 'अभियान एवं रैली' : 'Campaigns' },
    { key: 'Events', label: isHi ? 'सम्मेलन एवं संवाद' : 'Events & Dialogue' },
    { key: 'Security', label: isHi ? 'राष्ट्रीय सुरक्षा' : 'National Security' },
    { key: 'Service', label: isHi ? 'सामाजिक सेवा' : 'Social Service' },
  ];

  const galleryPhotos = [
    {
      id: 'mg-1',
      category: 'Campaigns',
      categoryLabel: isHi ? 'अभियान एवं रैली' : 'Campaigns',
      imageUrl: '/images/campaign/modi-lao-rally.jpg',
      title: isHi ? 'मोदी लाओ देश बचाओ जन-अभियान' : 'Modi Lao Desh Bachao Public Rally',
    },
    {
      id: 'mg-2',
      category: 'Events',
      categoryLabel: isHi ? 'सम्मेलन एवं संवाद' : 'Events & Dialogue',
      imageUrl: '/images/campaign/national-conference.jpg',
      title: isHi ? 'राष्ट्रीय सम्मेलन — भारत शक्ति' : 'National Conference — Bharat Shakti',
    },
    {
      id: 'mg-3',
      category: 'Security',
      categoryLabel: isHi ? 'राष्ट्रीय सुरक्षा' : 'National Security',
      imageUrl: '/images/security/security-hero.jpg',
      title: isHi ? 'हिमालयी सीमा एवं राष्ट्रीय सुरक्षा' : 'Himalayan Border & National Security',
    },
    {
      id: 'mg-4',
      category: 'Service',
      categoryLabel: isHi ? 'सामाजिक सेवा' : 'Social Service',
      imageUrl: '/images/campaign/seva-blood-camp.jpg',
      title: isHi ? 'रक्तदान एवं स्वास्थ्य सेवा शिविर' : 'Blood Donation & Health Camp',
    },
    {
      id: 'mg-5',
      category: 'Campaigns',
      categoryLabel: isHi ? 'अभियान एवं रैली' : 'Campaigns',
      imageUrl: '/images/campaign/campaign-1.jpg',
      title: isHi ? 'तिरंगा यात्रा एवं जन सहभागिता' : 'Tiranga Yatra & Public Rally',
    },
    {
      id: 'mg-6',
      category: 'Events',
      categoryLabel: isHi ? 'सम्मेलन एवं संवाद' : 'Events & Dialogue',
      imageUrl: '/images/campaign/seminar-dialogue.jpg',
      title: isHi ? 'विचार गोष्ठी एवं विशेषज्ञ संवाद' : 'Seminar & Expert Dialogue',
    },
    {
      id: 'mg-7',
      category: 'Security',
      categoryLabel: isHi ? 'राष्ट्रीय सुरक्षा' : 'National Security',
      imageUrl: '/images/security/security-disaster.jpg',
      title: isHi ? 'आपदा प्रबंधन एवं राहत सेवा' : 'Disaster Relief & Rescue Effort',
    },
    {
      id: 'mg-8',
      category: 'Service',
      categoryLabel: isHi ? 'सामाजिक सेवा' : 'Social Service',
      imageUrl: '/images/campaign/seva-plantation.jpg',
      title: isHi ? 'ग्रामीण वृक्षारोपण एवं हरित अभियान' : 'Rural Tree Plantation Drive',
    },
    {
      id: 'mg-9',
      category: 'Events',
      categoryLabel: isHi ? 'सम्मेलन एवं संवाद' : 'Events & Dialogue',
      imageUrl: '/images/modi-ansh/modi-ansh-pledge.jpg',
      title: isHi ? 'मोदी अंश — राष्ट्र संकल्प समारोह' : 'Modi Ansh — National Pledge Event',
    },
    {
      id: 'mg-10',
      category: 'Events',
      categoryLabel: isHi ? 'सम्मेलन एवं संवाद' : 'Events & Dialogue',
      imageUrl: '/images/campaign/press-conference.jpg',
      title: isHi ? 'प्रेस कॉन्फ्रेंस एवं मीडिया संवाद' : 'Press Conference & Media Briefing',
    },
    {
      id: 'mg-11',
      category: 'Security',
      categoryLabel: isHi ? 'राष्ट्रीय सुरक्षा' : 'National Security',
      imageUrl: '/images/security/security-citizens.jpg',
      title: isHi ? 'राष्ट्रीय एकता मार्च एवं युवा शक्ति' : 'National Unity March & Youth',
    },
    {
      id: 'mg-12',
      category: 'Service',
      categoryLabel: isHi ? 'सामाजिक सेवा' : 'Social Service',
      imageUrl: '/images/campaign/seva-cleanliness.jpg',
      title: isHi ? 'स्वच्छता एवं जन-श्रमदान अभियान' : 'Cleanliness & Community Shramdaan',
    },
  ];

  const filteredItems =
    activeCategory === 'All'
      ? galleryPhotos
      : galleryPhotos.filter((item) => item.category === activeCategory);

  const videos = [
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
  ];

  return (
    <div className="bg-white">
      {/* 1. Full-Bleed Hero Banner */}
      <section className="relative flex min-h-[400px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[480px]">
        <img
          src="/images/campaign/national-conference.jpg"
          alt={isHi ? 'मीडिया गैलरी' : 'Media Gallery'}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/92 via-[#1C1917]/60 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-[#1C1917]/20"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold tracking-wider text-white shadow-md">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'Mission Protect India • मीडिया गैलरी' : 'Mission Protect India • Media'}</span>
            </span>

            <h1 className="mt-4 font-heading text-4xl font-black text-white drop-shadow-md sm:text-5xl">
              {isHi ? 'मीडिया गैलरी (Media Gallery)' : 'Media Gallery'}
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />

            <p className="mt-4 text-base font-medium text-stone-100 sm:text-xl">
              {isHi
                ? 'अभियानों, राष्ट्रीय सम्मेलनों, सामाजिक सेवा और जन-संवाद की प्रमुख तस्वीरें व वीडियो झलकियाँ।'
                : 'Curated photographs and video highlights from our campaigns, conferences, and social service drives.'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Large Photo Gallery with Category Filters */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'तस्वीरों का संग्रह' : 'Photo Collection'}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#1C1917] sm:text-4xl">
              {isHi ? 'प्रमुख फ़ोटो गैलरी' : 'Featured Photo Gallery'}
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Media gallery category filters"
          >
            {categories.map((category) => {
              const active = activeCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.key)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#E86B12] text-white shadow-sm'
                      : 'border border-stone-200 bg-stone-50 text-[#1C1917] hover:border-[#E86B12] hover:bg-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem({ src: item.imageUrl, title: item.title })}
              data-aos="fade-up"
              data-aos-delay={(idx % 6) * 60}
              className="card-3d group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-stone-200 bg-[#1C1917] text-left shadow-md"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#096817] px-3 py-0.5 text-[11px] font-bold shadow-xs">
                    {item.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-colors group-hover:bg-[#E86B12]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Featured Video Highlights */}
      <section className="bg-[#1C1917] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'वीडियो झलकियाँ' : 'Video Highlights'}</span>
            </span>
            <h2 className="mt-3 font-heading text-3xl font-black text-white sm:text-4xl">
              {isHi ? 'विशेष वीडियो संदेश एवं कार्यक्रम' : 'Featured Video Highlights'}
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {videos.map((vid, idx) => (
              <div
                key={vid.src}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-black/40 shadow-xl"
              >
                <div className="flex items-center justify-between bg-[#E86B12] px-5 py-3 text-xs font-bold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{vid.label}</span>
                  </span>
                  <span>MPI</span>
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

      {/* 4. Closing Connect Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-stone-200 bg-stone-50 p-6 shadow-sm sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-black text-[#1C1917]">
              {isHi ? 'अभियानों से जुड़ें या मीडिया संपर्क करें' : 'Join Campaigns or Reach Out for Media'}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {isHi
                ? 'प्रेस कवरेज, कार्यक्रम जानकारी या जन-अभियान में भागीदारी के लिए संपर्क करें।'
                : 'Contact us for press coverage, program details, or public participation.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/campaigns"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-bold text-[#1C1917] transition-colors hover:border-[#096817] hover:text-[#096817] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>{isHi ? 'अभियान देखें' : 'View Campaigns'}</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E86B12] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#096817] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm"
            >
              <span>{isHi ? 'संपर्क करें' : 'Contact Us'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
