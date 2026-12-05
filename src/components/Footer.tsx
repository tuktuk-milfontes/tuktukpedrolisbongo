import { SITE_CONFIG } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';
import { LanguageCode } from '../types/site';

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'fr', label: 'FR' },
];

export function Footer() {
  const { lang, setLang, navigate, t } = useSite();

  return (
    <footer className="bg-[#071A31] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Credentials */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-[#8DB8EA] transition-colors cursor-pointer"
            >
              {SITE_CONFIG.brand}
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.footer.cert}
            </p>
            <div className="pt-2 text-xs text-slate-300 space-y-1">
              <p>{SITE_CONFIG.address}</p>
              <p>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="hover:text-white underline underline-offset-4 decoration-white/25"
                >
                  {SITE_CONFIG.phone}
                </a>
                <span className="mx-2 text-slate-500">·</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white underline underline-offset-4 decoration-white/25"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wide">
              {t.footer.navTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('fleet')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.fleet}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('gallery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.gallery}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('reviews')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.reviews}
                </button>
              </li>
            </ul>
          </div>

          {/* Tours Column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wide">
              {t.footer.toursTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('alfama')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.tours.alfama.name}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('custom')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.tours.custom.name}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('special')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.tours.special.name}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('booking')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.nav.booking}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wide">
              {t.footer.legalTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('legal')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.footer.legalNotice}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('privacy')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('terms')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  {t.footer.terms}
                </button>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.complaintsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-block"
                >
                  {t.footer.complaints}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Language Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>

          <div className="flex items-center gap-2">
            <span>{t.nav.lang}:</span>
            <div className="flex items-center gap-1">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    lang === l.code
                      ? 'bg-white/15 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
