import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SiteProvider, useSite } from './context/SiteContext';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import {
  AboutPage,
  FleetPage,
  LegalPage,
  ReviewsPage,
} from './pages/FleetAndAboutPages';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import {
  AlfamaTourPage,
  CustomTourPage,
  SpecialExperiencesPage,
  ToursOverviewPage,
} from './pages/ToursPages';

function PageView() {
  const { page } = useSite();

  switch (page) {
    case 'about':
      return <AboutPage />;
    case 'tours':
      return <ToursOverviewPage />;
    case 'alfama':
      return <AlfamaTourPage />;
    case 'custom':
      return <CustomTourPage />;
    case 'special':
      return <SpecialExperiencesPage />;
    case 'fleet':
      return <FleetPage />;
    case 'gallery':
      return <GalleryPage />;
    case 'reviews':
      return <ReviewsPage />;
    case 'booking':
      return <BookingPage />;
    case 'contact':
      return <ContactPage />;
    case 'legal':
      return <LegalPage type="legal" />;
    case 'privacy':
      return <LegalPage type="privacy" />;
    case 'terms':
      return <LegalPage type="terms" />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <SiteProvider>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-1">
          <PageView />
        </main>
        <Footer />
      </div>
    </SiteProvider>
  );
}
