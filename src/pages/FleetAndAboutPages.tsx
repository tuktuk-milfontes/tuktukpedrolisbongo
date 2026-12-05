import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { SITE_CONFIG, SITE_IMAGES } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';
import { SafeImage } from '../components/SafeImage';

export function FleetPage() {
  const { navigate, t } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.fleet.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            {t.fleet.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.fleet.intro}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Exterior & Interior Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <figure className="space-y-3">
              <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[4/3]">
                <SafeImage
                  src={SITE_IMAGES.electricTuktuk}
                  alt={t.fleet.exterior}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="space-y-1">
                <p className="text-sm font-semibold text-[#0E2A4D]">
                  {t.fleet.exterior}
                </p>
                <p className="text-sm text-slate-600">{t.fleet.exteriorCaption}</p>
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[4/3]">
                <SafeImage
                  src={SITE_IMAGES.tuktukInterior}
                  alt={t.fleet.interior}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="space-y-1">
                <p className="text-sm font-semibold text-[#0E2A4D]">
                  {t.fleet.interior}
                </p>
                <p className="text-sm text-slate-600">{t.fleet.interiorCaption}</p>
              </figcaption>
            </figure>
          </div>

          {/* 4 Vehicle Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.fleet.specs.map((spec, idx) => (
              <div
                key={spec.t}
                className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-2"
              >
                <p className="text-xs font-semibold text-[#1A4B84] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </p>
                <h2 className="font-display text-lg font-semibold text-[#0E2A4D]">
                  {spec.t}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{spec.d}</p>
              </div>
            ))}
          </div>

          {/* Comfort Callout */}
          <div className="p-8 sm:p-10 rounded-xl bg-[#EEF3F9] border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E2A4D]">
                {t.fleet.comfortTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.fleet.comfortText}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('booking')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.fleet.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  const { navigate, t } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.about.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {t.about.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.about.intro}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            {t.about.blocks.map((block, idx) => (
              <div
                key={block.t}
                className="pb-6 border-b border-slate-200 last:border-b-0 space-y-2"
              >
                <p className="text-xs font-semibold text-[#1A4B84] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                  {block.t}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {block.d}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[3/4] max-h-[420px]">
              <SafeImage
                src={SITE_IMAGES.guidePedro}
                alt={SITE_CONFIG.owner}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-7 rounded-xl border border-slate-200 bg-[#EEF3F9] space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#0E2A4D]">
                {t.about.certTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.about.certText}
              </p>
              <dl className="divide-y divide-slate-300/70 text-sm">
                {t.about.cert.map((item) => (
                  <div key={item.k} className="py-3 flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-slate-500">{item.k}</dt>
                    <dd className="font-semibold text-[#0E2A4D]">{item.v}</dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                onClick={() => navigate('booking')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.about.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ReviewsPage() {
  const { navigate, t } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
              {t.reviews.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              {t.reviews.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {t.reviews.intro}
            </p>
          </div>

          <div className="bg-white/10 border border-white/15 rounded-xl p-6 shrink-0 space-y-3">
            <p className="text-xs font-medium text-[#8DB8EA]">
              {t.reviews.ratingLabel}
            </p>
            <div className="flex items-center gap-3 tabular-nums">
              <span className="font-display text-4xl font-bold text-white">
                {SITE_CONFIG.rating.toFixed(1)}
              </span>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-xs text-slate-300">
                  {SITE_CONFIG.reviewCount} {t.reviews.count}
                </p>
              </div>
            </div>
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline underline-offset-4 hover:text-[#8DB8EA]"
            >
              <span>{t.reviews.viewGoogle}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E2A4D]">
            {t.reviews.testimonialsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.reviews.items.map((review) => (
              <article
                key={review.id}
                className="p-7 rounded-xl border border-slate-200 bg-[#FAFAFA] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-xs text-slate-500">{review.date}</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    “{review.text}”
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#0E2A4D]">
                    {review.author}
                  </span>
                  <span>
                    {review.origin} · {review.tour}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('booking')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t.home.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function LegalPage({ type }: { type: 'legal' | 'privacy' | 'terms' }) {
  const { t } = useSite();
  const doc =
    type === 'legal'
      ? t.legal.notice
      : type === 'privacy'
        ? t.legal.privacy
        : t.legal.terms;

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-14 sm:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {doc.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            {doc.h1}
          </h1>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {doc.s.map((sec, idx) => (
            <div
              key={sec.h}
              className="pb-6 border-b border-slate-200 last:border-b-0 space-y-2"
            >
              <h2 className="font-display text-xl font-semibold text-[#0E2A4D]">
                {String(idx + 1).padStart(2, '0')}. {sec.h}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {sec.p}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
