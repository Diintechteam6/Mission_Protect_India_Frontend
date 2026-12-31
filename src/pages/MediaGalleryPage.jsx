import { useState } from 'react';
import { ExternalLink, Image as ImageIcon, PlayCircle } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';
import { NoticeBanner } from '../components/NoticeBanner';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export function MediaGalleryPage() {
  const { t } = useLanguage();
  const m = t.media;

  usePageMeta(m.eyebrow, m.subtitle);

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? m.items
      : m.items.filter((item) => item.category === activeCategory);

  return (
    <div>
      <PageHeader eyebrow={m.eyebrow} title={m.title} subtitle={m.subtitle} />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <NoticeBanner title={m.noticeTitle}>{m.noticeBody}</NoticeBanner>

        {/* Category Filters */}
        <div
          className="flex flex-wrap gap-1.5 sm:gap-2"
          role="tablist"
          aria-label="Media gallery category filters"
        >
          {m.categories.map((category) => {
            const active = activeCategory === category.key;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category.key)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'border border-navy-900/25 bg-white text-navy-900/85 hover:bg-saffron-100'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-dashed border-navy-900/25 bg-white p-10 text-center text-sm text-navy-900/75">
            {m.emptyText}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-xl border border-navy-900/15 bg-white shadow-xs"
              >
                {item.type === 'youtube-placeholder' && item.youtubeEmbedUrl ? (
                  <div className="aspect-video w-full bg-navy-950">
                    <iframe
                      src={item.youtubeEmbedUrl}
                      title={item.title}
                      loading="lazy"
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : item.imageUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="block aspect-video w-full overflow-hidden bg-saffron-100/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </button>
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center bg-saffron-100/70 p-4 text-center text-navy-900/70">
                    {item.type === 'youtube-placeholder' ? (
                      <PlayCircle className="h-10 w-10 text-navy-800" aria-hidden="true" />
                    ) : (
                      <ImageIcon className="h-10 w-10 text-navy-800" aria-hidden="true" />
                    )}
                    <span className="mt-2 text-xs font-medium uppercase tracking-wider">
                      {item.categoryLabel} {m.slotLabel}
                    </span>
                  </div>
                )}

                <div className="p-2.5 sm:p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-saffron-600 sm:text-xs">
                    {item.categoryLabel}
                  </span>
                  <h2 className="mt-1 font-heading text-xs font-bold text-navy-900 sm:text-base">
                    {item.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-navy-900/75 sm:mt-2 sm:line-clamp-none sm:text-xs">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Official Video Channels Directory */}
        <section
          data-aos="fade-up"
          className="rounded-xl border border-navy-900/15 bg-white p-6 sm:p-8"
        >
          <h2 className="font-heading text-xl font-bold text-navy-900 sm:text-2xl">
            {t.mediaExtra.videoDirectoryHeading}
          </h2>
          <p className="mt-1.5 text-sm text-navy-900/75">
            {t.mediaExtra.videoDirectorySubheading}
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {t.mediaExtra.channels.map((ch) => (
              <a
                key={ch.url}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 rounded-xl border border-navy-900/15 bg-saffron-100/50 p-5 transition-colors hover:border-[#001489] hover:bg-white"
              >
                <div>
                  <h3 className="font-heading text-base font-bold text-navy-900 group-hover:text-saffron-600">
                    {ch.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-navy-900/75">
                    {ch.desc}
                  </p>
                </div>
                <ExternalLink
                  className="mt-1 h-4 w-4 shrink-0 text-white/70 group-hover:text-navy-900"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </section>
      </div>

      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
