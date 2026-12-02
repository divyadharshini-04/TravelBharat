import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { SavedProvider } from './context/SavedContext';
import { CompareProvider } from './context/CompareContext';
import { CinematicTransitionProvider } from './context/CinematicTransitionContext';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import SavedDrawer from './components/SavedDrawer';
import DestinationComparePanel from './components/DestinationComparePanel';

// Pages
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import StateDetails from './pages/StateDetails';
import DestinationDetails from './pages/DestinationDetails';
import Experiences from './pages/Experiences';
import CultureHeritage from './pages/CultureHeritage';
import TravelGuide from './pages/TravelGuide';
import TripPlanner from './pages/TripPlanner';
import About from './pages/About';
import Wishlist from './pages/Wishlist';

// Scroll to top component on route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const PageRoutes = ({ onOpenSearch }) => {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="page-transition-shell">
      <Routes>
        <Route path="/" element={<Home onOpenSearch={onOpenSearch} />} />
        <Route path="/destinations" element={<Destinations />} />
        
        {/* State details routes */}
        <Route path="/destinations/state/:stateSlug" element={<StateDetails />} />
        <Route path="/destinations/:stateSlug" element={<StateDetails />} />

        {/* Individual destination details */}
        <Route path="/destination/:slug" element={<DestinationDetails />} />

        {/* Experiences */}
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/experiences/:slug" element={<Experiences />} />

        {/* Culture & Heritage */}
        <Route path="/culture-heritage" element={<CultureHeritage />} />

        {/* Travel Guide */}
        <Route path="/travel-guide" element={<TravelGuide />} />

        {/* Trip Planner */}
        <Route path="/trip-planner" element={<TripPlanner />} />

        {/* Saved Wishlist */}
        <Route path="/wishlist" element={<Wishlist />} />

        {/* About */}
        <Route path="/about" element={<About />} />

        {/* Fallback */}
        <Route path="*" element={<Home onOpenSearch={onOpenSearch} />} />
      </Routes>
    </div>
  );
};

// Global site footer rendered across all pages
const AppFooter = () => {
  return <Footer />;
};

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Global keyboard shortcut for search (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <SavedProvider>
      <CompareProvider>
        <Router>
          <CinematicTransitionProvider>
            <ScrollToTop />
            <Header onOpenSearch={() => setIsSearchOpen(true)} />

            <main>
              <PageRoutes onOpenSearch={() => setIsSearchOpen(true)} />
            </main>

            <AppFooter />

            {/* Global Modals & Drawers */}
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
            <SavedDrawer />
            <DestinationComparePanel />
          </CinematicTransitionProvider>
        </Router>
      </CompareProvider>
    </SavedProvider>
  );
}

export default App;
