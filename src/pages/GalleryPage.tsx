import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';
import { GalleryCategory } from '../types/site';
import { SafeImage } from '../components/SafeImage';

const IMAGE_MAP: Record<string, string> = {
  'hero-alfama': SITE_IMAGES.heroLisbon,
  'tuktuk-azulejos': SITE_IMAGES.electricTuktuk,
  'alfama-lane': SITE_IMAGES.alfamaStreet,
  'miradouro-graca': SITE_IMAGES.miradouroGraca,
  'guide-pedro': SITE_IMAGES.guidePedro,
  'tuktuk-cabin': SITE_IMAGES.tuktukInterior,
};

export function GalleryPage() {
  const { t } = useSite();
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: t.gallery.all },
    { id: 'tuktuk', label: t.gallery.cats.tuktuk },
    { id: 'guide', label: t.gallery.cats.guide },
    { id: 'lisbon', label: t.gallery.cats.lisbon },
    { id: 'viewpoints', label: t.gallery.cats.viewpoints },
    { id: 'experiences', label: t.gallery.cats.experiences },
  ];

  const filteredItems =
    filter === 'all'
      ? t.gallery.items
      : t.gallery.items.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.gallery.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            {t.gallery.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.gallery.intro}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label={t.gallery.eyebrow}
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl w-fit"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={filter === cat.id}
                onClick={() => {
                  setFilter(cat.id);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  filter === cat.id
                    ? 'bg-white text-[#0E2A4D] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left rounded-xl border border-slate-200 overflow-hidden bg-[#FAFAFA] hover:border-[#1A4B84] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4B84]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={IMAGE_MAP[item.id] ?? SITE_IMAGES.heroLisbon}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs font-medium text-[#1A4B84]">
                    {t.gallery.cats[item.category]}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#0E2A4D]">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#071A31]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#1A4B84]">
                  {t.gallery.cats[activeItem.category]}
                </p>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#0E2A4D]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.close}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#0E2A4D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-950 aspect-[16/10] max-h-[65vh]">
              <SafeImage
                src={IMAGE_MAP[activeItem.id] ?? SITE_IMAGES.heroLisbon}
                alt={activeItem.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 bg-white border-t border-slate-200">
              <p className="text-xs sm:text-sm text-slate-600">
                {activeItem.caption}
              </p>
              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label={t.gallery.prev}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 text-[#0E2A4D] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label={t.gallery.next}
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 text-[#0E2A4D] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
