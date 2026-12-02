import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  X,
  Grid,
  Compass,
  RotateCcw,
  Scale,
  Clock,
  Sparkles,
  MapPin,
  ArrowRight,
  Trash2
} from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import StateCard from '../components/StateCard';
import { destinationsData } from '../data/destinationsData';
import { statesData } from '../data/statesData';
import { useCompare } from '../context/CompareContext';
import { useCinematicTransition } from '../context/CinematicTransitionContext';
import {
  getRecentlyViewed,
  clearRecentlyViewed,
  getSearchHistory,
  recordSearchTerm,
  removeSearchTerm,
  clearSearchHistory
} from '../utils/discoveryStorage';
import './Destinations.css';

const CATEGORY_OPTIONS = ['All', 'Heritage', 'Spiritual', 'Nature', 'Adventure', 'Beach'];
const REGION_OPTIONS = [
  'All',
  'North India',
  'South India',
  'East India',
  'West India',
  'Central India',
  'North East India'
];

const Destinations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { compareItems, setIsCompareOpen } = useCompare();
  const { startTransition } = useCinematicTransition();

  // Active view tab: 'destinations' or 'states'
  const initialTab = searchParams.get('tab') === 'states' ? 'states' : 'destinations';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Filters state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || 'All');
  const [selectedState, setSelectedState] = useState(searchParams.get('state') || 'All');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [sortBy, setSortBy] = useState('popular');

  // Smart Discovery & UI state
  const [recentDestinations, setRecentDestinations] = useState(() => getRecentlyViewed(4));
  const [searchHistory, setSearchHistory] = useState(() => getSearchHistory(6));
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const searchBoxRef = useRef(null);

  useEffect(() => {
    document.title = 'Explore Destinations in India | TravelBharat';
    setRecentDestinations(getRecentlyViewed(4));
    setSearchHistory(getSearchHistory(6));
  }, []);

  // Sync from URL params if updated externally (e.g. navbar / search modal / home links)
  useEffect(() => {
    const s = searchParams.get('search');
    const r = searchParams.get('region');
    const st = searchParams.get('state');
    const c = searchParams.get('category');
    const t = searchParams.get('tab');

    if (s !== null) setSearchQuery(s);
    if (r !== null) setSelectedRegion(r);
    if (st !== null) setSelectedState(st);
    if (c !== null) setSelectedCategory(c);
    if (t === 'states') setActiveTab('states');
    if (t === 'destinations') setActiveTab('destinations');
  }, [searchParams]);

  // Close search history popover on outside click & handle Escape for drawer/popover
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchFocused(false);
        setIsMobileFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock body scroll when mobile filter drawer is open
  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [isMobileFilterOpen]);

  const commitSearchToHistory = (term) => {
    const trimmed = (term || '').trim();
    if (trimmed.length >= 2) {
      setSearchHistory(recordSearchTerm(trimmed, 6));
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    commitSearchToHistory(searchQuery);
    setIsSearchFocused(false);
  };

  const handleApplyHistoryTerm = (term) => {
    setSearchQuery(term);
    setSearchHistory(recordSearchTerm(term, 6));
    setIsSearchFocused(false);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedRegion('All');
    setSelectedState('All');
    setSelectedCategory('All');
    setSortBy('popular');
    setSearchParams(activeTab === 'states' ? { tab: 'states' } : {});
  };

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    setSearchParams(newTab === 'states' ? { tab: 'states' } : {});
  };

  const handleSpotlightClick = (dest, e) => {
    e.preventDefault();
    startTransition(
      {
        slug: dest.slug,
        destinationName: dest.name,
        name: dest.name,
        stateName: dest.state,
        state: dest.state,
        stateSlug: dest.stateSlug,
        image: dest.heroImage,
        heroImage: dest.heroImage,
        category: dest.category,
        city: dest.city,
        tagline: dest.tagline,
        overview: dest.overview || dest.shortDesc
      },
      e.currentTarget
    );
  };

  // Filtered Destinations
  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return destinationsData
      .filter((d) => {
        const matchesSearch =
          !query ||
          d.name.toLowerCase().includes(query) ||
          (d.city && d.city.toLowerCase().includes(query)) ||
          d.state.toLowerCase().includes(query) ||
          d.region.toLowerCase().includes(query) ||
          d.category.toLowerCase().includes(query) ||
          (d.tagline && d.tagline.toLowerCase().includes(query)) ||
          d.overview.toLowerCase().includes(query);

        const matchesRegion =
          selectedRegion === 'All' ||
          d.region.toLowerCase().includes(selectedRegion.toLowerCase());

        const matchesState =
          selectedState === 'All' ||
          d.state.toLowerCase() === selectedState.toLowerCase();

        // Use includes so "Nature" cleanly matches "Nature & Landscapes" as well
        const matchesCategory =
          selectedCategory === 'All' ||
          d.category.toLowerCase().includes(selectedCategory.toLowerCase());

        return matchesSearch && matchesRegion && matchesState && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        return (b.reviewsCount || 0) - (a.reviewsCount || 0);
      });
  }, [searchQuery, selectedRegion, selectedState, selectedCategory, sortBy]);

  // Filtered States & UTs
  const filteredStates = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return statesData
      .filter((s) => {
        const matchesSearch =
          !query ||
          s.name.toLowerCase().includes(query) ||
          s.capital.toLowerCase().includes(query) ||
          s.region.toLowerCase().includes(query) ||
          s.tagline.toLowerCase().includes(query);

        const matchesRegion =
          selectedRegion === 'All' ||
          s.region.toLowerCase().includes(selectedRegion.toLowerCase());

        return matchesSearch && matchesRegion;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [searchQuery, selectedRegion]);

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (selectedRegion !== 'All' ? 1 : 0) +
    (activeTab === 'destinations' && selectedState !== 'All' ? 1 : 0) +
    (activeTab === 'destinations' && selectedCategory !== 'All' ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  // Pick 3 signature destinations for the editorial spotlight strip in header
  const introSpotlights = useMemo(
    () => [destinationsData[0], destinationsData[1], destinationsData[2]].filter(Boolean),
    []
  );

  return (
    <div className="destinations-page">
      {/* A. COMPACT EDITORIAL PAGE INTRODUCTION */}
      <header className="dest-intro-banner">
        <div className="container dest-intro-grid">
          <div className="dest-intro-copy">
            <span className="dest-intro-eyebrow">EXPLORE INDIA</span>
            <h1 className="dest-intro-title">Find Places That Tell a Story</h1>
            <p className="dest-intro-subtitle">
              Discover extraordinary destinations, hidden gems and unforgettable experiences across India.
            </p>

            <div className="dest-intro-metrics" aria-label="Collection summary">
              <div className="dest-metric-pill">
                <span className="dest-metric-val">{destinationsData.length}</span>
                <span className="dest-metric-label">Curated Destinations</span>
              </div>
              <span className="dest-metric-dot" aria-hidden="true">•</span>
              <div className="dest-metric-pill">
                <span className="dest-metric-val">{statesData.length}</span>
                <span className="dest-metric-label">States &amp; Union Territories</span>
              </div>
              <span className="dest-metric-dot" aria-hidden="true">•</span>
              <div className="dest-metric-pill">
                <span className="dest-metric-val">6</span>
                <span className="dest-metric-label">Distinct Regions</span>
              </div>
            </div>
          </div>

          <div className="dest-intro-spotlight-strip" aria-label="Featured Indian destinations">
            {introSpotlights.map((spot) => (
              <a
                key={spot.slug}
                href={`/destination/${spot.slug}`}
                onClick={(e) => handleSpotlightClick(spot, e)}
                className="intro-spot-card"
              >
                <img src={spot.heroImage} alt={spot.name} loading="eager" />
                <div className="intro-spot-overlay" />
                <div className="intro-spot-meta">
                  <span className="intro-spot-cat">{spot.category}</span>
                  <strong>{spot.name}</strong>
                  <span>
                    <MapPin size={11} aria-hidden="true" /> {spot.state}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* B. MAIN FILTER, SMART DISCOVERY & LISTING SECTION */}
      <section id="destinations-explorer" className="dest-discovery-section">
        <div className="container dest-content-container">
          {/* Mode Tabs + Mobile Filter Trigger */}
          <div className="dest-mode-tabs-bar">
            <div className="dest-tab-switch-wrap" role="tablist" aria-label="Explore view mode">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'destinations'}
                className={`dest-tab-btn ${activeTab === 'destinations' ? 'active' : ''}`}
                onClick={() => handleTabChange('destinations')}
              >
                <Grid size={15} aria-hidden="true" />
                <span>Destinations ({destinationsData.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'states'}
                className={`dest-tab-btn ${activeTab === 'states' ? 'active' : ''}`}
                onClick={() => handleTabChange('states')}
              >
                <Compass size={15} aria-hidden="true" />
                <span>States &amp; UTs ({statesData.length})</span>
              </button>
            </div>

            <div className="dest-mode-right">
              <span className="dest-mode-caption">
                {activeTab === 'destinations'
                  ? 'Iconic heritage wonders, spiritual sanctuaries, beaches & mountain retreats.'
                  : 'Browse cultural guides, itineraries & packages across all 28 states & 8 UTs.'}
              </span>
              <button
                type="button"
                className="dest-compare-top-btn"
                onClick={() => setIsCompareOpen(true)}
              >
                <Scale size={15} aria-hidden="true" />
                <span>Compare ({compareItems.length}/3)</span>
              </button>
            </div>
          </div>

          {/* STICKY DESKTOP + MOBILE SEARCH & FILTER SYSTEM */}
          <div className="filters-sticky-wrapper">
            <div className="filters-toolbar-box">
              <form className="filter-row-primary" onSubmit={handleSearchSubmit}>
                {/* Search Input with History Popover */}
                <div className="filter-search-wrap" ref={searchBoxRef}>
                  <Search size={18} className="filter-search-icon" aria-hidden="true" />
                  <input
                    type="text"
                    className="filter-search-input"
                    placeholder={
                      activeTab === 'destinations'
                        ? 'Search destinations, cities, states or themes...'
                        : 'Search states, union territories or capitals...'
                    }
                    value={searchQuery}
                    onFocus={() => setIsSearchFocused(true)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => commitSearchToHistory(searchQuery)}
                    aria-label="Search destinations"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="filter-clear-input"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search text"
                    >
                      <X size={15} />
                    </button>
                  )}

                  {/* Search History Popover */}
                  {isSearchFocused && searchHistory.length > 0 && (
                    <div className="search-history-popover" role="region" aria-label="Recent searches">
                      <div className="search-history-head">
                        <span>
                          <Clock size={12} aria-hidden="true" /> Recent searches
                        </span>
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => setSearchHistory(clearSearchHistory())}
                        >
                          Clear all
                        </button>
                      </div>
                      <div className="search-history-list">
                        {searchHistory.map((term) => (
                          <div key={term} className="search-history-item">
                            <button
                              type="button"
                              className="search-history-term"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => handleApplyHistoryTerm(term)}
                            >
                              <Search size={12} aria-hidden="true" />
                              <span>{term}</span>
                            </button>
                            <button
                              type="button"
                              className="search-history-del"
                              aria-label={`Remove ${term} from search history`}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => setSearchHistory(removeSearchTerm(term))}
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Desktop Filter Selects */}
                <div className="desktop-filter-controls">
                  <div className="filter-select-wrap">
                    <label htmlFor="dest-region-select" className="filter-select-label">Region:</label>
                    <select
                      id="dest-region-select"
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="filter-select"
                    >
                      {REGION_OPTIONS.map((reg) => (
                        <option key={reg} value={reg}>
                          {reg === 'All' ? 'All Regions' : reg}
                        </option>
                      ))}
                    </select>
                  </div>

                  {activeTab === 'destinations' && (
                    <div className="filter-select-wrap">
                      <label htmlFor="dest-state-select" className="filter-select-label">State:</label>
                      <select
                        id="dest-state-select"
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                        className="filter-select"
                      >
                        <option value="All">All States &amp; UTs</option>
                        {statesData.map((st) => (
                          <option key={st.slug} value={st.name}>
                            {st.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {activeTab === 'destinations' && (
                    <div className="filter-select-wrap">
                      <label htmlFor="dest-sort-select" className="filter-select-label">Sort:</label>
                      <select
                        id="dest-sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="filter-select"
                      >
                        <option value="popular">Most Popular</option>
                        <option value="rating">Highest Rated</option>
                        <option value="name">Name (A-Z)</option>
                      </select>
                    </div>
                  )}

                  {hasActiveFilters && (
                    <button
                      type="button"
                      className="clear-filters-btn"
                      onClick={handleClearFilters}
                      title="Clear all filters"
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>Clear all</span>
                    </button>
                  )}
                </div>

                {/* Mobile Filter Drawer Trigger */}
                <div className="mobile-filter-trigger-row">
                  <button
                    type="button"
                    className={`mobile-filter-drawer-btn ${hasActiveFilters ? 'has-filters' : ''}`}
                    onClick={() => setIsMobileFilterOpen(true)}
                  >
                    <SlidersHorizontal size={16} aria-hidden="true" />
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                      <span className="mobile-filter-badge">{activeFilterCount}</span>
                    )}
                  </button>

                  {activeTab === 'destinations' && (
                    <select
                      aria-label="Sort destinations"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="mobile-sort-select"
                    >
                      <option value="popular">Popular</option>
                      <option value="rating">Top Rated</option>
                      <option value="name">A–Z</option>
                    </select>
                  )}
                </div>
              </form>

              {/* Quick Category Pills Bar (Destinations Mode) */}
              {activeTab === 'destinations' && (
                <div className="quick-category-pills">
                  <span className="pills-label">Experience:</span>
                  <div className="pills-list" role="group" aria-label="Filter by category">
                    {CATEGORY_OPTIONS.map((cat) => (
                      <button
                        type="button"
                        key={cat}
                        className={`cat-pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Recent Searches strip when idle & history exists */}
              {searchHistory.length > 0 && !searchQuery && (
                <div className="quick-history-strip">
                  <span className="pills-label">
                    <Clock size={12} aria-hidden="true" /> Recent:
                  </span>
                  <div className="pills-list">
                    {searchHistory.slice(0, 4).map((term) => (
                      <button
                        type="button"
                        key={term}
                        className="history-chip-btn"
                        onClick={() => handleApplyHistoryTerm(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Counter & Selected Filter Indicators */}
          <div className="results-counter-bar">
            <div className="results-summary-left">
              <div className="counter-text">
                Showing{' '}
                <strong>
                  {activeTab === 'destinations' ? filteredDestinations.length : filteredStates.length}
                </strong>{' '}
                {activeTab === 'destinations'
                  ? `of ${destinationsData.length} Destinations`
                  : `of ${statesData.length} States & Union Territories`}
              </div>

              {hasActiveFilters && (
                <div className="active-filter-badges" aria-label="Selected filters">
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      className="active-badge"
                      onClick={() => setSearchQuery('')}
                      aria-label={`Remove search filter ${searchQuery}`}
                    >
                      <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>
                      <X size={12} aria-hidden="true" />
                    </button>
                  )}
                  {selectedRegion !== 'All' && (
                    <button
                      type="button"
                      className="active-badge"
                      onClick={() => setSelectedRegion('All')}
                      aria-label={`Remove region filter ${selectedRegion}`}
                    >
                      <span>Region: {selectedRegion}</span>
                      <X size={12} aria-hidden="true" />
                    </button>
                  )}
                  {activeTab === 'destinations' && selectedState !== 'All' && (
                    <button
                      type="button"
                      className="active-badge"
                      onClick={() => setSelectedState('All')}
                      aria-label={`Remove state filter ${selectedState}`}
                    >
                      <span>State: {selectedState}</span>
                      <X size={12} aria-hidden="true" />
                    </button>
                  )}
                  {activeTab === 'destinations' && selectedCategory !== 'All' && (
                    <button
                      type="button"
                      className="active-badge"
                      onClick={() => setSelectedCategory('All')}
                      aria-label={`Remove category filter ${selectedCategory}`}
                    >
                      <span>Category: {selectedCategory}</span>
                      <X size={12} aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    className="active-clear-inline"
                    onClick={handleClearFilters}
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* SMART DISCOVERY: RECENTLY VIEWED DESTINATIONS */}
          {activeTab === 'destinations' && recentDestinations.length > 0 && !hasActiveFilters && (
            <section className="recent-discovery-shelf" aria-label="Recently viewed destinations">
              <div className="recent-shelf-head">
                <div className="recent-shelf-title-wrap">
                  <Sparkles size={16} aria-hidden="true" />
                  <h2>Recently Viewed</h2>
                  <span className="recent-shelf-note">Pick up where you left off</span>
                </div>
                <button
                  type="button"
                  className="recent-clear-btn"
                  onClick={() => setRecentDestinations(clearRecentlyViewed())}
                >
                  <Trash2 size={13} aria-hidden="true" />
                  <span>Clear history</span>
                </button>
              </div>
              <div className="recent-shelf-grid">
                {recentDestinations.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/destination/${item.slug}`}
                    className="recent-mini-card"
                  >
                    <img src={item.heroImage} alt={item.name} loading="lazy" />
                    <div className="recent-mini-body">
                      <span className="recent-mini-state">{item.state}</span>
                      <strong>{item.name}</strong>
                      {item.bestTimeToVisit && (
                        <span className="recent-mini-time">{item.bestTimeToVisit}</span>
                      )}
                    </div>
                    <ArrowRight size={15} className="recent-mini-arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* DESTINATIONS GRID VIEW */}
          {activeTab === 'destinations' && (
            <>
              {filteredDestinations.length === 0 ? (
                <div className="no-destinations-found">
                  <h3>No destinations matched your filters</h3>
                  <p>Try clearing a filter, searching another city or state, or resetting all filters.</p>
                  <button type="button" className="btn-primary" onClick={handleClearFilters}>
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="destinations-grid-3">
                  {filteredDestinations.map((dest) => (
                    <DestinationCard key={dest.id} destination={dest} />
                  ))}
                </div>
              )}
            </>
          )}

          {/* ALL 36 STATES & UTs GRID VIEW */}
          {activeTab === 'states' && (
            <>
              {filteredStates.length === 0 ? (
                <div className="no-destinations-found">
                  <h3>No States or Union Territories matched your search</h3>
                  <p>Clear your search query or choose All Regions to see every destination guide.</p>
                  <button type="button" className="btn-primary" onClick={handleClearFilters}>
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="states-grid-3">
                  {filteredStates.map((st) => (
                    <StateCard key={st.id} state={st} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* MOBILE FILTER DRAWER */}
      {isMobileFilterOpen && (
        <div
          className="mobile-filter-backdrop"
          onClick={() => setIsMobileFilterOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Destination Filters"
        >
          <div className="mobile-filter-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-head">
              <div>
                <h3>Filter {activeTab === 'destinations' ? 'Destinations' : 'States & UTs'}</h3>
                <p>Refine by region, state or travel style</p>
              </div>
              <button
                type="button"
                className="mobile-drawer-close"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close filters drawer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-drawer-body">
              <div className="drawer-field-group">
                <label htmlFor="mob-region-select">Region</label>
                <select
                  id="mob-region-select"
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                >
                  {REGION_OPTIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg === 'All' ? 'All Regions' : reg}
                    </option>
                  ))}
                </select>
              </div>

              {activeTab === 'destinations' && (
                <>
                  <div className="drawer-field-group">
                    <label htmlFor="mob-state-select">State &amp; Union Territory</label>
                    <select
                      id="mob-state-select"
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                    >
                      <option value="All">All States &amp; UTs</option>
                      {statesData.map((st) => (
                        <option key={st.slug} value={st.name}>
                          {st.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="drawer-field-group">
                    <label>Experience Category</label>
                    <div className="drawer-cat-grid">
                      {CATEGORY_OPTIONS.map((cat) => (
                        <button
                          type="button"
                          key={cat}
                          className={`cat-pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                          onClick={() => setSelectedCategory(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="mobile-drawer-footer">
              <button
                type="button"
                className="btn-outline"
                onClick={handleClearFilters}
              >
                Clear All
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setIsMobileFilterOpen(false)}
              >
                Show {activeTab === 'destinations' ? filteredDestinations.length : filteredStates.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Destinations;
