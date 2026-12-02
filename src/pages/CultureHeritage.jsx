import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  Route,
  Compass,
  Landmark,
  Search,
  X,
  RotateCcw,
  Heart,
  Calendar,
  CheckCircle2,
  Award
} from 'lucide-react';
import { cultureData } from '../data/cultureData';
import { destinationsData } from '../data/destinationsData';
import { useSaved } from '../context/SavedContext';
import LivingBook from '../components/LivingBook/LivingBook';
import './CultureHeritage.css';

const MONUMENT_SLUGS = [
  'taj-mahal-agra',
  'jaipur-pink-city',
  'hampi-vijayanagara-ruins',
  'khajuraho-temples',
  'madurai-meenakshi-temple',
  'amritsar-golden-temple'
];

const FALLBACK_IMAGE = '/images/destinations/mysore-palace.jpg';

const CultureHeritage = () => {
  const prefersReducedMotion = useReducedMotion();
  const { isSaved, toggleSave } = useSaved();

  // Cultural Discovery Interactive Controls (Category, State, Search)
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedState, setSelectedState] = useState('All States');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.title = 'Culture & Heritage of India | TravelBharat';
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  };

  // Curated monuments pulled directly from destinationsData
  const heritageMonuments = useMemo(() => {
    return MONUMENT_SLUGS.map((slug) =>
      destinationsData.find((d) => d.slug === slug)
    ).filter(Boolean);
  }, []);

  // State selector options across traditions + monuments + festivals
  const stateOptions = useMemo(() => {
    const names = new Set();
    cultureData.livingTraditions.forEach((t) => t.state && names.add(t.state));
    heritageMonuments.forEach((m) => m.state && names.add(m.state));
    cultureData.festivalsShowcase.forEach((f) => f.state && names.add(f.state));
    return ['All States', ...Array.from(names).sort((a, b) => a.localeCompare(b))];
  }, [heritageMonuments]);

  // Filter Living Traditions by category, state, search
  const filteredTraditions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cultureData.livingTraditions.filter((item) => {
      const matchesCat =
        selectedCategory === 'All Categories' ||
        item.culturalCategory === selectedCategory ||
        item.category.toLowerCase().includes(selectedCategory.split(' ')[0].toLowerCase());
      const matchesState =
        selectedState === 'All States' || item.state === selectedState;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q);
      return matchesCat && matchesState && matchesQuery;
    });
  }, [selectedCategory, selectedState, searchQuery]);

  // Filter Architecture & Monuments by state & search
  const filteredMonuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return heritageMonuments.filter((dest) => {
      const matchesState =
        selectedState === 'All States' || dest.state === selectedState;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        (dest.city && dest.city.toLowerCase().includes(q)) ||
        dest.state.toLowerCase().includes(q) ||
        (dest.tagline && dest.tagline.toLowerCase().includes(q)) ||
        (dest.culturalSignificance && dest.culturalSignificance.toLowerCase().includes(q));
      return matchesState && matchesQuery;
    });
  }, [heritageMonuments, selectedState, searchQuery]);

  // Filter Festivals by state & search
  const filteredFestivals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cultureData.festivalsShowcase.filter((fest) => {
      const matchesState =
        selectedState === 'All States' || fest.state === selectedState;
      const matchesQuery =
        !q ||
        fest.name.toLowerCase().includes(q) ||
        fest.state.toLowerCase().includes(q) ||
        fest.desc.toLowerCase().includes(q);
      return matchesState && matchesQuery;
    });
  }, [selectedState, searchQuery]);

  const handleCategoryCardClick = (cat) => {
    if (selectedCategory === cat.title) {
      setSelectedCategory('All Categories');
    } else {
      setSelectedCategory(cat.title);
      if (cat.targetSection) {
        scrollToSection(cat.targetSection);
      }
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('All Categories');
    setSelectedState('All States');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'All Categories' ||
    selectedState !== 'All States' ||
    searchQuery.trim() !== '';

  const leadMonument = filteredMonuments[0] || heritageMonuments[0];
  const secondaryMonuments = filteredMonuments.slice(1);

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.45 }
      };

  return (
    <div className="culture-page-container">
      {/* =========================================================================
          1. CINEMATIC HERO SECTION – THE SOUL OF INCREDIBLE INDIA
          ========================================================================= */}
      <section className="culture-hero">
        <div className="culture-hero-media">
          <img
            src={cultureData.hero.image}
            alt="Carved stone temple architecture representing Indian cultural heritage"
            className="culture-hero-image"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          <div className="culture-hero-overlay" />
        </div>

        <div className="container culture-hero-inner">
          <motion.div
            className="culture-hero-copy"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="culture-hero-eyebrow">{cultureData.hero.eyebrow}</span>
            <h1 className="culture-hero-title">{cultureData.hero.title}</h1>
            <p className="culture-hero-description">{cultureData.hero.subtitle}</p>

            <div className="culture-hero-buttons">
              <button
                type="button"
                onClick={() => scrollToSection('stories-in-stone')}
                className="btn-primary culture-hero-btn"
              >
                <Landmark size={17} aria-hidden="true" />
                <span>Explore Heritage</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('living-traditions')}
                className="btn-outline-white culture-hero-btn"
              >
                <Compass size={17} aria-hidden="true" />
                <span>Discover Traditions</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          2. CULTURAL DISCOVERY CATEGORIES – EXPLORE INDIA'S RICH HERITAGE
          ========================================================================= */}
      <section id="heritage-categories" className="ch-section bg-white">
        <div className="container">
          <div className="ch-header-row">
            <div>
              <span className="ch-eyebrow">Cultural Discovery</span>
              <h2 className="ch-heading">Explore India&apos;s Rich Heritage</h2>
              <p className="ch-subtitle">
                Every corner of India holds a story, a tradition and an art worth discovering.
              </p>
            </div>
            {selectedCategory !== 'All Categories' && (
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSelectedCategory('All Categories')}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Show All Categories</span>
              </button>
            )}
          </div>

          <div className="ch-categories-grid">
            {cultureData.culturalCategories.map((cat) => {
              const isSelected = selectedCategory === cat.title;
              return (
                <motion.article
                  key={cat.id}
                  className={`ch-cat-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => handleCategoryCardClick(cat)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCategoryCardClick(cat);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  {...revealProps}
                >
                  <div className="ch-cat-media">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="ch-cat-scrim" />
                    {isSelected && (
                      <span className="ch-cat-active-pill">Active Filter</span>
                    )}
                  </div>

                  <div className="ch-cat-body">
                    <h3>{cat.title}</h3>
                    <p>{cat.desc}</p>
                    <span className="ch-cat-arrow-link">
                      <span>Explore Category</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CULTURAL DISCOVERY FILTER BAR + LIVING TRADITIONS
          ========================================================================= */}
      <section id="living-traditions" className="ch-section bg-ivory">
        <div className="container">
          <div className="ch-header-row">
            <div>
              <span className="ch-eyebrow">Living Culture</span>
              <h2 className="ch-heading">Traditions That Still Live</h2>
              <p className="ch-subtitle">
                Discover the customs, performances and crafts that continue to shape India&apos;s cultural identity.
              </p>
            </div>
          </div>

          {/* Interactive Cultural Filter Controls */}
          <div className="ch-filter-toolbar" role="search" aria-label="Filter cultural traditions and monuments">
            <div className="ch-search-box">
              <Search size={17} className="ch-search-icon" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search traditions, monuments, festivals or cities..."
                aria-label="Search traditions and monuments"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="ch-clear-input"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="ch-select-wrap">
              <label htmlFor="ch-category-select">Category:</label>
              <select
                id="ch-category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All Categories">All Categories</option>
                {cultureData.culturalCategories.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="ch-select-wrap">
              <label htmlFor="ch-state-select">State:</label>
              <select
                id="ch-state-select"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                {stateOptions.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="ch-reset-btn"
                onClick={handleResetFilters}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>

          <div className="ch-results-meta">
            <span>
              Showing <strong>{filteredTraditions.length}</strong> living{' '}
              {filteredTraditions.length === 1 ? 'tradition' : 'traditions'}
              {selectedState !== 'All States' ? ` in ${selectedState}` : ''}
            </span>
          </div>

          {filteredTraditions.length === 0 ? (
            <div className="ch-empty-box">
              <h3>No traditions matched your selection</h3>
              <p>Clear your category, state, or search query to view all Indian living traditions.</p>
              <button type="button" className="btn-primary" onClick={handleResetFilters}>
                Reset Cultural Filters
              </button>
            </div>
          ) : (
            <div className="ch-traditions-editorial">
              {filteredTraditions.map((tradition, idx) => {
                const isLead = idx < 2 && filteredTraditions.length >= 4;
                const saved = isSaved(tradition.id);
                return (
                  <motion.article
                    key={tradition.id}
                    className={`ch-tradition-card ${isLead ? 'is-featured-span' : ''}`}
                    {...revealProps}
                  >
                    <div className="ch-tradition-media">
                      <Link to={tradition.link}>
                        <img
                          src={tradition.image}
                          alt={tradition.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                      </Link>
                      <div className="ch-card-scrim" />
                      <span className="ch-tradition-cat-pill">{tradition.category}</span>
                      <button
                        type="button"
                        className={`ch-save-heart ${saved ? 'saved' : ''}`}
                        onClick={() =>
                          toggleSave({
                            id: tradition.id,
                            slug: tradition.stateSlug,
                            itemType: 'state',
                            name: tradition.title,
                            heroImage: tradition.image,
                            city: tradition.location,
                            state: tradition.state,
                            category: tradition.category
                          })
                        }
                        aria-label={saved ? `Remove ${tradition.title} from wishlist` : `Save ${tradition.title} to wishlist`}
                      >
                        <Heart size={16} className={saved ? 'heart-filled' : ''} />
                      </button>
                    </div>

                    <div className="ch-tradition-body">
                      <div className="ch-loc-meta">
                        <MapPin size={13} aria-hidden="true" />
                        <span>{tradition.location}</span>
                      </div>

                      <h3>
                        <Link to={tradition.link}>{tradition.title}</Link>
                      </h3>
                      <p>{tradition.desc}</p>

                      <div className="ch-tradition-footer">
                        <span className="ch-tag-chip">{tradition.tag}</span>
                        <Link to={tradition.link} className="ch-explore-arrow">
                          <span>Explore</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          4. ARCHITECTURE AND MONUMENTS – "STORIES CARVED IN STONE"
          ========================================================================= */}
      <section id="stories-in-stone" className="ch-section bg-white">
        <div className="container">
          <div className="ch-header-row">
            <div>
              <span className="ch-eyebrow">Architecture &amp; Monuments</span>
              <h2 className="ch-heading">Stories Carved in Stone</h2>
              <p className="ch-subtitle">
                Ancient temples, royal forts, marble sanctuaries, and UNESCO World Heritage landmarks.
              </p>
            </div>
            <Link to="/destinations?category=Heritage" className="btn-outline">
              <span>View All Monuments</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {filteredMonuments.length === 0 ? (
            <div className="ch-empty-box">
              <h3>No heritage monuments match &ldquo;{searchQuery || selectedState}&rdquo;</h3>
              <p>Reset your search or state filter to explore all iconic monuments.</p>
              <button type="button" className="btn-primary" onClick={handleResetFilters}>
                Show All Monuments
              </button>
            </div>
          ) : (
            <div className="ch-stone-showcase">
              {/* Featured Monument Spotlight Banner */}
              {leadMonument && (
                <article className="ch-stone-banner-card">
                  <div className="ch-stone-banner-media">
                    <img
                      src={leadMonument.heroImage}
                      alt={leadMonument.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="ch-stone-banner-scrim" />
                    <button
                      type="button"
                      className={`ch-save-heart ${isSaved(leadMonument.id || leadMonument.slug) ? 'saved' : ''}`}
                      onClick={() => toggleSave(leadMonument)}
                      aria-label={`Save ${leadMonument.name} to wishlist`}
                    >
                      <Heart
                        size={16}
                        className={isSaved(leadMonument.id || leadMonument.slug) ? 'heart-filled' : ''}
                      />
                    </button>
                  </div>

                  <div className="ch-stone-banner-content">
                    <div className="ch-stone-badges">
                      {leadMonument.culturalSignificance?.includes('UNESCO') && (
                        <span className="ch-unesco-pill">
                          <Award size={12} aria-hidden="true" />
                          <span>UNESCO Heritage</span>
                        </span>
                      )}
                      <span className="ch-stone-state-pill">
                        {leadMonument.city}, {leadMonument.state}
                      </span>
                    </div>

                    <h3>{leadMonument.name}</h3>
                    <p className="ch-stone-tagline">{leadMonument.tagline}</p>
                    <p className="ch-stone-desc">{leadMonument.culturalSignificance}</p>

                    <div className="ch-stone-actions">
                      <Link
                        to={`/destination/${leadMonument.slug}`}
                        className="btn-primary"
                      >
                        <span>Explore Heritage</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/destinations/state/${leadMonument.stateSlug}`}
                        className="btn-outline"
                      >
                        <span>{leadMonument.state} Guide</span>
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Overlay Image Showcase Grid for Supporting Monuments */}
              {secondaryMonuments.length > 0 && (
                <div className="ch-stone-overlay-grid">
                  {secondaryMonuments.map((monument) => {
                    const isUnesco = monument.culturalSignificance?.includes('UNESCO');
                    const saved = isSaved(monument.id || monument.slug);
                    return (
                      <article key={monument.id} className="ch-stone-overlay-card">
                        <img
                          src={monument.heroImage}
                          alt={monument.name}
                          loading="lazy"
                          className="ch-stone-bg-img"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        <div className="ch-stone-dark-scrim" />

                        <div className="ch-stone-top-bar">
                          {isUnesco ? (
                            <span className="ch-unesco-overlay-tag">
                              <Award size={11} aria-hidden="true" /> UNESCO Site
                            </span>
                          ) : (
                            <span className="ch-unesco-overlay-tag">{monument.category}</span>
                          )}

                          <button
                            type="button"
                            className={`ch-save-heart ${saved ? 'saved' : ''}`}
                            onClick={() => toggleSave(monument)}
                            aria-label={`Save ${monument.name} to wishlist`}
                          >
                            <Heart size={16} className={saved ? 'heart-filled' : ''} />
                          </button>
                        </div>

                        <div className="ch-stone-overlay-content">
                          <span className="ch-stone-loc">
                            <MapPin size={12} aria-hidden="true" /> {monument.city}, {monument.state}
                          </span>
                          <h3>{monument.name}</h3>
                          <p>{monument.shortDesc}</p>
                          <Link
                            to={`/destination/${monument.slug}`}
                            className="ch-stone-cta-link"
                          >
                            <span>Explore Heritage</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          5. FESTIVALS AND CELEBRATIONS – "CELEBRATE INDIA'S COLOURS"
          ========================================================================= */}
      <section id="celebrate-colours" className="ch-section bg-ivory">
        <div className="container">
          <div className="ch-header-row">
            <div>
              <span className="ch-eyebrow">Festivals &amp; Fairs</span>
              <h2 className="ch-heading">Celebrate India&apos;s Colours</h2>
              <p className="ch-subtitle">
                Harvest feasts, desert fairs, folk gatherings, and illuminating seasonal celebrations across Indian states.
              </p>
            </div>
          </div>

          {filteredFestivals.length === 0 ? (
            <div className="ch-empty-box">
              <h3>No festivals match your filter</h3>
              <button type="button" className="btn-primary" onClick={handleResetFilters}>
                Show All Festivals
              </button>
            </div>
          ) : (
            <div className="ch-festivals-grid">
              {filteredFestivals.map((fest) => {
                const saved = isSaved(fest.id);
                return (
                  <motion.article
                    key={fest.id}
                    className="ch-festival-card"
                    {...revealProps}
                  >
                    <div className="ch-festival-media">
                      <img
                        src={fest.image}
                        alt={fest.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                      <div className="ch-card-scrim" />

                      {fest.timing && (
                        <span className="ch-festival-timing-pill">
                          <Calendar size={12} aria-hidden="true" />
                          <span>{fest.timing}</span>
                        </span>
                      )}

                      <button
                        type="button"
                        className={`ch-save-heart ${saved ? 'saved' : ''}`}
                        onClick={() =>
                          toggleSave({
                            id: fest.id,
                            slug: fest.stateSlug,
                            itemType: 'state',
                            name: fest.name,
                            heroImage: fest.image,
                            city: fest.region,
                            state: fest.state,
                            category: 'Festivals & Celebrations'
                          })
                        }
                        aria-label={`Save ${fest.name} to wishlist`}
                      >
                        <Heart size={16} className={saved ? 'heart-filled' : ''} />
                      </button>

                      <span className="ch-festival-state-loc">
                        <MapPin size={12} aria-hidden="true" /> {fest.state} • {fest.region}
                      </span>
                    </div>

                    <div className="ch-festival-body">
                      <h3>{fest.name}</h3>
                      <p>{fest.desc}</p>
                      <Link
                        to={`/destinations/state/${fest.stateSlug}`}
                        className="ch-explore-arrow"
                      >
                        <span>Explore Celebration</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          6. HERITAGE TRAILS – "WALK THROUGH HISTORY"
          ========================================================================= */}
      <section id="heritage-trails" className="ch-section bg-white">
        <div className="container">
          <div className="ch-header-row">
            <div>
              <span className="ch-eyebrow">Curated Cultural Routes</span>
              <h2 className="ch-heading">Walk Through History</h2>
              <p className="ch-subtitle">
                Multi-day heritage itineraries linking royal capitals, ancient temple towns, and craft workshops.
              </p>
            </div>
          </div>

          <div className="ch-trails-grid">
            {cultureData.heritageTrails.map((trail) => (
              <motion.article
                key={trail.id}
                className="ch-trail-card"
                {...revealProps}
              >
                <div className="ch-trail-media">
                  <img
                    src={trail.image}
                    alt={trail.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <div className="ch-card-scrim" />
                  <div className="ch-trail-top-badges">
                    <span className="ch-trail-region">{trail.region}</span>
                    <span className="ch-trail-duration">
                      <Clock size={12} aria-hidden="true" /> {trail.duration}
                    </span>
                  </div>
                  <span className="ch-trail-count">{trail.destinationsCount}</span>
                </div>

                <div className="ch-trail-body">
                  <h3>{trail.title}</h3>

                  <div className="ch-trail-route-strip">
                    <Route size={14} aria-hidden="true" />
                    <span>{trail.route}</span>
                  </div>

                  <p className="ch-trail-intro">{trail.intro}</p>

                  {trail.highlights && (
                    <ul className="ch-trail-highlights">
                      {trail.highlights.map((hl) => (
                        <li key={hl}>
                          <CheckCircle2 size={13} aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="ch-trail-actions">
                    <Link
                      to={`/destinations/state/${trail.stateSlug}`}
                      className="btn-primary ch-trail-btn"
                    >
                      <span>Explore Trail</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>

                    <Link
                      to={`/trip-planner?trail=${encodeURIComponent(trail.title)}&region=${encodeURIComponent(trail.region)}`}
                      className="btn-outline ch-trail-btn"
                    >
                      <span>Plan Journey</span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. THE LIVING BOOK OF INDIA (SINGLE CONSOLIDATED SECTION)
          ========================================================================= */}
      <LivingBook />

      {/* =========================================================================
          8. FINAL CALL TO ACTION
          ========================================================================= */}
      <section className="ch-final-cta-section bg-white">
        <div className="container">
          <div className="ch-final-cta-card">
            <span className="ch-cta-eyebrow">
              <Sparkles size={13} aria-hidden="true" /> Journey Further
            </span>
            <h2 className="ch-cta-title">Discover the Stories Behind India.</h2>
            <p className="ch-cta-subtitle">
              Explore the places, people and traditions that make India extraordinary.
            </p>
            <div className="ch-cta-buttons">
              <Link to="/destinations" className="btn-primary ch-cta-btn">
                <span>Explore Destinations</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/experiences" className="btn-outline-white ch-cta-btn">
                <span>Explore Experiences</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CultureHeritage;
