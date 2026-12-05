import { ArrowRight, Star } from 'lucide-react';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  const { navigate, t } = useSite();

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-[#071A31] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_IMAGES.heroLisbon}
            alt="Vista panorâmica sobre Alfama, Castelo de São Jorge e Rio Tejo em Lisboa"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A31]/90 via-[#071A31]/72 to-[#071A31]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A31]/80 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-medium text-[#8DB8EA] tracking-wide">
              {t.home.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight text-white">
              {t.home.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {t.home.sub}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('booking', { tour: 'alfama' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#071A31] bg-white hover:bg-[#EEF3F9] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{t.home.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('tours')}
                className="inline-flex items-center px-5 py-3.5 text-sm font-semibold text-white border border-white/30 hover:border-white/70 hover:bg-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                {t.home.ctaSecondary}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-item trust & specification strip */}
      <section className="bg-[#EEF3F9] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm font-medium text-[#0E2A4D]">
            {t.home.trustItems.map((item) => (
              <div key={item} className="flex items-center gap-2.5 tabular-nums">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A4B84] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Tour Split Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <SafeImage
                src={SITE_IMAGES.electricTuktuk}
                alt="TukTuk elétrico azul-marinho estacionado em Lisboa junto a fachada de azulejos"
                className="w-full h-72 sm:h-96 lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#1A4B84] tracking-wide">
                  {t.home.featEyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A4D] tracking-tight">
                  {t.home.featTitle}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500 tabular-nums">
                  {t.home.featMeta.map((meta, idx) => (
                    <span key={meta} className="inline-flex items-center gap-3">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{meta}</span>
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-base text-slate-600 leading-relaxed">
                {t.home.featText}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('alfama')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.home.featCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('booking', { tour: 'alfama' })}
                  className="text-sm font-semibold text-[#1A4B84] hover:text-[#0E2A4D] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  {t.tours.bookTour}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Tuktukpedrolisbon */}
      <section className="py-16 sm:py-24 bg-[#FAFAFA] border-y border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-semibold text-[#1A4B84] tracking-wide">
              {t.home.whyEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A4D] tracking-tight">
              {t.home.whyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.home.why.map((item, idx) => (
              <div
                key={item.t}
                className="bg-white p-7 sm:p-8 rounded-xl border border-slate-200/90 space-y-3"
              >
                <p className="text-xs font-semibold text-[#1A4B84] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0E2A4D]">
                  {item.t}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Meet Your Guide Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#1A4B84] tracking-wide">
                  {t.home.guideEyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A4D] tracking-tight">
                  {t.home.guideTitle}
                </h2>
              </div>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {t.home.guideText}
              </p>
              <div className="text-sm text-slate-500 flex flex-wrap gap-x-3 gap-y-1">
                <span>{SITE_CONFIG.rnaat}</span>
                <span aria-hidden="true">·</span>
                <span>PT / EN / ES / FR</span>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0E2A4D] border border-slate-300 hover:border-[#0E2A4D] hover:bg-[#EEF3F9] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.home.guideCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[3/4] max-h-[460px] mx-auto lg:ml-auto">
                <SafeImage
                  src={SITE_IMAGES.guidePedro}
                  alt="Pedro Azevedo Lemos junto ao TukTuk elétrico em Lisboa"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Social Proof / Reviews Highlight */}
      <section className="py-16 sm:py-24 bg-[#EEF3F9] border-y border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold text-[#1A4B84] tracking-wide">
                {t.home.reviewsEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A4D] tracking-tight">
                {t.home.reviewsTitle}
              </h2>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right tabular-nums">
                <div className="flex items-center gap-1 justify-end text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                  <span className="ml-1.5 text-lg font-bold text-[#0E2A4D]">
                    {SITE_CONFIG.rating.toFixed(1)}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  {SITE_CONFIG.reviewCount} {t.reviews.count}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('reviews')}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0E2A4D] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.home.reviewsCta}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.reviews.items.slice(0, 2).map((review) => (
              <article
                key={review.id}
                className="bg-white p-7 rounded-xl border border-slate-200/90 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-500" aria-label={`${review.rating} / 5`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    “{review.text}”
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#0E2A4D]">{review.author}</span>
                  <span>
                    {review.origin} · {review.tour}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#1A4B84] tracking-wide">
                {t.home.galleryEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A4D] tracking-tight">
                {t.home.galleryTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A4B84] hover:text-[#0E2A4D] whitespace-nowrap cursor-pointer"
            >
              <span>{t.home.galleryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-7 overflow-hidden rounded-xl border border-slate-200 h-72 sm:h-80">
              <SafeImage
                src={SITE_IMAGES.miradouroGraca}
                alt="Pôr do sol no Miradouro da Graça em Lisboa"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-5 overflow-hidden rounded-xl border border-slate-200 h-72 sm:h-80">
              <SafeImage
                src={SITE_IMAGES.alfamaStreet}
                alt="Rua típica em calçada portuguesa no bairro de Alfama"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final Conversion CTA */}
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {t.home.ctaTitle}
            </h2>
            <p className="text-base text-slate-200 leading-relaxed">
              {t.home.ctaText}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => navigate('booking')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0E2A4D] bg-white hover:bg-[#EEF3F9] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>{t.home.ctaBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
