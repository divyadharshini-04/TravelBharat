import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  X, 
  ChevronRight, 
  ChevronDown, 
  Calendar, 
  Train, 
  Plane, 
  Compass, 
  FileText, 
  ShieldCheck, 
  Check, 
  CheckCircle2, 
  Heart, 
  Sparkles, 
  Clock, 
  ArrowRight, 
  MapPin, 
  Phone, 
  ExternalLink, 
  HeartHandshake, 
  Leaf, 
  RotateCcw,
  BookOpen,
  Info,
  Sun,
  CloudRain,
  Snowflake,
  AlertTriangle
} from 'lucide-react';
import { travelGuideData } from '../data/travelGuideData';
import { useSaved } from '../context/SavedContext';
import './TravelGuide.css';

// Icon resolver helper for essential guides
const getGuideIcon = (iconName) => {
  switch (iconName) {
    case 'Calendar': return <Calendar size={26} />;
    case 'Train': return <Train size={26} />;
    case 'FileText': return <FileText size={26} />;
    case 'ShieldCheck': return <ShieldCheck size={26} />;
    default: return <Compass size={26} />;
  }
};

const getSeasonIcon = (seasonId) => {
  switch (seasonId) {
    case 'winter': return <Snowflake size={16} />;
    case 'summer': return <Sun size={16} />;
    case 'monsoon': return <CloudRain size={16} />;
    default: return <Calendar size={16} />;
  }
};

const TravelGuide = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { savedItems } = useSaved();

  // Search State in Hero
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Active Essential Guide Tab (for deep dive section)
  const [activeEssentialTab, setActiveEssentialTab] = useState('best-time');

  // Seasonal Travel Recommendations Interactive State
  const [selectedSeasonId, setSelectedSeasonId] = useState('winter');
  const [selectedMonthShort, setSelectedMonthShort] = useState(() => {
    const monthShorts = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return monthShorts[new Date().getMonth()] || 'Nov';
  });

  // Modal state for Editorial Tips
  const [activeModalTip, setActiveModalTip] = useState(null);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Interactive Checklist State (persisted in localStorage)
  const CHECKLIST_STORAGE_KEY = 'travelbharat_travel_guide_checklist_v1';
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse checklist state from localStorage:', e);
    }
    // Default: first item checked as sample encouragement
    return { weather: true, documents: false, transport: false, destinations: false, essentials: false };
  });

  // Save checklist to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch (e) {
      console.warn('Failed to save checklist to localStorage:', e);
    }
  }, [checkedItems]);

  const toggleChecklistItem = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleResetChecklist = () => {
    const resetState = { weather: false, documents: false, transport: false, destinations: false, essentials: false };
    setCheckedItems(resetState);
  };

  const handleMarkAllChecklist = () => {
    const allChecked = { weather: true, documents: true, transport: true, destinations: true, essentials: true };
    setCheckedItems(allChecked);
  };

  // Calculate completed checklist count and percentage
  const totalChecklistItems = travelGuideData.defaultChecklistItems.length;
  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const checklistProgressPercent = Math.round((completedChecklistCount / totalChecklistItems) * 100);

  // Smooth scroll to an element ID
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle incoming footer hash routes (#faqs, #seasons, #emergency)
  useEffect(() => {
    const hash = location.hash;
    if (!hash) return;

    if (hash === '#faqs') {
      setTimeout(() => scrollToSection('faqs-section'), 120);
    } else if (hash === '#seasons') {
      setActiveEssentialTab('best-time');
      setTimeout(() => scrollToSection('seasonal-planner'), 160);
    } else if (hash === '#emergency') {
      setActiveEssentialTab('safety-tips');
      setTimeout(() => scrollToSection('essential-guides-detail'), 160);
    }
  }, [location.hash]);

  const activeSeasonGuide = useMemo(
    () => travelGuideData.seasonalGuides.find((s) => s.id === selectedSeasonId) || travelGuideData.seasonalGuides[0],
    [selectedSeasonId]
  );

  const activeMonthGuide = useMemo(
    () => travelGuideData.monthlyRecommendations.find((m) => m.short === selectedMonthShort) || travelGuideData.monthlyRecommendations[0],
    [selectedMonthShort]
  );

  // Handle clicking an essential guide card: switches the tab and scrolls to detail
  const handleSelectEssentialGuide = (guideId) => {
    setActiveEssentialTab(guideId);
    scrollToSection('essential-guides-detail');
  };

  // Filter guides, tips, and styles based on hero search query
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return null;

    const matchedGuides = travelGuideData.essentialGuides.filter(
      (g) => g.title.toLowerCase().includes(query) || g.description.toLowerCase().includes(query) || g.tag.toLowerCase().includes(query)
    );

    const matchedTips = travelGuideData.travelTipsAndInspiration.filter(
      (t) => t.title.toLowerCase().includes(query) || t.summary.toLowerCase().includes(query) || t.eyebrow.toLowerCase().includes(query)
    );

    const matchedStyles = travelGuideData.travelStyles.filter(
      (s) => s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query) || s.location.toLowerCase().includes(query) || s.tag.toLowerCase().includes(query)
    );

    const matchedFaqs = travelGuideData.faqs.filter(
      (f) => f.q.toLowerCase().includes(query) || f.a.toLowerCase().includes(query)
    );

    const totalMatches = matchedGuides.length + matchedTips.length + matchedStyles.length + matchedFaqs.length;

    return {
      query,
      totalMatches,
      matchedGuides,
      matchedTips,
      matchedStyles,
      matchedFaqs
    };
  }, [searchQuery]);

  return (
    <div className="travel-guide-page-root">
      
      {/* =========================================================================
          SECTION 1: CINEMATIC FULL-WIDTH HERO SECTION
          ========================================================================= */}
      <section className="guide-hero-section">
        {/* Background Image & Scrim */}
        <div className="guide-hero-bg-container">
          <img 
            src={travelGuideData.hero.image} 
            alt="Travel India The Right Way - TravelBharat" 
            className="guide-hero-img"
          />
          <div className="guide-hero-dark-scrim" />
          <div className="guide-hero-texture-overlay" />
        </div>

        {/* Hero Content Box */}
        <div className="container guide-hero-container">
          <motion.div 
            className="guide-hero-content-box"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Label */}
            <div className="guide-hero-eyebrow-badge">
              <span>{travelGuideData.hero.label}</span>
            </div>

            {/* Main Heading */}
            <h1 className="guide-hero-heading">
              India Travel Guide
            </h1>

            {/* Subtitle Description */}
            <p className="guide-hero-desc">
              {travelGuideData.hero.subtitle}
            </p>

            {/* Search Bar & Explore Button */}
            <div className="guide-search-interactive-wrapper">
              <form 
                className={`guide-search-form ${isSearchFocused ? 'focused' : ''}`}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchResults && searchResults.totalMatches > 0) {
                    scrollToSection('search-results-anchor');
                  } else {
                    scrollToSection('essential-guides');
                  }
                }}
              >
                <div className="guide-search-input-group">
                  <Search size={20} className="guide-search-icon" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                    placeholder="Search destinations, weather, trains, packing, visa..."
                    className="guide-search-field"
                    aria-label="Search travel guide"
                  />
                  {searchQuery && (
                    <button 
                      type="button" 
                      onClick={() => setSearchQuery('')}
                      className="guide-search-clear-btn"
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <button 
                  type="button"
                  onClick={() => scrollToSection('essential-guides')}
                  className="btn-guide-explore-orange"
                >
                  <span>Explore Guides</span>
                  <ArrowRight size={16} />
                </button>
              </form>

              {/* Quick Topic Chips */}
              <div className="guide-hero-quick-chips">
                <span className="chips-label">Popular Topics:</span>
                <button 
                  type="button" 
                  onClick={() => handleSelectEssentialGuide('best-time')} 
                  className="quick-chip"
                >
                  Best Time to Visit
                </button>
                <button 
                  type="button" 
                  onClick={() => handleSelectEssentialGuide('getting-around')} 
                  className="quick-chip"
                >
                  Train & Flight Transit
                </button>
                <button 
                  type="button" 
                  onClick={() => {
                    const tip = travelGuideData.travelTipsAndInspiration.find(t => t.id === 'first-time');
                    if (tip) setActiveModalTip(tip);
                  }} 
                  className="quick-chip"
                >
                  First-Time Tips
                </button>
                <button 
                  type="button" 
                  onClick={() => {
                    const tip = travelGuideData.travelTipsAndInspiration.find(t => t.id === 'packing-checklist');
                    if (tip) setActiveModalTip(tip);
                  }} 
                  className="quick-chip"
                >
                  Packing Checklist
                </button>
                <button 
                  type="button" 
                  onClick={() => scrollToSection('interactive-checklist')} 
                  className="quick-chip"
                >
                  Ready for Journey?
                </button>
              </div>

              {/* Live Search Quick Results Tray (appears when typing) */}
              {searchResults && (
                <div id="search-results-anchor" className="guide-live-search-dropdown">
                  <div className="search-dropdown-header">
                    <span>
                      Found <strong>{searchResults.totalMatches}</strong> matching topics for "{searchResults.query}"
                    </span>
                    <button 
                      type="button" 
                      onClick={() => setSearchQuery('')}
                      className="dropdown-dismiss-btn"
                    >
                      Close Results
                    </button>
                  </div>

                  {searchResults.totalMatches === 0 ? (
                    <div className="search-no-results">
                      <p>No exact topics found. Try searching for "trains", "weather", "visa", "packing", or "Kerala".</p>
                    </div>
                  ) : (
                    <div className="search-results-list">
                      {/* Matched Essential Guides */}
                      {searchResults.matchedGuides.map((g) => (
                        <div 
                          key={g.id} 
                          className="search-result-row"
                          onClick={() => {
                            handleSelectEssentialGuide(g.id);
                            setSearchQuery('');
                          }}
                        >
                          <span className="res-badge res-guide">Guide</span>
                          <div className="res-info">
                            <strong>{g.title}</strong>
                            <p>{g.description}</p>
                          </div>
                          <ChevronRight size={16} className="res-chevron" />
                        </div>
                      ))}

                      {/* Matched Tips */}
                      {searchResults.matchedTips.map((t) => (
                        <div 
                          key={t.id} 
                          className="search-result-row"
                          onClick={() => {
                            setActiveModalTip(t);
                            setSearchQuery('');
                          }}
                        >
                          <span className="res-badge res-tip">Tip</span>
                          <div className="res-info">
                            <strong>{t.title}</strong>
                            <p>{t.summary}</p>
                          </div>
                          <ChevronRight size={16} className="res-chevron" />
                        </div>
                      ))}

                      {/* Matched Travel Styles */}
                      {searchResults.matchedStyles.map((s) => (
                        <div 
                          key={s.id} 
                          className="search-result-row"
                          onClick={() => {
                            scrollToSection('travel-styles');
                            setSearchQuery('');
                          }}
                        >
                          <span className="res-badge res-style">Style</span>
                          <div className="res-info">
                            <strong>{s.title} ({s.location})</strong>
                            <p>{s.description}</p>
                          </div>
                          <ChevronRight size={16} className="res-chevron" />
                        </div>
                      ))}

                      {/* Matched FAQs */}
                      {searchResults.matchedFaqs.map((f, i) => (
                        <div 
                          key={i} 
                          className="search-result-row"
                          onClick={() => {
                            scrollToSection('faqs-section');
                            setOpenFaqIndex(travelGuideData.faqs.findIndex(x => x.q === f.q));
                            setSearchQuery('');
                          }}
                        >
                          <span className="res-badge res-faq">FAQ</span>
                          <div className="res-info">
                            <strong>{f.q}</strong>
                            <p>{f.a.slice(0, 110)}...</p>
                          </div>
                          <ChevronRight size={16} className="res-chevron" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: ESSENTIAL TRAVEL GUIDES (4 CARDS)
          ========================================================================= */}
      <section id="essential-guides" className="guide-essentials-section">
        <div className="container">
          {/* Section Header */}
          <div className="guide-section-header text-center">
            <span className="guide-eyebrow-tag">Essentials</span>
            <h2 className="guide-section-title">
              Before You Go
            </h2>
            <p className="guide-section-desc">
              Seasons, transport, visa rules, and safety numbers for travelling in India.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="guide-essentials-grid">
            {travelGuideData.essentialGuides.map((guide, idx) => (
              <motion.div
                key={guide.id}
                className={`essential-guide-card ${activeEssentialTab === guide.id ? 'active-card' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => handleSelectEssentialGuide(guide.id)}
              >
                {/* Top Badge & Icon */}
                <div className="essential-card-top">
                  <div className="essential-icon-badge">
                    {getGuideIcon(guide.icon)}
                  </div>
                  <span className="essential-tag-pill">{guide.tag}</span>
                </div>

                {/* Card Title & Description */}
                <h3 className="essential-card-title">{guide.title}</h3>
                <p className="essential-card-desc">{guide.description}</p>

                {/* Quick Fact Callout */}
                <div className="essential-fact-box">
                  <Info size={14} className="fact-info-icon" />
                  <span>{guide.quickFact}</span>
                </div>

                {/* Explore Guide Action */}
                <div className="essential-card-action">
                  <span className="action-text">Explore Guide</span>
                  <div className="action-arrow-bubble">
                    <ArrowRight size={15} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* =========================================================================
              DEEP-DIVE INTERACTIVE GUIDE DETAILS (ACCORDION / TABS EXPANDER)
              ========================================================================= */}
          <div id="essential-guides-detail" className="essential-detail-container">
            {/* Tab Buttons Bar */}
            <div className="detail-tabs-bar">
              {travelGuideData.essentialGuides.map((g) => (
                <button
                  key={g.id}
                  className={`detail-tab-btn ${activeEssentialTab === g.id ? 'active' : ''}`}
                  onClick={() => setActiveEssentialTab(g.id)}
                >
                  <span className="tab-btn-icon">{getGuideIcon(g.icon)}</span>
                  <span className="tab-btn-label">{g.title}</span>
                </button>
              ))}
            </div>

            {/* Tab 1: Best Time to Visit */}
            {activeEssentialTab === 'best-time' && (
              <motion.div 
                className="detail-tab-content-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="panel-intro-row">
                  <div>
                    <h3 className="panel-title">Seasons in India</h3>
                    <p className="panel-desc">
                      Climate varies widely between the Himalayas, central plains, and coastal south.
                    </p>
                  </div>
                  <Link to="/destinations" className="btn-panel-action">
                    <span>Browse Destinations</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="seasons-cards-showcase">
                  {travelGuideData.seasonsAndClimate.map((season, idx) => (
                    <div key={idx} className="season-showcase-card">
                      <div className="season-card-header">
                        <span className="season-badge">{season.season.split('(')[0]}</span>
                        <span className="season-months-tag">({season.season.split('(')[1]}</span>
                      </div>
                      <span className="season-verdict">{season.verdict}</span>
                      <p className="season-text">{season.desc}</p>
                      <div className="season-regions-group">
                        <span className="reg-title">Recommended Regions:</span>
                        <div className="reg-pills-wrap">
                          {season.recommendedRegions.map((r, i) => (
                            <span key={i} className="reg-pill">{r}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interactive Season & Month-Wise Recommender */}
                <div id="seasonal-planner" className="seasonal-planner-block">
                  <div className="season-forecast-notice">
                    <Info size={16} />
                    <span>
                      <strong>Seasonal Planning Guidance:</strong> Recommendations below reflect typical regional climate patterns rather than live weather forecasts. Always verify current local forecasts and hill-highway advisories before traveling.
                    </span>
                  </div>

                  {/* Season Tabs (Winter / Summer / Monsoon) */}
                  <div className="seasonal-planner-subheader">
                    <h4>Explore by Season</h4>
                    <div className="season-filter-tabs" role="tablist" aria-label="Travel seasons">
                      {travelGuideData.seasonalGuides.map((sg) => (
                        <button
                          key={sg.id}
                          type="button"
                          role="tab"
                          aria-selected={selectedSeasonId === sg.id}
                          className={`season-filter-btn ${selectedSeasonId === sg.id ? 'active' : ''}`}
                          onClick={() => setSelectedSeasonId(sg.id)}
                        >
                          {getSeasonIcon(sg.id)}
                          <span>{sg.title}</span>
                          <small>{sg.months}</small>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="season-detail-panel">
                    <div className="season-detail-head">
                      <div>
                        <span className="season-detail-verdict">{activeSeasonGuide.verdict}</span>
                        <p className="season-detail-summary">{activeSeasonGuide.summary}</p>
                      </div>
                    </div>

                    <div className="season-detail-columns">
                      <div className="season-col-card">
                        <h5>Best States to Visit ({activeSeasonGuide.title})</h5>
                        <div className="season-states-links-grid">
                          {activeSeasonGuide.bestStates.map((st) => (
                            <Link
                              key={st.slug}
                              to={`/destinations/state/${st.slug}`}
                              className="season-state-link-card"
                            >
                              <div className="season-state-link-top">
                                <span>{st.name}</span>
                                <ArrowRight size={13} />
                              </div>
                              <small>{st.note}</small>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="season-col-card">
                        <h5>Suggested Seasonal Activities</h5>
                        <ul className="season-bullets-list">
                          {activeSeasonGuide.activities.map((act, idx) => (
                            <li key={idx}>
                              <CheckCircle2 size={15} className="season-bullet-icon check" />
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>

                        <h5 className="precautions-heading">Weather &amp; Travel Precautions</h5>
                        <ul className="season-bullets-list precautions">
                          {activeSeasonGuide.precautions.map((prec, idx) => (
                            <li key={idx}>
                              <AlertTriangle size={15} className="season-bullet-icon warn" />
                              <span>{prec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Month-by-Month Recommendations */}
                  <div className="month-planner-box">
                    <div className="month-planner-header">
                      <div>
                        <h4>Month-by-Month Destinations (Jan – Dec)</h4>
                        <p>Select a travel month to see comfortable states and climatic precautions.</p>
                      </div>
                    </div>

                    <div className="month-selector-strip" role="tablist" aria-label="Travel month">
                      {travelGuideData.monthlyRecommendations.map((m) => (
                        <button
                          key={m.short}
                          type="button"
                          role="tab"
                          aria-selected={selectedMonthShort === m.short}
                          className={`month-pill-btn ${selectedMonthShort === m.short ? 'active' : ''}`}
                          onClick={() => setSelectedMonthShort(m.short)}
                        >
                          {m.short}
                        </button>
                      ))}
                    </div>

                    <div className="month-detail-box">
                      <div className="month-detail-info">
                        <div className="month-detail-title-row">
                          <span className="month-name-heading">{activeMonthGuide.month}</span>
                          <span className={`month-season-chip ${activeMonthGuide.seasonId}`}>
                            {getSeasonIcon(activeMonthGuide.seasonId)}
                            {activeMonthGuide.seasonId.charAt(0).toUpperCase() + activeMonthGuide.seasonId.slice(1)}
                          </span>
                        </div>
                        <p className="month-climate-desc">{activeMonthGuide.climate}</p>
                        <div className="month-precaution-line">
                          <AlertTriangle size={15} />
                          <span><strong>Precaution:</strong> {activeMonthGuide.precautions}</span>
                        </div>
                      </div>

                      <div className="month-recommended-states">
                        <span className="month-states-label">Recommended States in {activeMonthGuide.month}</span>
                        <div className="month-state-pills">
                          {activeMonthGuide.recommendedStates.map((st) => (
                            <Link
                              key={st.slug}
                              to={`/destinations/state/${st.slug}`}
                              className="month-state-pill"
                            >
                              <MapPin size={13} />
                              <span>{st.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Getting Around India */}
            {activeEssentialTab === 'getting-around' && (
              <motion.div 
                className="detail-tab-content-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="panel-intro-row">
                  <div>
                    <h3 className="panel-title">Getting Around</h3>
                    <p className="panel-desc">
                      Rail, domestic flights, and road transport across India.
                    </p>
                  </div>
                  <Link to="/trip-planner" className="btn-panel-action">
                    <span>Open Trip Planner</span>
                    <Compass size={14} />
                  </Link>
                </div>

                <div className="transit-modes-grid">
                  {travelGuideData.transportation.map((trans, idx) => (
                    <div key={idx} className="transit-mode-card">
                      <div className="transit-mode-header">
                        <span className="transit-badge">{trans.badge}</span>
                        <h4 className="transit-mode-title">{trans.mode}</h4>
                      </div>
                      <p className="transit-mode-desc">{trans.desc}</p>
                      <div className="transit-tip-bubble">
                        <strong className="tip-label">Insider Tip:</strong>
                        <span>{trans.tip}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Travel Essentials */}
            {activeEssentialTab === 'travel-essentials' && (
              <motion.div 
                className="detail-tab-content-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="panel-intro-row">
                  <div>
                    <h3 className="panel-title font-serif">Entry Formalities, Currency & Connectivity</h3>
                    <p className="panel-desc">
                      Official visa guidelines, modern digital UPI payments, and high-speed mobile connectivity for hassle-free travel.
                    </p>
                  </div>
                  <a 
                    href="https://indianvisaonline.gov.in" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-panel-action"
                  >
                    <span>Official e-Visa Portal</span>
                    <ExternalLink size={14} />
                  </a>
                </div>

                <div className="essentials-cards-grid">
                  <div className="essential-info-block">
                    <h4 className="block-h">Official e-Visa Guidelines</h4>
                    <ul className="visa-checklist-list">
                      {travelGuideData.visaInformation.points.map((pt, i) => (
                        <li key={i}>
                          <CheckCircle2 size={16} className="pt-icon" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="essential-info-block">
                    <h4 className="block-h">Digital Payments (UPI One World)</h4>
                    <p className="block-p">
                      Foreign tourists can now experience India's famous QR-code digital payment system. Download verified prepaid UPI One World wallets at major international airports to pay seamlessly across local shops, cafes, and taxis without carrying bulky cash.
                    </p>
                    <div className="connectivity-tip-box">
                      <strong>Airport 5G SIM Cards:</strong>
                      <span>Airtel and Jio customer service kiosks at terminal arrivals issue pre-activated high-speed prepaid SIMs with presentation of passport and visa.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 4: Safety & Travel Tips */}
            {activeEssentialTab === 'safety-tips' && (
              <motion.div 
                className="detail-tab-content-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="panel-intro-row">
                  <div>
                    <h3 className="panel-title font-serif">Official Safety Helplines & Health Precautions</h3>
                    <p className="panel-desc">
                      24-hour multi-lingual tourist assistance, nationwide unified emergency response, and safe travel practices.
                    </p>
                  </div>
                  <a href="tel:1363" className="btn-panel-action helpline-highlight">
                    <Phone size={14} />
                    <span>Call 1363 Tourist Helpline</span>
                  </a>
                </div>

                <div className="helpline-cards-grid">
                  {travelGuideData.emergencyHelplines.map((item, idx) => (
                    <div key={idx} className="helpline-callout-card">
                      <div className="helpline-num-circle">
                        <span>{item.number}</span>
                      </div>
                      <div className="helpline-details">
                        <h4 className="helpline-name">{item.service}</h4>
                        <p className="helpline-subtext">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: TRAVEL TIPS & INSPIRATION (4 EDITORIAL CARDS)
          ========================================================================= */}
      <section id="travel-tips" className="guide-editorial-section">
        <div className="container">
          <div className="guide-section-header text-center">
            <span className="guide-eyebrow-tag">Advice</span>
            <h2 className="guide-section-title">
              Practical Travel Tips
            </h2>
            <p className="guide-section-desc">
              Short guides on pacing, budgeting, packing, and local etiquette.
            </p>
          </div>

          <div className="editorial-cards-grid">
            {travelGuideData.travelTipsAndInspiration.map((tip, idx) => (
              <motion.article
                key={tip.id}
                className="editorial-tip-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                onClick={() => setActiveModalTip(tip)}
              >
                {/* Card Image Banner */}
                <div className="editorial-media-wrap">
                  <img src={tip.image} alt={tip.title} className="editorial-img" />
                  <div className="editorial-media-scrim" />
                  <span className="editorial-category-badge">{tip.eyebrow}</span>
                  <span className="editorial-readtime-badge">
                    <Clock size={12} />
                    <span>{tip.readTime}</span>
                  </span>
                </div>

                {/* Card Body */}
                <div className="editorial-card-body">
                  <h3 className="editorial-card-title">{tip.title}</h3>
                  <p className="editorial-card-summary">{tip.summary}</p>

                  {/* Bullet points takeaway */}
                  <div className="editorial-key-points">
                    {tip.keyPoints.slice(0, 3).map((pt, i) => (
                      <div key={i} className="key-point-row">
                        <Check size={14} className="point-check-icon" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Read Guide CTA */}
                  <div className="editorial-read-cta">
                    <span className="cta-label">Read Full Guide</span>
                    <ArrowRight size={15} className="cta-arrow" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: EXPLORE BY TRAVEL STYLE (6 HORIZONTAL CARDS)
          ========================================================================= */}
      <section id="travel-styles" className="guide-styles-section">
        <div className="container">
          <div className="guide-section-header text-center">
            <span className="guide-eyebrow-tag">Styles</span>
            <h2 className="guide-section-title">
              Browse by Travel Style
            </h2>
            <p className="guide-section-desc">
              Route ideas for solo trips, family travel, adventure, and weekend breaks.
            </p>
          </div>

          <div className="travel-styles-grid">
            {travelGuideData.travelStyles.map((style, idx) => (
              <motion.div
                key={style.id}
                className="style-horizon-card"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className="style-img-wrap">
                  <img src={style.image} alt={style.title} className="style-img" />
                  <div className="style-gradient-overlay" />
                  
                  {/* Floating Badges */}
                  <div className="style-top-tags">
                    <span className="style-duration-tag">
                      <Clock size={11} />
                      <span>{style.duration}</span>
                    </span>
                  </div>

                  <div className="style-bottom-caption">
                    <span className="style-loc-row">
                      <MapPin size={13} className="pin-icon" />
                      <span>{style.location}</span>
                    </span>
                    <h3 className="style-title">{style.title}</h3>
                    <p className="style-sub">{style.subtitle}</p>
                  </div>
                </div>

                <div className="style-card-body">
                  <span className="style-feature-tag">{style.tag}</span>
                  <p className="style-desc">{style.description}</p>
                  
                  <Link 
                    to={`/trip-planner?interest=${encodeURIComponent(style.title)}`}
                    className="btn-style-plan"
                  >
                    <span>Plan {style.title}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: INTERACTIVE TRAVEL CHECKLIST
          ========================================================================= */}
      <section id="interactive-checklist" className="guide-checklist-section">
        <div className="container">
          <div className="checklist-card-frame">
            <div className="checklist-grid-layout">
              {/* Left Column: Title & Progress Bar */}
              <div className="checklist-info-col">
                <span className="checklist-eyebrow">Checklist</span>
                <h2 className="checklist-heading">
                  Pre-Trip Checklist
                </h2>
                <p className="checklist-subtext">
                  Track these five preparation steps before you depart.
                </p>

                {/* Progress Indicator Card */}
                <div className="checklist-progress-card">
                  <div className="progress-header-row">
                    <span className="progress-label">Readiness Status</span>
                    <strong className="progress-value">
                      {completedChecklistCount} of {totalChecklistItems} Completed
                    </strong>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="progress-track">
                    <motion.div 
                      className="progress-fill-bar"
                      initial={{ width: 0 }}
                      animate={{ width: `${checklistProgressPercent}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>

                  {/* Dynamic Motivational Feedback */}
                  <div className="progress-motivate-msg">
                    {completedChecklistCount === 0 && (
                      <span>Check items off as you prepare.</span>
                    )}
                    {completedChecklistCount > 0 && completedChecklistCount < 3 && (
                      <span>Good start. Keep checking off your preparation steps.</span>
                    )}
                    {completedChecklistCount >= 3 && completedChecklistCount < 5 && (
                      <span>Almost ready — a few items left.</span>
                    )}
                    {completedChecklistCount === 5 && (
                      <span className="msg-complete">
                        All 5 items completed. You are ready to travel.
                      </span>
                    )}
                  </div>

                  {/* Actions Row */}
                  <div className="checklist-quick-actions">
                    <button 
                      type="button" 
                      onClick={handleResetChecklist}
                      className="btn-checklist-subtle"
                    >
                      <RotateCcw size={14} />
                      <span>Reset</span>
                    </button>

                    <button 
                      type="button" 
                      onClick={handleMarkAllChecklist}
                      className="btn-checklist-subtle highlight"
                    >
                      <CheckCircle2 size={14} />
                      <span>Check All</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: 5 Interactive Checklist Items */}
              <div className="checklist-items-col">
                <div className="checklist-items-stack">
                  {travelGuideData.defaultChecklistItems.map((item, idx) => {
                    const isChecked = Boolean(checkedItems[item.id]);
                    return (
                      <div 
                        key={item.id} 
                        className={`checklist-item-row ${isChecked ? 'checked' : ''}`}
                        onClick={() => toggleChecklistItem(item.id)}
                      >
                        {/* Interactive Checkbox */}
                        <div className={`custom-checkbox ${isChecked ? 'checked' : ''}`}>
                          {isChecked && <Check size={16} strokeWidth={3} className="check-mark" />}
                        </div>

                        {/* Label & Hint */}
                        <div className="checklist-text-wrap">
                          <span className={`item-main-label ${isChecked ? 'line-through-soft' : ''}`}>
                            {item.label}
                          </span>
                          <span className="item-hint-text">{item.hint}</span>
                        </div>

                        {/* Direct Context Link */}
                        <div className="checklist-context-action" onClick={(e) => e.stopPropagation()}>
                          {item.id === 'weather' && (
                            <button 
                              type="button" 
                              onClick={() => handleSelectEssentialGuide('best-time')}
                              className="btn-context-link"
                            >
                              Check Seasons
                            </button>
                          )}
                          {item.id === 'documents' && (
                            <a 
                              href="https://indianvisaonline.gov.in" 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="btn-context-link"
                            >
                              e-Visa Portal
                            </a>
                          )}
                          {item.id === 'transport' && (
                            <button 
                              type="button" 
                              onClick={() => handleSelectEssentialGuide('getting-around')}
                              className="btn-context-link"
                            >
                              Rail & Flight Tips
                            </button>
                          )}
                          {item.id === 'destinations' && (
                            <Link to="/destinations" className="btn-context-link">
                              Browse Wishlist
                            </Link>
                          )}
                          {item.id === 'essentials' && (
                            <button 
                              type="button" 
                              onClick={() => {
                                const tip = travelGuideData.travelTipsAndInspiration.find(t => t.id === 'packing-checklist');
                                if (tip) setActiveModalTip(tip);
                              }}
                              className="btn-context-link"
                            >
                              Packing List
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FREQUENTLY ASKED QUESTIONS (FAQ) & RESPONSIBLE PLEDGE
          ========================================================================= */}
      <section id="faqs-section" className="guide-faqs-section">
        <div className="container">
          <div className="guide-section-header text-center">
            <span className="guide-eyebrow-tag">FAQs</span>
            <h2 className="guide-section-title">
              Frequently Asked Questions
            </h2>
            <p className="guide-section-desc">
              Answers on payments, SIM cards, temple dress codes, water, and permits.
            </p>
          </div>

          <div className="faqs-accordion-container">
            {travelGuideData.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className={`faq-accordion-card ${isOpen ? 'open' : ''}`}>
                  <button 
                    type="button"
                    className="faq-question-button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-q-text">{faq.q}</span>
                    <div className={`faq-icon-bubble ${isOpen ? 'rotated' : ''}`}>
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        className="faq-answer-container"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="faq-answer-text">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Responsible Tourism Pledge Banner */}
          <div className="responsible-pledge-banner">
            <div className="pledge-banner-header">
              <div className="pledge-icon-wrap">
                <HeartHandshake size={28} className="pledge-handshake-icon" />
              </div>
              <div>
                <span className="pledge-eyebrow">Responsible Travel</span>
                <h3 className="pledge-heading">Travel Responsibly</h3>
                <p className="pledge-intro">
                  Practical guidelines for respecting local sites, communities, and natural areas.
                </p>
              </div>
            </div>

            <div className="pledge-principles-grid">
              {travelGuideData.responsibleTourismPledge.map((rule, idx) => (
                <div key={idx} className="pledge-principle-card">
                  <Leaf size={18} className="pledge-leaf-icon" />
                  <p>{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INTERACTIVE EDITORIAL TIP DETAIL MODAL
          ========================================================================= */}
      <AnimatePresence>
        {activeModalTip && (
          <motion.div 
            className="guide-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalTip(null)}
          >
            <motion.div 
              className="guide-modal-card"
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                className="guide-modal-close-btn"
                onClick={() => setActiveModalTip(null)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>

              {/* Modal Hero Banner */}
              <div className="modal-hero-cover">
                <img src={activeModalTip.image} alt={activeModalTip.title} className="modal-hero-img" />
                <div className="modal-hero-scrim" />
                <div className="modal-hero-text">
                  <span className="modal-eyebrow-pill">{activeModalTip.eyebrow} • {activeModalTip.readTime}</span>
                  <h2 className="modal-hero-title font-serif">{activeModalTip.title}</h2>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="modal-body-content">
                <blockquote className="modal-lead-quote">
                  "{activeModalTip.fullContent.lead}"
                </blockquote>

                <div className="modal-sections-stack">
                  {activeModalTip.fullContent.sections.map((sec, i) => (
                    <div key={i} className="modal-content-section">
                      <h4 className="modal-section-h">{sec.heading}</h4>
                      <p className="modal-section-p">{sec.body}</p>
                    </div>
                  ))}
                </div>

                {/* Key Takeaways Box */}
                <div className="modal-takeaways-box">
                  <h5 className="takeaways-h">Key Takeaways for Your Trip:</h5>
                  <div className="takeaways-grid">
                    {activeModalTip.keyPoints.map((pt, i) => (
                      <div key={i} className="takeaway-row">
                        <CheckCircle2 size={16} className="takeaway-check" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Action Footer */}
                <div className="modal-footer-row">
                  <button 
                    type="button" 
                    onClick={() => setActiveModalTip(null)}
                    className="btn-modal-back"
                  >
                    Done Reading
                  </button>

                  <Link 
                    to={`/trip-planner?topic=${encodeURIComponent(activeModalTip.title)}`}
                    className="btn-modal-planner"
                    onClick={() => setActiveModalTip(null)}
                  >
                    <span>Add to Trip Planner</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default TravelGuide;
