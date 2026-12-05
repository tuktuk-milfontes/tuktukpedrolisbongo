import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSite } from '../context/SiteContext';
import { LanguageCode, PageId } from '../types/site';

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'fr', label: 'FR' },
];

export function Header() {
  const { lang, setLang, page, navigate, t } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'tours', label: t.nav.tours },
    { id: 'fleet', label: t.nav.fleet },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNav = (id: PageId) => {
    setMobileOpen(false);
    navigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0E2A4D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A4B84]"
        >
          {SITE_CONFIG.brand}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((item) => {
            const active =
              page === item.id ||
              (item.id === 'tours' &&
                (page === 'alfama' || page === 'custom' || page === 'special'));
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A4B84] ${
                  active
                    ? 'text-[#0E2A4D] border-[#1A4B84] font-semibold'
                    : 'border-transparent hover:text-[#0E2A4D] hover:border-slate-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language select + Primary CTA (plus mobile menu button) */}
        <div className="flex items-center gap-3 shrink-0">
          <label htmlFor="header-lang-select" className="sr-only">
            {t.nav.lang}
          </label>
          <select
            id="header-lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value as LanguageCode)}
            aria-label={t.nav.lang}
            className="hidden sm:inline-block bg-transparent text-xs font-semibold text-slate-700 hover:text-[#0E2A4D] px-2 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A4B84] rounded-md"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => handleNav('booking')}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0E2A4D] hover:bg-[#1A4B84] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4B84]"
          >
            {t.nav.bookNow}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.close : t.nav.menu}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0E2A4D] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-4">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                page === 'home'
                  ? 'bg-[#EEF3F9] text-[#0E2A4D] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.nav.home}
            </button>
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  page === item.id
                    ? 'bg-[#EEF3F9] text-[#0E2A4D] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('reviews')}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                page === 'reviews'
                  ? 'bg-[#EEF3F9] text-[#0E2A4D] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.nav.reviews}
            </button>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-slate-500">{t.nav.lang}</span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    lang === l.code
                      ? 'bg-white text-[#0E2A4D] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
