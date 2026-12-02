import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Search, 
  Heart, 
  Menu, 
  X, 
  ChevronDown, 
  Globe, 
  Calendar,
  Sparkles,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { regionsData } from '../data/regionsData';
import './Header.css';

const Header = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);
  
  const { savedItems, setIsSavedDrawerOpen } = useSaved();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and dropdowns on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileExpandedSection(null);
  }, [location.pathname]);

  // Close mobile drawer or dropdown on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleMobileSubmenu = (section) => {
    setMobileExpandedSection(mobileExpandedSection === section ? null : section);
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      {/* 1. TOP INFORMATION BAR - Slim, elegant, proper horizontal alignment */}
      <div className="gov-topbar">
        <div className="gov-tricolor-stripe" />
        <div className="gov-topbar-content">
          <div className="gov-topbar-left">
            <span className="gov-portal-title">
              TravelBharat
            </span>
            <span className="gov-sep">•</span>
            <span className="gov-tagline-sub">
              28 States &amp; 8 Union Territories
            </span>
          </div>

          <div className="gov-topbar-right">
            <span className="gov-slogan">India Travel Guide</span>
            <span className="gov-sep">•</span>
            <div className="lang-selector" title="Language">
              <Globe size={12} />
              <span>English</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <div className="main-nav-bar">
        <div className="nav-container">
          {/* 3. LOGO - Refined emblem, balanced typography and spacing */}
          <Link to="/" className="brand-logo" aria-label="TravelBharat Home">
            <div className="logo-emblem">
              <svg viewBox="0 0 40 40" fill="none" className="emblem-svg">
                <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 2" />
                <path d="M20 5 C14.5 14 14.5 26 20 35 C25.5 26 25.5 14 20 5 Z" fill="currentColor" opacity="0.9" />
                <circle cx="20" cy="20" r="4" fill="#FFFFFF" />
                <circle cx="20" cy="20" r="1.75" fill="currentColor" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name font-royal">TRAVELBHARAT</span>
              <span className="brand-tagline">EXPLORE INDIA</span>
            </div>
          </Link>

          {/* 2. MAIN NAVIGATION - Single line, consistent typography & center aligned */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              <li className="nav-item">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  end
                >
                  Home
                </NavLink>
              </li>

              {/* Destinations with Dropdown */}
              <li 
                className="nav-item nav-item-dropdown"
                onMouseEnter={() => setActiveDropdown('destinations')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <NavLink 
                  to="/destinations" 
                  className={({ isActive }) => `nav-link has-dropdown ${isActive ? 'active' : ''}`}
                >
                  <span>Destinations</span>
                  <ChevronDown size={13} className={`dropdown-arrow ${activeDropdown === 'destinations' ? 'open' : ''}`} />
                </NavLink>

                {activeDropdown === 'destinations' && (
                  <div className="mega-dropdown">
                    <div className="mega-dropdown-inner">
                      <div className="mega-col regions-col">
                        <span className="mega-col-title">Explore By Region</span>
                        <div className="region-links-grid">
                          {regionsData.map((reg) => (
                            <Link 
                              key={reg.id} 
                              to={`/destinations?region=${encodeURIComponent(reg.name)}`}
                              className="region-nav-card"
                            >
                              <div className="region-nav-title">{reg.name}</div>
                              <div className="region-nav-count">{reg.states.length} States & UTs</div>
                            </Link>
                          ))}
                        </div>
                        <div className="mega-cta-box">
                          <Link to="/destinations" className="mega-view-all-btn">
                            All 36 States &amp; UTs <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>

                      <div className="mega-col popular-col">
                        <span className="mega-col-title">Popular States</span>
                        <ul className="mega-links-list">
                          <li><Link to="/destinations/state/rajasthan">Rajasthan – Forts &amp; Desert</Link></li>
                          <li><Link to="/destinations/state/kerala">Kerala – Backwaters &amp; Hills</Link></li>
                          <li><Link to="/destinations/state/goa">Goa – Beaches &amp; Heritage</Link></li>
                          <li><Link to="/destinations/state/ladakh">Ladakh – Mountain Passes</Link></li>
                          <li><Link to="/destinations/state/tamil-nadu">Tamil Nadu – Temples &amp; Hills</Link></li>
                          <li><Link to="/destinations/state/uttar-pradesh">Uttar Pradesh – Agra &amp; Varanasi</Link></li>
                          <li><Link to="/destinations/state/himachal-pradesh">Himachal Pradesh – Mountain Valleys</Link></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/experiences" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Experiences
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/culture-heritage" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Culture & Heritage
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/travel-guide" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Travel Guide
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/trip-planner" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Trip Planner
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink 
                  to="/about" 
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  About Us
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* 4. RIGHT-SIDE ACTIONS: Search, Wishlist, Plan Trip Button */}
          <div className="header-actions">
            {/* Search Icon */}
            <button 
              className="action-icon-btn" 
              onClick={onOpenSearch} 
              aria-label="Search destinations, states and experiences"
              title="Search (Ctrl + K)"
            >
              <Search size={18} />
            </button>

            {/* Wishlist / Saved Items Icon */}
            <button 
              className="action-icon-btn saved-btn" 
              onClick={() => setIsSavedDrawerOpen(true)}
              aria-label={`Wishlist (${savedItems.length} saved)`}
              title="View Wishlist"
            >
              <Heart size={18} className={savedItems.length > 0 ? 'heart-filled' : ''} />
              {savedItems.length > 0 && (
                <span className="saved-badge">{savedItems.length}</span>
              )}
            </button>

            {/* Plan Trip Button */}
            <Link to="/trip-planner" className="header-plan-btn">
              <Calendar size={14} />
              <span>Plan Trip</span>
            </Link>

            {/* Mobile Menu Hamburger Toggle */}
            <button 
              className="mobile-hamburger-btn" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* 6. MOBILE DRAWER NAVIGATION */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-nav-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="mobile-brand">
                <span className="brand-name font-royal">TRAVELBHARAT</span>
                <span className="brand-tagline">EXPLORE INDIA</span>
              </div>
              <button 
                className="close-drawer-btn" 
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-search-bar-wrap">
              <button 
                className="mobile-search-trigger"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenSearch();
                }}
              >
                <Search size={15} />
                <span>Search destinations, states...</span>
              </button>
            </div>

            <nav className="mobile-nav-links">
              <NavLink to="/" className="mobile-nav-link" end>
                Home
              </NavLink>

              {/* Mobile Destinations Accordion */}
              <div className="mobile-accordion-item">
                <button 
                  className="mobile-accordion-trigger"
                  onClick={() => toggleMobileSubmenu('destinations')}
                >
                  <span>Destinations</span>
                  <ChevronDown size={15} className={`arrow ${mobileExpandedSection === 'destinations' ? 'open' : ''}`} />
                </button>
                {mobileExpandedSection === 'destinations' && (
                  <div className="mobile-accordion-content">
                    <Link to="/destinations" className="mobile-sublink highlight">
                      All 36 States &amp; UTs →
                    </Link>
                    <div className="mobile-subgroup-title">Popular States</div>
                    <Link to="/destinations/state/rajasthan" className="mobile-sublink">Rajasthan</Link>
                    <Link to="/destinations/state/kerala" className="mobile-sublink">Kerala</Link>
                    <Link to="/destinations/state/goa" className="mobile-sublink">Goa</Link>
                    <Link to="/destinations/state/ladakh" className="mobile-sublink">Ladakh</Link>
                    <Link to="/destinations/state/tamil-nadu" className="mobile-sublink">Tamil Nadu</Link>
                    <Link to="/destinations/state/uttar-pradesh" className="mobile-sublink">Uttar Pradesh</Link>
                    <Link to="/destinations/state/himachal-pradesh" className="mobile-sublink">Himachal Pradesh</Link>
                  </div>
                )}
              </div>

              <NavLink to="/experiences" className="mobile-nav-link">
                Experiences
              </NavLink>

              <NavLink to="/culture-heritage" className="mobile-nav-link">
                Culture & Heritage
              </NavLink>

              <NavLink to="/travel-guide" className="mobile-nav-link">
                Travel Guide
              </NavLink>

              <NavLink to="/trip-planner" className="mobile-nav-link">
                Trip Planner
              </NavLink>

              <NavLink to="/about" className="mobile-nav-link">
                About Us
              </NavLink>
            </nav>

            <div className="mobile-drawer-footer">
              <Link to="/trip-planner" className="btn-primary full-width-btn">
                <Calendar size={15} />
                <span>Plan Trip</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
