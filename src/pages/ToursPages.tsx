import { ArrowRight, Check, Minus } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';
import { SafeImage } from '../components/SafeImage';

export function ToursOverviewPage() {
  const { navigate, t } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.tours.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            {t.tours.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.tours.intro}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Featured Classic Tour */}
          <article className="grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-slate-200 overflow-hidden bg-white">
            <div className="lg:col-span-5 h-64 lg:h-auto">
              <SafeImage
                src={SITE_IMAGES.alfamaStreet}
                alt={t.tours.alfama.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#1A4B84]">
                  {t.tours.alfama.tag}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E2A4D]">
                  {t.tours.alfama.name}
                </h2>
                <p className="text-sm text-slate-500 tabular-nums">
                  {t.tours.alfama.meta}
                </p>
                <p className="text-base text-slate-600 leading-relaxed pt-1">
                  {t.tours.alfama.desc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('alfama')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{t.tours.viewTour}</span>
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
          </article>

          {/* Custom & Special 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="rounded-xl border border-slate-200 overflow-hidden bg-[#FAFAFA] flex flex-col justify-between">
              <div>
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={SITE_IMAGES.miradouroGraca}
                    alt={t.tours.custom.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 space-y-3">
                  <p className="text-xs font-semibold text-[#1A4B84]">
                    {t.tours.custom.tag}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                    {t.tours.custom.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {t.tours.custom.meta}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t.tours.custom.desc}
                  </p>
                </div>
              </div>
              <div className="px-7 pb-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('custom')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{t.tours.viewTour}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('booking', { tour: 'custom' })}
                  className="text-sm font-semibold text-[#1A4B84] hover:text-[#0E2A4D] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  {t.tours.bookTour}
                </button>
              </div>
            </article>

            <article className="rounded-xl border border-slate-200 overflow-hidden bg-[#FAFAFA] flex flex-col justify-between">
              <div>
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={SITE_IMAGES.electricTuktuk}
                    alt={t.tours.special.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 space-y-3">
                  <p className="text-xs font-semibold text-[#1A4B84]">
                    {t.tours.special.tag}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                    {t.tours.special.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {t.tours.special.meta}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t.tours.special.desc}
                  </p>
                </div>
              </div>
              <div className="px-7 pb-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('special')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{t.tours.viewTour}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('booking', { tour: 'special' })}
                  className="text-sm font-semibold text-[#1A4B84] hover:text-[#0E2A4D] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  {t.tours.bookTour}
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AlfamaTourPage() {
  const { navigate, t } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
              {t.alfama.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              {t.alfama.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {t.alfama.intro}
            </p>
            <div className="pt-2 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="font-display text-3xl font-bold text-white">
                {t.alfama.priceLabel}
              </span>
              <span className="text-sm text-slate-300">{t.alfama.priceUnit}</span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('booking', { tour: 'alfama' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#071A31] bg-white hover:bg-[#EEF3F9] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.alfama.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-white/15 aspect-[4/3]">
              <SafeImage
                src={SITE_IMAGES.alfamaStreet}
                alt={t.alfama.h1}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Route */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E2A4D]">
              {t.alfama.routeTitle}
            </h2>
            <div className="space-y-4">
              {t.alfama.route.map((stop, idx) => (
                <div
                  key={stop.t}
                  className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-2"
                >
                  <p className="text-xs font-semibold text-[#1A4B84] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}. {stop.t}
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {stop.d}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {t.alfama.routeNote}
            </p>
          </div>

          {/* Features & Included */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-xl border border-slate-200 bg-white space-y-5">
              <h2 className="font-display text-xl font-semibold text-[#0E2A4D]">
                {t.alfama.featuresTitle}
              </h2>
              <ul className="space-y-3 text-sm text-slate-700">
                {t.alfama.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1A4B84] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-xl border border-slate-200 bg-[#EEF3F9] space-y-5">
              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-[#0E2A4D]">
                  {t.alfama.included}
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {t.alfama.includedList.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#1A4B84] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-300/70 space-y-2.5">
                <h3 className="text-sm font-semibold text-[#0E2A4D]">
                  {t.alfama.notIncluded}
                </h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {t.alfama.notIncludedList.map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <Minus className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-300/70 text-sm">
                <span className="font-semibold text-[#0E2A4D]">
                  {t.alfama.availabilityLabel}:{' '}
                </span>
                <span className="text-slate-700 tabular-nums">
                  {t.alfama.availabilityValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CustomTourPage() {
  const { navigate, t } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.custom.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            {t.custom.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.custom.intro}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E2A4D]">
              {t.custom.formTitle}
            </h2>
            <ul className="space-y-4">
              {t.custom.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-[#FAFAFA] text-sm sm:text-base text-slate-700"
                >
                  <Check className="w-5 h-5 text-[#1A4B84] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div>
              <button
                type="button"
                onClick={() => navigate('booking', { tour: 'custom' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.custom.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[16/10]">
              <SafeImage
                src={SITE_IMAGES.miradouroGraca}
                alt={t.custom.h1}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SpecialExperiencesPage() {
  const { navigate, t } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#0E2A4D] text-white py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold text-[#8DB8EA] tracking-wide">
            {t.special.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            {t.special.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {t.special.intro}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.special.items.map((item, idx) => (
              <div
                key={item.t}
                className="p-7 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-3"
              >
                <p className="text-xs font-semibold text-[#1A4B84] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </p>
                <h2 className="font-display text-xl font-semibold text-[#0E2A4D]">
                  {item.t}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>

          <div className="p-8 rounded-xl bg-[#EEF3F9] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#0E2A4D]">
                {t.tours.special.name}
              </h2>
              <p className="text-sm text-slate-600">{t.tours.special.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('booking', { tour: 'special' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.special.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
