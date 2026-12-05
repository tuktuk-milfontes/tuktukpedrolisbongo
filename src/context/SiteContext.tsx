import React, { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { LanguageCode, PageId, SiteDictionary, TourOptionId } from '../types/site';

interface SiteContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  page: PageId;
  selectedTour: TourOptionId;
  navigate: (page: PageId, options?: { tour?: TourOptionId }) => void;
  t: SiteDictionary;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'tours',
  'alfama',
  'custom',
  'special',
  'fleet',
  'gallery',
  'reviews',
  'booking',
  'contact',
  'legal',
  'privacy',
  'terms',
];

function getInitialLang(): LanguageCode {
  try {
    const saved = localStorage.getItem('tuktukpedrolisbon_lang');
    if (saved === 'pt' || saved === 'en' || saved === 'es' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'pt';
}

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(getInitialLang);
  const [page, setPage] = useState<PageId>(getPageFromHash);
  const [selectedTour, setSelectedTour] = useState<TourOptionId>('alfama');

  const t = TRANSLATIONS[lang];

  const setLang = (nextLang: LanguageCode) => {
    setLangState(nextLang);
    try {
      localStorage.setItem('tuktukpedrolisbon_lang', nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  const navigate = (nextPage: PageId, options?: { tour?: TourOptionId }) => {
    if (options?.tour) {
      setSelectedTour(options.tour);
    }
    setPage(nextPage);
    if (typeof window !== 'undefined') {
      const targetHash = nextPage === 'home' ? '#/' : `#/${nextPage}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : lang;
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  return (
    <SiteContext.Provider value={{ lang, setLang, page, selectedTour, navigate, t }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
