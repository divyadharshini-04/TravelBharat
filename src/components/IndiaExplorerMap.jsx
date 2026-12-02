import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, X, MapPin, Calendar, Heart, ArrowRight, Compass } from 'lucide-react';
import { INDIA_MAP_VIEWBOX, indiaMapRegions } from '../data/indiaMapPaths';
import { statesData } from '../data/statesData';
import { useSaved } from '../context/SavedContext';
import './IndiaExplorerMap.css';

const SMALL_UT_SLUGS = new Set([
  'chandigarh',
  'delhi',
  'goa',
  'puducherry',
  'lakshadweep',
  'dadra-and-nagar-haveli-and-daman-and-diu',
  'andaman-and-nicobar-islands'
]);

const REGION_FILTERS = [
  'All',
  'North India',
  'South India',
  'East India',
  'West India',
  'Central India',
  'North East India'
];

const IndiaExplorerMap = ({ compactTitle = false }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [activeSlug, setActiveSlug] = useState('rajasthan');
  const navigate = useNavigate();
  const { toggleSave, isSaved } = useSaved();

  const stateBySlug = useMemo(() => {
    const map = {};
    for (const s of statesData) {
      map[s.slug] = s;
    }
    return map;
  }, []);

  const matchingSlugs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const set = new Set();
    for (const st of statesData) {
      const regionMatch =
        selectedRegion === 'All' ||
        (st.region || '').toLowerCase().includes(selectedRegion.toLowerCase());
      const queryMatch =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.capital.toLowerCase().includes(q) ||
        (st.region || '').toLowerCase().includes(q) ||
        (st.tagline || '').toLowerCase().includes(q);
      if (regionMatch && queryMatch) {
        set.add(st.slug);
      }
    }
    return set;
  }, [searchQuery, selectedRegion]);

  const matchingList = useMemo(
    () => statesData.filter((s) => matchingSlugs.has(s.slug)),
    [matchingSlugs]
  );

  const effectiveSlug = matchingSlugs.has(activeSlug)
    ? activeSlug
    : matchingList[0]?.slug || 'rajasthan';

  const activeState = stateBySlug[effectiveSlug] || statesData[0];
  const saved = activeState ? isSaved(activeState.slug) : false;

  const unionTerritories = useMemo(
    () => statesData.filter((s) => s.type === 'Union Territory'),
    []
  );

  const handleOpenState = (slug) => {
    navigate(`/destinations/state/${slug}`);
  };

  const handleToggleWishlist = () => {
    if (!activeState) return;
    toggleSave({
      id: activeState.slug,
      slug: activeState.slug,
      stateSlug: activeState.slug,
      itemType: 'state',
      name: activeState.name,
      state: activeState.name,
      city: activeState.capital,
      region: activeState.region,
      heroImage: activeState.heroImage,
      category: activeState.type,
      tagline: activeState.tagline
    });
  };

  return (
    <section className="india-explorer-section" id="india-explorer" aria-labelledby="india-explorer-heading">
      <div className="container">
        <div className="explorer-header-row">
          <div>
            <span className="section-eyebrow">Interactive India Map</span>
            <h2 id="india-explorer-heading" className="section-title">
              {compactTitle ? 'Explore 28 States & 8 Union Territories' : 'Explore India, State by State'}
            </h2>
            <p className="explorer-subtitle">
              Hover over or select any state or union territory on the map to preview highlights, best season, and open its complete guide.
            </p>
          </div>

          <div className="explorer-search-box">
            <Search size={17} className="explorer-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search state, UT, or capital..."
              aria-label="Search Indian state or Union Territory"
              className="explorer-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="explorer-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="explorer-region-pills" role="tablist" aria-label="Filter states by region">
          {REGION_FILTERS.map((reg) => (
            <button
              key={reg}
              type="button"
              role="tab"
              aria-selected={selectedRegion === reg}
              className={`explorer-pill-btn ${selectedRegion === reg ? 'active' : ''}`}
              onClick={() => setSelectedRegion(reg)}
            >
              {reg}
            </button>
          ))}
          <span className="explorer-count-badge">
            {matchingList.length} / 36 shown
          </span>
        </div>

        <div className="explorer-split-layout">
          {/* Left Column: Real Geographic SVG Map */}
          <div className="explorer-map-frame">
            <svg
              viewBox={INDIA_MAP_VIEWBOX}
              className="explorer-india-svg"
              role="img"
              aria-label="Interactive geographic map of India showing 28 states and 8 union territories"
            >
              {indiaMapRegions.map((reg) => {
                const isActive = reg.slug === effectiveSlug;
                const isMatched = matchingSlugs.has(reg.slug);
                const stateInfo = stateBySlug[reg.slug];
                return (
                  <g key={reg.slug}>
                    <path
                      d={reg.d}
                      className={`india-region-path ${isActive ? 'is-active' : ''} ${
                        isMatched ? 'is-matched' : 'is-dimmed'
                      }`}
                      tabIndex={0}
                      role="button"
                      aria-label={`${reg.name}${stateInfo ? ` (${stateInfo.type})` : ''} — click to open guide`}
                      onMouseEnter={() => setActiveSlug(reg.slug)}
                      onFocus={() => setActiveSlug(reg.slug)}
                      onClick={() => handleOpenState(reg.slug)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenState(reg.slug);
                        }
                      }}
                    >
                      <title>{reg.name}</title>
                    </path>

                    {SMALL_UT_SLUGS.has(reg.slug) && isMatched && (
                      <circle
                        cx={reg.cx}
                        cy={reg.cy}
                        r={isActive ? 6.5 : 4.5}
                        className={`india-ut-pin ${isActive ? 'is-active' : ''}`}
                        onMouseEnter={() => setActiveSlug(reg.slug)}
                        onClick={() => handleOpenState(reg.slug)}
                      >
                        <title>{reg.name}</title>
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Quick Select Strip for Small & Island Union Territories */}
            <div className="explorer-ut-strip">
              <span className="ut-strip-label">Union Territories (8):</span>
              <div className="ut-strip-pills">
                {unionTerritories.map((ut) => (
                  <button
                    key={ut.slug}
                    type="button"
                    className={`ut-chip-btn ${effectiveSlug === ut.slug ? 'active' : ''}`}
                    onMouseEnter={() => setActiveSlug(ut.slug)}
                    onClick={() => handleOpenState(ut.slug)}
                  >
                    {ut.name.replace(' and ', ' & ')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Region Detail Preview Card */}
          <aside className="explorer-preview-panel">
            {matchingList.length === 0 ? (
              <div className="explorer-empty-state">
                <p>No state or union territory matches "{searchQuery}".</p>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedRegion('All');
                  }}
                >
                  Reset Map Filter
                </button>
              </div>
            ) : (
              activeState && (
                <div className="explorer-detail-card">
                  <div className="explorer-card-media">
                    <img
                      src={activeState.heroImage}
                      alt={activeState.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                      }}
                    />
                    <div className="explorer-card-scrim" />
                    <span className="explorer-card-badge">{activeState.type}</span>
                    <button
                      type="button"
                      className={`explorer-save-btn ${saved ? 'saved' : ''}`}
                      onClick={handleToggleWishlist}
                      aria-label={saved ? `Remove ${activeState.name} from wishlist` : `Save ${activeState.name}`}
                      title={saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
                    >
                      <Heart size={17} className={saved ? 'heart-filled' : ''} />
                    </button>
                    <div className="explorer-card-title-overlay">
                      <span className="explorer-region-tag">{activeState.region}</span>
                      <h3>{activeState.name}</h3>
                    </div>
                  </div>

                  <div className="explorer-card-body">
                    <p className="explorer-card-intro">{activeState.intro}</p>

                    <div className="explorer-meta-grid">
                      <div className="explorer-meta-box">
                        <MapPin size={14} />
                        <div>
                          <span className="meta-k">Capital</span>
                          <span className="meta-v">{activeState.capital}</span>
                        </div>
                      </div>
                      <div className="explorer-meta-box">
                        <Calendar size={14} />
                        <div>
                          <span className="meta-k">Best Season</span>
                          <span className="meta-v">{activeState.bestTimeToVisit.split('(')[0]}</span>
                        </div>
                      </div>
                    </div>

                    {activeState.famousAttractions?.length > 0 && (
                      <div className="explorer-highlights">
                        <span className="highlights-lbl">Notable Places</span>
                        <div className="highlights-chips">
                          {activeState.famousAttractions.slice(0, 3).map((place) => (
                            <span key={place} className="highlight-pill">
                              {place}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="explorer-card-actions">
                      <Link
                        to={`/destinations/state/${activeState.slug}`}
                        className="btn-primary explorer-open-btn"
                      >
                        <span>Open {activeState.name} Guide</span>
                        <ArrowRight size={15} />
                      </Link>
                      <Link
                        to={`/trip-planner?dest=${encodeURIComponent(activeState.name)}`}
                        className="btn-outline"
                      >
                        <Compass size={15} />
                        <span>Plan Trip</span>
                      </Link>
                    </div>

                    {searchQuery.trim() !== '' && matchingList.length > 1 && (
                      <div className="explorer-search-matches">
                        <span className="highlights-lbl">Matching Regions ({matchingList.length})</span>
                        <div className="match-chips-row">
                          {matchingList.slice(0, 6).map((m) => (
                            <button
                              key={m.slug}
                              type="button"
                              className={`match-chip ${m.slug === effectiveSlug ? 'active' : ''}`}
                              onClick={() => setActiveSlug(m.slug)}
                            >
                              {m.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default IndiaExplorerMap;
