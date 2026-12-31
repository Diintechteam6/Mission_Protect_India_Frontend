import { useState } from 'react';
import { Image as ImageIcon, Play } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export function MediaGalleryPage() {
  const { lang, t } = useLanguage();
  const isHi = lang === 'hi';
  const m = t.media;

  usePageMeta(m.eyebrow, m.subtitle);

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const allPhotos = [
    ...m.items.filter((i) => i.imageUrl),
    {
      id: 'extra-1',
      category: 'Campaign',
      categoryLabel: isHi ? 'अभियान' : 'Campaign',
      imageUrl: '/images/home/leadership-flag.jpg',
      title: isHi ? 'तिरंगा व राष्ट्र गौरव' : 'National Pride & Tiranga',
    },
    {
      id: 'extra-2',
      category: 'Campaign',
      categoryLabel: isHi ? 'अभियान' : 'Campaign',
      imageUrl: '/images/home/leadership-rally.jpg',
      title: isHi ? 'जन-जन का विश्वास' : 'Mass Public Rally',
    },
    {
      id: 'extra-3',
      category: 'Events',
      categoryLabel: isHi ? 'कार्यक्रम' : 'Events',
      imageUrl: '/images/home/viksit-vandebharat.jpg',
      title: isHi ? 'वंदे भारत एक्सप्रेस' : 'Vande Bharat Express',
    },
    {
      id: 'extra-4',
      category: 'Events',
      categoryLabel: isHi ? 'कार्यक्रम' : 'Events',
      imageUrl: '/images/home/viksit-isro.jpg',
      title: isHi ? 'इसरो अंतरिक्ष प्रक्षेपण' : 'ISRO Space Launch',
    },
    {
      id: 'extra-5',
      category: 'Campaign',
      categoryLabel: isHi ? 'अभियान' : 'Campaign',
      imageUrl: '/images/home/campaign-swachh.jpg',
      title: isHi ? 'स्वच्छ भारत अभियान' : 'Swachh Bharat Abhiyan',
    },
    {
      id: 'extra-6',
      category: 'Campaign',
      categoryLabel: isHi ? 'अभियान' : 'Campaign',
      imageUrl: '/images/home/campaign-g20.jpg',
      title: isHi ? 'जी-20 भारत 2023' : 'G20 India 2023',
    },
  ];

  const filteredItems =
    activeCategory === 'All'
      ? allPhotos
      : allPhotos.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-[#FFFAF5]">
      {/* Hero Banner */}
      <section className="relative flex min-h-[340px] items-center overflow-hidden bg-[#1C1917] text-white sm:min-h-[420px]">
        <img
          src="/images/gallery/gallery-campaign.jpg"
          alt={m.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/90 via-[#1C1917]/55 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E86B12] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{m.eyebrow}</span>
            </span>
            <h1 className="mt-4 font-heading text-3xl font-black text-white sm:text-5xl">
              {m.title}
            </h1>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#E86B12] via-white to-[#096817]" />
            <p className="mt-4 text-sm font-medium text-stone-200 sm:text-lg">
              {m.subtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Featured Videos Section (PM1, PM2, PM3) */}
        <section>
          <span className="inline-block rounded-full bg-[#FFF4EB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E86B12]">
            {isHi ? 'वीडियो झलकियाँ' : 'Video Highlights'}
          </span>
          <h2 className="mt-2 font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
            {isHi ? 'विशेष वीडियो संदेश' : 'Featured Video Reels'}
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {[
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
            ].map((vid) => (
              <div
                key={vid.src}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#E86B12]/35 bg-[#1C1917] shadow-lg"
              >
                <div className="flex items-center justify-between bg-[#E86B12] px-4 py-2.5 text-xs font-bold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{vid.label}</span>
                  </span>
                  <span>PM</span>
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
        </section>

        {/* Photo Gallery with Category Filters */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-heading text-2xl font-black text-[#1C1917] sm:text-3xl">
              {isHi ? 'फ़ोटो गैलरी' : 'Photo Gallery'}
            </h2>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Media gallery category filters"
            >
              {m.categories
                .filter((cat) => cat.key !== 'Videos')
                .map((category) => {
                  const active = activeCategory === category.key;
                  return (
                    <button
                      key={category.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category.key)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                        active
                          ? 'bg-[#E86B12] text-white shadow-sm'
                          : 'border border-orange-200 bg-white text-[#1C1917] hover:bg-[#FFF4EB]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSelectedItem({ src: item.imageUrl, title: item.title })
                }
                className="card-3d group relative aspect-[4/3] overflow-hidden rounded-2xl border border-orange-200/80 bg-[#1C1917] text-left shadow-md"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <span className="inline-block rounded-full bg-[#096817] px-2 py-0.5 text-[10px] font-bold">
                    {item.categoryLabel}
                  </span>
                  <p className="mt-1 line-clamp-1 text-xs font-bold sm:text-sm">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
