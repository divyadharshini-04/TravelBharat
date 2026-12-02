import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Heart,
  MapPin,
  ArrowRight,
  Sparkles,
  Trees,
  Landmark,
  Sun,
  Utensils,
  Palette,
  PartyPopper,
  Cloud,
  Droplets,
  Calendar,
  Clock,
  CheckCircle2,
  Check,
  Share2,
  X,
  ChevronRight,
  Mountain,
  SlidersHorizontal,
  RotateCcw,
  Star,
  Trash2
} from 'lucide-react';
import {
  featuredExperiences,
  threeExperiencePillars,
  experienceCategories,
  signatureExperiences,
  regionalExperiences
} from '../data/experiencesData';
import { destinationsData } from '../data/destinationsData';
import { useSaved } from '../context/SavedContext';
import {
  getRecentExperiences,
  recordRecentExperience,
  clearRecentExperiences
} from '../utils/discoveryStorage';
import './Experiences.css';

const CATEGORY_ICON_MAP = {
  Compass,
  Trees,
  Sparkles,
  Landmark,
  Sun,
  Utensils,
  Palette,
  PartyPopper,
  Heart,
  MapPin,
  Cloud,
  Droplets
};

const renderCategoryIcon = (iconName, size = 18) => {
  const IconComp = CATEGORY_ICON_MAP[iconName] || Compass;
  return <IconComp size={size} aria-hidden="true" />;
};

const renderPillarIcon = (type) => {
  if (type === 'ADVENTURE') return <Mountain size={20} aria-hidden="true" />;
  if (type === 'RELAXATION') return <Sun size={20} aria-hidden="true" />;
  if (type === 'CULTURE') return <Landmark size={20} aria-hidden="true" />;
  return <Compass size={20} aria-hidden="true" />;
};

// Unified keyword matcher shared across Category Filter tabs, Modal, and Quick Finder
const CATEGORY_KEYWORDS = [
  { key: 'adventure', terms: ['adventure', 'trek', 'pass', 'mountain', 'mount', 'rafting', 'trail'] },
  { key: 'wildlife', terms: ['wildlife', 'nature', 'safari', 'tiger', 'rhino', 'forest', 'park'] },
  { key: 'nature', terms: ['nature', 'wildlife', 'forest', 'water', 'lake', 'hill', 'backwater'] },
  { key: 'spiritual', terms: ['spiritual', 'temple', 'ghat', 'sacred', 'monastery', 'aarti', 'meditation', 'yoga'] },
  { key: 'heritage', terms: ['heritage', 'architecture', 'unesco', 'fort', 'palace', 'cave', 'monument', 'ruins'] },
  { key: 'beach', terms: ['beach', 'coast', 'sea', 'ocean', 'lagoon', 'bay', 'relaxation'] },
  { key: 'coastal', terms: ['beach', 'coast', 'sea', 'ocean', 'backwater'] },
  { key: 'food', terms: ['food', 'gastronomy', 'cuisine', 'culinary', 'dish', 'spice', 'market'] },
  { key: 'gastronomy', terms: ['food', 'gastronomy', 'cuisine', 'culinary', 'spice'] },
  { key: 'arts', terms: ['arts', 'handicraft', 'craft', 'handloom', 'silk', 'pottery', 'paint'] },
  { key: 'festival', terms: ['festival', 'celebration', 'culture', 'fair', 'dance', 'puja', 'hornbill'] },
  { key: 'wellness', terms: ['wellness', 'ayurveda', 'yoga', 'meditation', 'retreat', 'relaxation'] },
  { key: 'rural', terms: ['rural', 'village', 'homestay', 'eco', 'community', 'nature'] },
  { key: 'hill', terms: ['hill', 'tea', 'mountain', 'eucalyptus', 'toy train', 'valley'] },
  { key: 'waterfall', terms: ['waterfall', 'lake', 'cascade', 'falls', 'boating'] }
];

const matchesCategoryQuery = (textPool, categoryQuery) => {
  if (!categoryQuery || categoryQuery === 'All' || categoryQuery === 'All Categories') return true;
  const queryLower = categoryQuery.toLowerCase();
  const hay = textPool.toLowerCase();

  for (const rule of CATEGORY_KEYWORDS) {
    if (queryLower.includes(rule.key)) {
      if (rule.terms.some((term) => hay.includes(term))) return true;
    }
  }
  const firstToken = queryLower.split(/[\s&-]+/).find((w) => w.length > 2);
  return firstToken ? hay.includes(firstToken) : true;
};

const matchesDurationOption = (durationText = '', filterDuration) => {
  if (!filterDuration || filterDuration === 'All Durations') return true;
  const numbers = (durationText.match(/\d+/g) || []).map(Number);
  if (numbers.length === 0) return true;
  const minDays = Math.min(...numbers);
  const maxDays = Math.max(...numbers);

  if (filterDuration === '1-3 Days (Weekend)') return minDays <= 3;
  if (filterDuration === '4-7 Days (Week)') return maxDays >= 4 && minDays <= 7;
  if (filterDuration === '8+ Days (Grand Tour)') return maxDays >= 7;
  return true;
};

const FALLBACK_IMAGE = '/images/destinations/mysore-palace.jpg';

const Experiences = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const { isSaved, toggleSave } = useSaved();

  const regionKeys = useMemo(() => Object.keys(regionalExperiences), []);

  // Category & Discovery filters
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [activeRegion, setActiveRegion] = useState('All Regions');
  const [activeCategoryModal, setActiveCategoryModal] = useState(null);

  // Quick Finder filters
  const [filterCategory, setFilterCategory] = useState('All Categories');
  const [filterRegion, setFilterRegion] = useState('All Regions');
  const [filterDuration, setFilterDuration] = useState('All Durations');

  // Recently Viewed & Share feedback state
  const [recentExperiences, setRecentExperiences] = useState(() => getRecentExperiences(4));
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    document.title = 'Experiences Across India | TravelBharat';
    setRecentExperiences(getRecentExperiences(4));
  }, []);

  // Sync /experiences/:slug modal
  useEffect(() => {
    if (slug) {
      const match = experienceCategories.find((c) => c.id === slug || c.slug === slug);
      if (match) {
        setActiveCategoryModal(match);
        setSelectedCategoryId(match.id);
        setFilterCategory(match.title);
        setRecentExperiences(
          recordRecentExperience({
            id: match.id,
            title: match.title,
            category: match.count,
            location: match.region,
            image: match.image,
            route: `/experiences/${match.id}`
          })
        );
      }
    }
  }, [slug]);

  // Escape closes category modal
  useEffect(() => {
    if (!activeCategoryModal) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveCategoryModal(null);
        if (slug) navigate('/experiences', { replace: true });
      }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCategoryModal, slug, navigate]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  // Flatten regional experiences into unified discovery list with resolved destination links
  const allDiscoveryExperiences = useMemo(() => {
    const flattened = [];
    regionKeys.forEach((regionName) => {
      (regionalExperiences[regionName] || []).forEach((item) => {
        const titleLower = item.title.toLowerCase();
        const locLower = item.location.toLowerCase();
        const matchedDest = destinationsData.find(
          (d) =>
            d.stateSlug === item.stateSlug &&
            (titleLower.includes(d.name.toLowerCase().split(' ')[0]) ||
              locLower.includes((d.city || d.name).toLowerCase().split(' ')[0]))
        );
        flattened.push({
          ...item,
          region: regionName,
          stateName: matchedDest?.state || item.location,
          targetRoute: matchedDest
            ? `/destination/${matchedDest.slug}`
            : `/destinations/state/${item.stateSlug}`
        });
      });
    });
    return flattened;
  }, [regionKeys]);

  const selectedCategoryObj = useMemo(
    () => experienceCategories.find((c) => c.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  // Filter discovery cards by Region & active Browse Category
  const visibleDiscoveryExperiences = useMemo(() => {
    return allDiscoveryExperiences.filter((item) => {
      if (activeRegion !== 'All Regions' && item.region !== activeRegion) {
        return false;
      }
      if (selectedCategoryObj) {
        const pool = `${item.title} ${item.category} ${item.desc} ${item.location}`;
        return matchesCategoryQuery(pool, selectedCategoryObj.title);
      }
      return true;
    });
  }, [allDiscoveryExperiences, activeRegion, selectedCategoryObj]);

  // Quick Finder matching destinations (fixes previous bug where category return true skipped duration!)
  const matchedPlanDestinations = useMemo(() => {
    return destinationsData.filter((dest) => {
      if (filterRegion !== 'All Regions' && dest.region !== filterRegion) {
        return false;
      }
      if (filterCategory !== 'All Categories') {
        const pool = `${dest.category || ''} ${dest.name || ''} ${dest.overview || ''} ${dest.shortDesc || ''} ${dest.tagline || ''}`;
        if (!matchesCategoryQuery(pool, filterCategory)) {
          return false;
        }
      }
      if (!matchesDurationOption(dest.idealDuration, filterDuration)) {
        return false;
      }
      return true;
    });
  }, [filterCategory, filterRegion, filterDuration]);

  // Category modal matched destinations
  const modalMatchedDestinations = useMemo(() => {
    if (!activeCategoryModal) return [];
    const direct = destinationsData.filter((d) => {
      const pool = `${d.category || ''} ${d.name || ''} ${d.overview || ''} ${d.shortDesc || ''}`;
      return matchesCategoryQuery(pool, activeCategoryModal.title);
    });
    if (direct.length > 0) return direct.slice(0, 6);
    return destinationsData.filter((d) => d.region === activeCategoryModal.region).slice(0, 4);
  }, [activeCategoryModal]);

  const handleCategorySelect = (cat) => {
    if (selectedCategoryId === cat.id) {
      setSelectedCategoryId('all');
      setFilterCategory('All Categories');
    } else {
      setSelectedCategoryId(cat.id);
      setFilterCategory(cat.title);
      setActiveRegion('All Regions');
    }
  };

  const handleOpenCategoryModal = (cat, e) => {
    if (e) e.stopPropagation();
    setActiveCategoryModal(cat);
    setSelectedCategoryId(cat.id);
    setFilterCategory(cat.title);
    setRecentExperiences(
      recordRecentExperience({
        id: cat.id,
        title: cat.title,
        category: cat.count,
        location: cat.region,
        image: cat.image,
        route: `/experiences/${cat.id}`
      })
    );
  };

  const handleRecordAndNavigate = (exp) => {
    setRecentExperiences(
      recordRecentExperience({
        id: exp.id,
        title: exp.title,
        category: exp.category,
        location: exp.location || exp.state || exp.region,
        image: exp.image,
        route: exp.route
      })
    );
  };

  const handleShareExperience = (item, shareUrlPath, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const url = `${window.location.origin}${shareUrlPath}`;
    if (navigator.share) {
      navigator
        .share({
          title: `${item.title} – TravelBharat`,
          text: item.description || item.desc || item.subtitle || item.title,
          url
        })
        .catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleResetQuickFinder = () => {
    setFilterCategory('All Categories');
    setFilterRegion('All Regions');
    setFilterDuration('All Durations');
  };

  const hasQuickFilters =
    filterCategory !== 'All Categories' ||
    filterRegion !== 'All Regions' ||
    filterDuration !== 'All Durations';

  const revealMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45 }
      };

  return (
    <div className="experiences-page-root">
      {/* =========================================================================
          1. HERO SECTION – EXPERIENCES ACROSS INDIA
          ========================================================================= */}
      <section className="exp-hero-section">
        <div className="exp-hero-bg-container">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=90"
            alt="Mountain valleys and serene waters across India"
            className="exp-hero-bg-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          <div className="exp-hero-overlay" />
        </div>

        <div className="container exp-hero-content-wrapper">
          <motion.div
            className="exp-hero-text-col"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="exp-hero-eyebrow">Curated Travel Experiences</span>
            <h1 className="exp-hero-heading">Experiences across India</h1>
            <p className="exp-hero-description">
              Mountain treks, Kerala backwaters, heritage walks, and regional cuisine across 36 states and union territories.
            </p>

            <div className="exp-hero-actions">
              <button
                type="button"
                className="btn-primary exp-hero-btn"
                onClick={() => scrollToSection('experiences-to-remember')}
              >
                <Compass size={17} aria-hidden="true" />
                <span>Browse Experiences</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn-navy exp-hero-btn"
                onClick={() => scrollToSection('quick-finder')}
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span>Filter by Interest</span>
              </button>
            </div>

            <div className="exp-hero-stats" aria-label="Experience highlights summary">
              <span><strong>{featuredExperiences.length}</strong> Featured Routes</span>
              <span className="stat-dot" aria-hidden="true">•</span>
              <span><strong>{experienceCategories.length}</strong> Interest Categories</span>
              <span className="stat-dot" aria-hidden="true">•</span>
              <span><strong>{allDiscoveryExperiences.length}</strong> Regional Journeys</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          2. HIGHLIGHTED ROUTES (WARM IVORY SURFACE, CRISP EDITORIAL CARDS)
          ========================================================================= */}
      <section id="highlighted-routes" className="exp-section exp-routes-section bg-ivory">
        <div className="container">
          <div className="exp-section-header-row">
            <div>
              <span className="exp-eyebrow">Featured Journeys</span>
              <h2 className="exp-heading">Highlighted Routes</h2>
              <p className="exp-subtitle">
                Four distinctive multi-day routes across India&apos;s mountains, waterways, deserts, and living rainforests.
              </p>
            </div>

            <button
              type="button"
              className="btn-outline"
              onClick={() => scrollToSection('all-categories')}
            >
              <span>All {experienceCategories.length} Categories</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="exp-routes-grid">
            {featuredExperiences.map((item) => {
              const saved = isSaved(item.id);
              const routePath = `/destinations/state/${item.stateSlug}`;
              return (
                <motion.article
                  key={item.id}
                  className="exp-route-card"
                  {...revealMotionProps}
                >
                  <div className="exp-route-media">
                    <Link
                      to={routePath}
                      onClick={() =>
                        handleRecordAndNavigate({
                          ...item,
                          route: routePath
                        })
                      }
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                    </Link>
                    <div className="exp-card-scrim" />

                    <span className="exp-featured-badge">
                      <Sparkles size={12} aria-hidden="true" />
                      <span>Featured Route</span>
                    </span>

                    <div className="exp-card-top-actions">
                      <button
                        type="button"
                        className={`exp-icon-btn ${saved ? 'saved' : ''}`}
                        onClick={() =>
                          toggleSave({
                            id: item.id,
                            slug: item.stateSlug,
                            itemType: 'state',
                            name: item.title,
                            heroImage: item.image,
                            city: item.location,
                            state: item.state,
                            category: item.category
                          })
                        }
                        aria-label={saved ? `Remove ${item.title} from wishlist` : `Save ${item.title} to wishlist`}
                        title={saved ? 'Saved in Wishlist' : 'Add to Wishlist'}
                      >
                        <Heart size={16} className={saved ? 'heart-filled' : ''} />
                      </button>

                      <button
                        type="button"
                        className="exp-icon-btn"
                        onClick={(e) => handleShareExperience(item, routePath, e)}
                        aria-label={`Share ${item.title}`}
                        title="Share route"
                      >
                        <Share2 size={15} />
                        {copiedId === item.id && <span className="exp-copied-tip">Copied!</span>}
                      </button>
                    </div>

                    <div className="exp-route-loc-overlay">
                      <MapPin size={13} aria-hidden="true" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <div className="exp-route-body">
                    <div className="exp-route-meta-row">
                      <span className="exp-cat-tag">{item.category}</span>
                      <span className="exp-duration-tag">
                        <Clock size={12} aria-hidden="true" />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="exp-route-title">
                      <Link
                        to={routePath}
                        onClick={() => handleRecordAndNavigate({ ...item, route: routePath })}
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="exp-route-desc">{item.description}</p>

                    <div className="exp-route-footer">
                      <Link
                        to={routePath}
                        className="exp-explore-link"
                        onClick={() => handleRecordAndNavigate({ ...item, route: routePath })}
                      >
                        <span>Explore Route</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. BROWSE BY CATEGORY (12 CATEGORIES WITH ACTIVE SELECTION)
          ========================================================================= */}
      <section id="all-categories" className="exp-section exp-categories-section bg-white">
        <div className="container">
          <div className="exp-section-header-row">
            <div>
              <span className="exp-eyebrow">Explore by Interest</span>
              <h2 className="exp-heading">Browse by Category</h2>
              <p className="exp-subtitle">
                Select a category to filter experiences below, or open its curated destination guide.
              </p>
            </div>

            {selectedCategoryObj && (
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setSelectedCategoryId('all');
                  setFilterCategory('All Categories');
                }}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Clear Selection ({selectedCategoryObj.title})</span>
              </button>
            )}
          </div>

          <div className="exp-categories-grid">
            {experienceCategories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <motion.article
                  key={cat.id}
                  className={`category-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => handleCategorySelect(cat)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCategorySelect(cat);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  {...revealMotionProps}
                >
                  <div className="category-card-media">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      loading="lazy"
                      className="category-card-img"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="category-card-gradient" />

                    <span className="category-count-pill">{cat.count}</span>

                    <div className="category-icon-badge">
                      {renderCategoryIcon(cat.icon, 18)}
                    </div>

                    {isSelected && (
                      <span className="category-selected-badge">
                        <Check size={12} aria-hidden="true" />
                        <span>Selected</span>
                      </span>
                    )}
                  </div>

                  <div className="category-card-body">
                    <span className="category-region-label">{cat.region}</span>
                    <h3 className="category-title">{cat.title}</h3>
                    <p className="category-desc">{cat.desc}</p>

                    <div className="category-card-actions">
                      <button
                        type="button"
                        className="category-explore-btn"
                        onClick={(e) => handleOpenCategoryModal(cat, e)}
                      >
                        <span>Explore Category</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>

                      <span className="category-filter-hint">
                        {isSelected ? 'Filtering Grid' : 'Click to Filter'}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. EXPERIENCE DISCOVERY SECTION – "EXPERIENCES TO REMEMBER"
          ========================================================================= */}
      <section id="experiences-to-remember" className="exp-section exp-discovery-section bg-ivory">
        <div className="container">
          <div className="exp-section-header-row">
            <div>
              <span className="exp-eyebrow">Experience Discovery</span>
              <h2 className="exp-heading">Experiences to Remember</h2>
              <p className="exp-subtitle">
                Curated regional journeys shaped by landscape, heritage, spirituality, and local craft.
              </p>
            </div>

            <div className="discovery-meta-controls">
              {selectedCategoryObj && (
                <button
                  type="button"
                  className="active-cat-filter-chip"
                  onClick={() => {
                    setSelectedCategoryId('all');
                    setFilterCategory('All Categories');
                  }}
                >
                  <span>Category: {selectedCategoryObj.title}</span>
                  <X size={13} aria-hidden="true" />
                </button>
              )}
              <span className="discovery-count-pill">
                Showing <strong>{visibleDiscoveryExperiences.length}</strong>{' '}
                {visibleDiscoveryExperiences.length === 1 ? 'Experience' : 'Experiences'}
              </span>
            </div>
          </div>

          {/* Region Filter Tabs */}
          <div className="exp-region-tabs-bar" role="tablist" aria-label="Filter experiences by region">
            {['All Regions', ...regionKeys].map((region) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeRegion === region}
                key={region}
                className={`exp-region-tab ${activeRegion === region ? 'active' : ''}`}
                onClick={() => setActiveRegion(region)}
              >
                {region}
              </button>
            ))}
          </div>

          {visibleDiscoveryExperiences.length === 0 ? (
            <div className="exp-empty-state">
              <h3>No experiences match this combination</h3>
              <p>
                Try switching back to All Regions or clearing the selected category filter to view more journeys.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setActiveRegion('All Regions');
                  setSelectedCategoryId('all');
                  setFilterCategory('All Categories');
                }}
              >
                Show All Experiences
              </button>
            </div>
          ) : (
            <div className="exp-discovery-grid">
              {visibleDiscoveryExperiences.map((item) => {
                const saved = isSaved(item.id);
                return (
                  <article key={item.id} className="exp-discovery-card">
                    <div className="exp-discovery-media">
                      <Link
                        to={item.targetRoute}
                        onClick={() =>
                          handleRecordAndNavigate({
                            id: item.id,
                            title: item.title,
                            category: item.category,
                            location: item.location,
                            image: item.image,
                            route: item.targetRoute
                          })
                        }
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                      </Link>
                      <div className="exp-card-scrim" />

                      <span className="exp-cat-overlay-badge">{item.category}</span>

                      <div className="exp-card-top-actions">
                        <button
                          type="button"
                          className={`exp-icon-btn ${saved ? 'saved' : ''}`}
                          onClick={() =>
                            toggleSave({
                              id: item.id,
                              slug: item.stateSlug,
                              itemType: 'state',
                              name: item.title,
                              heroImage: item.image,
                              city: item.location,
                              state: item.stateName,
                              category: item.category
                            })
                          }
                          aria-label={saved ? `Remove ${item.title} from wishlist` : `Save ${item.title} to wishlist`}
                        >
                          <Heart size={16} className={saved ? 'heart-filled' : ''} />
                        </button>

                        <button
                          type="button"
                          className="exp-icon-btn"
                          onClick={(e) => handleShareExperience(item, item.targetRoute, e)}
                          aria-label={`Share ${item.title}`}
                        >
                          <Share2 size={15} />
                          {copiedId === item.id && <span className="exp-copied-tip">Copied!</span>}
                        </button>
                      </div>

                      <div className="exp-route-loc-overlay">
                        <MapPin size={13} aria-hidden="true" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    <div className="exp-discovery-body">
                      <div className="exp-discovery-meta">
                        <span className="exp-region-badge">{item.region}</span>
                        {item.duration && (
                          <span className="exp-duration-tag">
                            <Clock size={12} aria-hidden="true" />
                            {item.duration}
                          </span>
                        )}
                      </div>

                      <h3 className="exp-discovery-title">
                        <Link
                          to={item.targetRoute}
                          onClick={() =>
                            handleRecordAndNavigate({
                              id: item.id,
                              title: item.title,
                              category: item.category,
                              location: item.location,
                              image: item.image,
                              route: item.targetRoute
                            })
                          }
                        >
                          {item.title}
                        </Link>
                      </h3>

                      <p className="exp-discovery-desc">{item.desc}</p>

                      <div className="exp-discovery-footer">
                        <Link
                          to={item.targetRoute}
                          className="exp-explore-link"
                          onClick={() =>
                            handleRecordAndNavigate({
                              id: item.id,
                              title: item.title,
                              category: item.category,
                              location: item.location,
                              image: item.image,
                              route: item.targetRoute
                            })
                          }
                        >
                          <span>Explore Experience</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Travel Pace & Signature Highlights Strip */}
          <div className="exp-pace-band">
            <div className="exp-pace-header">
              <span className="exp-eyebrow">Travel Pace</span>
              <h3 className="exp-pace-heading">Prefer exploring by rhythm?</h3>
            </div>
            <div className="exp-pace-grid">
              {threeExperiencePillars.map((pillar) => {
                const matchedCat = experienceCategories.find((c) =>
                  c.title.toLowerCase().includes(pillar.targetCategory.split(' ')[0].toLowerCase())
                );
                return (
                  <div key={pillar.id} className="exp-pace-card">
                    <div className="exp-pace-icon">{renderPillarIcon(pillar.type)}</div>
                    <div className="exp-pace-copy">
                      <span className="exp-pace-label">{pillar.type}</span>
                      <h4>{pillar.tagline}</h4>
                      <p>{pillar.description}</p>
                    </div>
                    <button
                      type="button"
                      className="exp-pace-btn"
                      onClick={() => {
                        if (matchedCat) {
                          handleOpenCategoryModal(matchedCat);
                        } else {
                          scrollToSection('all-categories');
                        }
                      }}
                    >
                      <span>{pillar.buttonText}</span>
                      <ChevronRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. QUICK FINDER – "FIND YOUR PERFECT EXPERIENCE"
          ========================================================================= */}
      <section id="quick-finder" className="exp-section exp-finder-section bg-white">
        <div className="container">
          <div className="finder-wrapper-card">
            <div className="finder-header-block">
              <span className="exp-eyebrow">Quick Finder</span>
              <h2 className="exp-heading">Find Your Perfect Experience</h2>
              <p className="exp-subtitle">
                Choose your interests and discover experiences that match your travel style.
              </p>
            </div>

            <div className="finder-controls-grid">
              <div className="finder-control-field">
                <label htmlFor="qf-category">1. Experience Category</label>
                <select
                  id="qf-category"
                  value={filterCategory}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFilterCategory(val);
                    const catMatch = experienceCategories.find((c) => c.title === val);
                    setSelectedCategoryId(catMatch ? catMatch.id : 'all');
                  }}
                >
                  <option value="All Categories">All Categories</option>
                  {experienceCategories.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="finder-control-field">
                <label htmlFor="qf-region">2. Preferred Region</label>
                <select
                  id="qf-region"
                  value={filterRegion}
                  onChange={(e) => setFilterRegion(e.target.value)}
                >
                  <option value="All Regions">All Regions</option>
                  {regionKeys.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="finder-control-field">
                <label htmlFor="qf-duration">3. Preferred Duration</label>
                <select
                  id="qf-duration"
                  value={filterDuration}
                  onChange={(e) => setFilterDuration(e.target.value)}
                >
                  <option value="All Durations">All Durations</option>
                  <option value="1-3 Days (Weekend)">1 - 3 Days (Weekend)</option>
                  <option value="4-7 Days (Week)">4 - 7 Days (Week)</option>
                  <option value="8+ Days (Grand Tour)">8+ Days (Grand Tour)</option>
                </select>
              </div>
            </div>

            <div className="finder-results-bar">
              <div className="finder-results-status">
                <span>
                  Showing <strong>{matchedPlanDestinations.length}</strong>{' '}
                  matching {matchedPlanDestinations.length === 1 ? 'experience' : 'experiences'}
                </span>
                {hasQuickFilters && (
                  <button
                    type="button"
                    className="finder-clear-btn"
                    onClick={handleResetQuickFinder}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Clear filters</span>
                  </button>
                )}
              </div>

              <Link
                to={`/trip-planner?region=${encodeURIComponent(
                  filterRegion === 'All Regions' ? '' : filterRegion
                )}&interest=${encodeURIComponent(
                  filterCategory === 'All Categories' ? '' : filterCategory
                )}`}
                className="finder-planner-link"
              >
                <span>Open Trip Planner</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {matchedPlanDestinations.length === 0 ? (
              <div className="exp-empty-state finder-empty">
                <h3>No exact matches found for those filters</h3>
                <p>
                  Try broadening your duration window, choosing All Regions, or resetting the Quick Finder filters.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleResetQuickFinder}
                >
                  Reset Quick Finder
                </button>
              </div>
            ) : (
              <div className="finder-results-grid">
                {matchedPlanDestinations.map((dest) => {
                  const saved = isSaved(dest.id || dest.slug);
                  return (
                    <article key={dest.id} className="finder-match-card">
                      <div className="finder-match-media">
                        <Link to={`/destination/${dest.slug}`}>
                          <img
                            src={dest.heroImage}
                            alt={dest.name}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                          />
                        </Link>
                        <span className="finder-state-badge">{dest.state}</span>
                        <span className="finder-rating-pill">
                          <Star size={12} className="finder-star" aria-hidden="true" />
                          <span>{dest.rating || '4.8'}</span>
                        </span>
                        <button
                          type="button"
                          className={`exp-icon-btn finder-heart ${saved ? 'saved' : ''}`}
                          onClick={() => toggleSave(dest)}
                          aria-label={saved ? `Remove ${dest.name} from wishlist` : `Save ${dest.name} to wishlist`}
                        >
                          <Heart size={15} className={saved ? 'heart-filled' : ''} />
                        </button>
                      </div>

                      <div className="finder-match-body">
                        <span className="finder-cat-label">{dest.category}</span>
                        <h4>
                          <Link to={`/destination/${dest.slug}`}>{dest.name}</Link>
                        </h4>
                        <p>{dest.tagline || dest.shortDesc}</p>

                        <div className="finder-match-meta">
                          <span>
                            <Clock size={12} aria-hidden="true" /> {dest.idealDuration || '3 - 5 Days'}
                          </span>
                          <span>
                            <Calendar size={12} aria-hidden="true" /> {dest.bestTimeToVisit || 'Oct - Mar'}
                          </span>
                        </div>

                        <div className="finder-match-actions">
                          <Link to={`/destination/${dest.slug}`} className="btn-primary finder-view-btn">
                            <span>Explore Experience</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. ADDITIONAL DISCOVERY: RECENTLY VIEWED & SIGNATURE HIGHLIGHTS
          ========================================================================= */}
      <section className="exp-section exp-additional-section bg-ivory">
        <div className="container">
          {recentExperiences.length > 0 && (
            <div className="recent-exp-shelf">
              <div className="recent-exp-head">
                <div>
                  <span className="exp-eyebrow">Recently Explored</span>
                  <h2 className="recent-exp-heading">Recently Viewed Experiences</h2>
                </div>
                <button
                  type="button"
                  className="recent-exp-clear"
                  onClick={() => setRecentExperiences(clearRecentExperiences())}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  <span>Clear history</span>
                </button>
              </div>

              <div className="recent-exp-grid">
                {recentExperiences.map((item) => (
                  <Link
                    key={item.id}
                    to={item.route || '/experiences'}
                    className="recent-exp-card"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div className="recent-exp-info">
                      <span>{item.location}</span>
                      <strong>{item.title}</strong>
                      <small>{item.category}</small>
                    </div>
                    <ArrowRight size={15} className="recent-exp-arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Editorial Signature Highlights (compact 4-card curated showcase) */}
          <div className="exp-section-header-row">
            <div>
              <span className="exp-eyebrow">Editorial Classics</span>
              <h2 className="exp-heading">Signature Indian Journeys</h2>
              <p className="exp-subtitle">
                Timeless experiences across heritage landmarks, wildlife reserves, and culinary trails.
              </p>
            </div>
            <Link to="/destinations" className="btn-outline">
              <span>Explore Destinations</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="exp-signature-compact-grid">
            {signatureExperiences.slice(0, 4).map((sig) => (
              <article key={sig.id} className="sig-compact-card">
                <div className="sig-compact-media">
                  <img
                    src={sig.image}
                    alt={sig.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <span className="sig-compact-region">{sig.region}</span>
                </div>

                <div className="sig-compact-body">
                  <div className="sig-compact-loc">
                    <MapPin size={13} aria-hidden="true" />
                    <span>{sig.location}</span>
                  </div>
                  <h3>{sig.title}</h3>
                  <p>{sig.desc}</p>

                  <div className="sig-compact-chips">
                    {sig.highlights.slice(0, 3).map((hl) => (
                      <span key={hl}>
                        <CheckCircle2 size={11} aria-hidden="true" />
                        {hl}
                      </span>
                    ))}
                  </div>

                  <div className="sig-compact-actions">
                    <Link
                      to={`/trip-planner?interest=${encodeURIComponent(sig.title)}`}
                      className="exp-explore-link"
                    >
                      <span>Plan This Experience</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      className="sig-share-btn"
                      onClick={(e) => handleShareExperience(sig, '/experiences', e)}
                      aria-label={`Share ${sig.title}`}
                    >
                      <Share2 size={14} />
                      {copiedId === sig.id && <span className="exp-copied-tip">Copied!</span>}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. FINAL CALL-TO-ACTION
          ========================================================================= */}
      <section className="exp-final-cta-section bg-white">
        <div className="container">
          <div className="exp-final-cta-card">
            <span className="exp-cta-eyebrow">Incredible India Awaits</span>
            <h2 className="exp-cta-title">Your Next Indian Adventure Starts Here</h2>
            <p className="exp-cta-subtitle">
              Explore extraordinary experiences and discover a different side of India.
            </p>
            <div className="exp-cta-buttons">
              <button
                type="button"
                className="btn-primary exp-cta-primary"
                onClick={() => {
                  setSelectedCategoryId('all');
                  setActiveRegion('All Regions');
                  scrollToSection('experiences-to-remember');
                }}
              >
                <span>Explore All Experiences</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/trip-planner" className="btn-outline-white exp-cta-secondary">
                <span>Build Custom Itinerary</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INTERACTIVE CATEGORY DETAIL MODAL (/experiences/:slug)
          ========================================================================= */}
      <AnimatePresence>
        {activeCategoryModal && (
          <motion.div
            className="exp-modal-backdrop"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? false : { opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeCategoryModal.title}
            onClick={() => {
              setActiveCategoryModal(null);
              if (slug) navigate('/experiences', { replace: true });
            }}
          >
            <motion.div
              className="exp-modal-card"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="exp-modal-close-btn"
                onClick={() => {
                  setActiveCategoryModal(null);
                  if (slug) navigate('/experiences', { replace: true });
                }}
                aria-label="Close category dialog"
              >
                <X size={20} />
              </button>

              <div className="modal-hero-wrap">
                <img
                  src={activeCategoryModal.image}
                  alt={activeCategoryModal.title}
                  className="modal-hero-img"
                />
                <div className="modal-hero-gradient" />
                <div className="modal-hero-caption">
                  <span className="modal-eyebrow">
                    {activeCategoryModal.count} • {activeCategoryModal.region}
                  </span>
                  <h2 className="modal-title">{activeCategoryModal.title}</h2>
                  <p className="modal-sub">{activeCategoryModal.subtitle}</p>
                </div>
              </div>

              <div className="modal-body-scroller">
                <div className="modal-desc-box">
                  <h3 className="modal-section-h">Experience Overview</h3>
                  <p className="modal-p">{activeCategoryModal.desc}</p>
                </div>

                <div className="modal-destinations-section">
                  <h3 className="modal-section-h">
                    Top Destinations for {activeCategoryModal.title}
                  </h3>
                  <div className="modal-dest-grid">
                    {modalMatchedDestinations.map((d) => (
                      <Link
                        key={d.id}
                        to={`/destination/${d.slug}`}
                        className="modal-dest-card"
                        onClick={() => setActiveCategoryModal(null)}
                      >
                        <img
                          src={d.heroImage}
                          alt={d.name}
                          className="modal-dest-thumb"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        <div className="modal-dest-info">
                          <span className="modal-dest-name">{d.name}</span>
                          <span className="modal-dest-state">{d.state}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="modal-footer-cta">
                  <Link
                    to={`/trip-planner?interest=${encodeURIComponent(activeCategoryModal.title)}`}
                    className="btn-primary modal-plan-btn"
                    onClick={() => setActiveCategoryModal(null)}
                  >
                    <Compass size={16} aria-hidden="true" />
                    <span>Build {activeCategoryModal.title} Itinerary</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    className="btn-outline"
                    onClick={(e) =>
                      handleShareExperience(
                        activeCategoryModal,
                        `/experiences/${activeCategoryModal.id}`,
                        e
                      )
                    }
                  >
                    <Share2 size={15} aria-hidden="true" />
                    <span>{copiedId === activeCategoryModal.id ? 'Link Copied!' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Experiences;
