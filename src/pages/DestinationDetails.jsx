import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Heart,
  Calendar,
  Star,
  Clock,
  Plane,
  Train,
  Utensils,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Info,
  Share2,
  Compass,
  Sun,
  ShieldCheck,
  ChevronDown,
  Navigation,
  Scale,
  Check,
  ExternalLink,
  Car,
  Ticket
} from 'lucide-react';
import { getDestinationBySlug, destinationsData } from '../data/destinationsData';
import { getDestinationExtras } from '../data/destinationExtrasData';
import { experienceCategories } from '../data/experiencesData';
import { getFullStateExplorationData } from '../data/stateExplorationData';
import { useSaved } from '../context/SavedContext';
import { useCompare } from '../context/CompareContext';
import { recordRecentlyViewed } from '../utils/discoveryStorage';
import DestinationCard from '../components/DestinationCard';
import './DestinationDetails.css';

const SECTION_NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'best-time', label: 'Best Time to Visit' },
  { id: 'how-to-reach', label: 'How to Reach' },
  { id: 'nearby-places', label: 'Nearby Places' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'travel-packages', label: 'Travel Packages' }
];

const normalizePhotoKey = (url = '') => url.split('?')[0];

const DestinationDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { toggleSave, isSaved } = useSaved();
  const { toggleCompare, isCompared } = useCompare();

  const destination = getDestinationBySlug(slug);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');
  const [copiedLink, setCopiedLink] = useState(false);

  const saved = destination ? isSaved(destination.id || destination.slug) : false;
  const compared = destination ? isCompared(destination.slug || destination.id) : false;
  const extras = useMemo(() => (destination ? getDestinationExtras(destination) : null), [destination]);

  const relatedExperiences = useMemo(() => {
    if (!extras?.experienceCategories) return [];
    return extras.experienceCategories
      .map((id) => experienceCategories.find((c) => c.id === id))
      .filter(Boolean);
  }, [extras]);

  const statePackages = useMemo(() => {
    if (!destination?.stateSlug) return [];
    const stateData = getFullStateExplorationData(destination.stateSlug);
    return (stateData?.packages || []).slice(0, 3);
  }, [destination]);

  const relatedDestinations = useMemo(() => {
    if (!destination) return [];
    const sameArea = destinationsData.filter(
      (d) =>
        d.id !== destination.id &&
        (d.stateSlug === destination.stateSlug || d.region === destination.region)
    );
    if (sameArea.length >= 3) return sameArea.slice(0, 3);
    const others = destinationsData.filter(
      (d) => d.id !== destination.id && !sameArea.some((s) => s.id === d.id)
    );
    return [...sameArea, ...others].slice(0, 3);
  }, [destination]);

  const visibleNavItems = useMemo(
    () =>
      SECTION_NAV_ITEMS.filter(
        (item) => item.id !== 'travel-packages' || statePackages.length > 0
      ),
    [statePackages.length]
  );

  // Build deduplicated interactive gallery photos starting with heroImage
  const galleryPhotos = useMemo(() => {
    if (!destination) return [];
    const candidates = [destination.heroImage, ...(destination.gallery || [])].filter(Boolean);
    const seen = new Set();
    return candidates.filter((url) => {
      const key = normalizePhotoKey(url);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [destination]);

  // Reset scroll, title, image switcher, and record into Smart Discovery history
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIdx(0);
    setActiveSection('overview');
    if (destination) {
      document.title = `${destination.name}, ${destination.state} | TravelBharat`;
      recordRecentlyViewed(destination);
    }
  }, [slug, destination]);

  // Track visible section for sticky sub-navigation
  useEffect(() => {
    if (!destination) return undefined;
    const targets = SECTION_NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-170px 0px -55% 0px',
        threshold: [0.05, 0.25]
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [destination, slug]);

  if (!destination) {
    return (
      <div className="dest-not-found container" style={{ padding: '140px 24px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.4rem', marginBottom: '14px' }}>
          Destination Not Found
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
          We could not find an exploration guide matching &ldquo;{slug}&rdquo;.
        </p>
        <Link to="/destinations" className="btn-primary">
          Explore All Destinations
        </Link>
      </div>
    );
  }

  const scrollToSectionId = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${destination.name} – TravelBharat`,
          text: destination.tagline,
          url: window.location.href
        })
        .catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleAddToTrip = () => {
    if (!saved) {
      toggleSave(destination);
    }
    navigate(
      `/trip-planner?dest=${encodeURIComponent(destination.name)}&state=${encodeURIComponent(destination.state)}`
    );
  };

  const currentHeroPhoto = galleryPhotos[activeImageIdx] || destination.heroImage;
  const locationLabel = destination.city
    ? `${destination.city}, ${destination.state}`
    : destination.state;

  // Match nearby place thumbnail cleanly from existing state/destination photos if available
  const resolveNearbyThumbnail = (place, index) => {
    const placeLower = place.name.toLowerCase();
    const matchedDest = destinationsData.find(
      (d) =>
        d.name.toLowerCase().includes(placeLower) ||
        placeLower.includes(d.name.toLowerCase()) ||
        (place.stateSlug && d.stateSlug === place.stateSlug)
    );
    if (matchedDest?.heroImage) return matchedDest.heroImage;
    return galleryPhotos[index % galleryPhotos.length] || destination.heroImage;
  };

  return (
    <div className="destination-details-page">
      {/* =========================================================================
          A. HERO SECTION WITH INTERACTIVE PHOTO SWITCHER
          ========================================================================= */}
      <section className="dest-hero-editorial">
        <div className="hero-editorial-media">
          <img
            key={currentHeroPhoto}
            src={currentHeroPhoto}
            alt={`${destination.name} landscape view`}
            className="hero-editorial-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
            }}
          />
          <div className="hero-editorial-gradient-scrim" />
        </div>

        <div className="container hero-editorial-shell">
          <div className="hero-editorial-content">
            {/* Breadcrumb Navigation */}
            <nav className="editorial-breadcrumb" aria-label="Breadcrumb">
              <Link to="/" className="bread-crumb-link">Home</Link>
              <ChevronRight size={12} aria-hidden="true" />
              <Link to="/destinations" className="bread-crumb-link">Destinations</Link>
              <ChevronRight size={12} aria-hidden="true" />
              <Link to={`/destinations/state/${destination.stateSlug}`} className="bread-crumb-link">
                {destination.state}
              </Link>
              <ChevronRight size={12} aria-hidden="true" />
              <span className="bread-crumb-active">{destination.name}</span>
            </nav>

            {/* Category & Region Badges */}
            <div className="hero-editorial-badges">
              <span className="badge-editorial-category">{destination.category}</span>
              <span className="badge-editorial-region">{destination.region}</span>
              <div className="badge-editorial-rating">
                <Star size={13} className="editorial-star-icon" aria-hidden="true" />
                <span className="star-score">{destination.rating || 4.8}</span>
                <span className="star-reviews">
                  ({(destination.reviewsCount || 4200).toLocaleString()} reviews)
                </span>
              </div>
            </div>

            <motion.h1
              className="hero-editorial-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              {destination.name}
            </motion.h1>

            <div className="hero-editorial-location">
              <MapPin size={17} className="pin-highlight" aria-hidden="true" />
              <span>{locationLabel}, India</span>
            </div>

            <p className="hero-editorial-intro">{destination.tagline}</p>

            {/* Action CTAs */}
            <div className="hero-editorial-actions">
              <button
                type="button"
                className="btn-primary hero-btn-main"
                onClick={() => scrollToSectionId('highlights')}
              >
                <span>Explore Highlights</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn-outline-white hero-btn-sub"
                onClick={handleAddToTrip}
              >
                <Calendar size={15} aria-hidden="true" />
                <span>Plan Your Trip</span>
              </button>

              <button
                type="button"
                className={`hero-btn-utility ${compared ? 'is-active' : ''}`}
                onClick={() => toggleCompare(destination)}
                aria-label={compared ? 'Remove from comparison' : 'Compare destination'}
              >
                {compared ? <Check size={15} aria-hidden="true" /> : <Scale size={15} aria-hidden="true" />}
                <span>{compared ? 'Comparing' : 'Compare'}</span>
              </button>

              <button
                type="button"
                className={`hero-btn-icon ${saved ? 'saved' : ''}`}
                onClick={() => toggleSave(destination)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                title={saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
              >
                <Heart
                  size={18}
                  fill={saved ? '#E65B32' : 'none'}
                  color={saved ? '#E65B32' : '#FFFFFF'}
                />
              </button>

              <button
                type="button"
                className="hero-btn-icon hero-btn-share"
                onClick={handleShare}
                aria-label="Share destination"
                title="Share destination"
              >
                <Share2 size={17} />
                {copiedLink && <span className="copied-tooltip">Link copied!</span>}
              </button>
            </div>
          </div>

          {/* Interactive Hero Gallery Switcher */}
          {galleryPhotos.length > 1 && (
            <div className="hero-gallery-switcher" aria-label="Switch destination cover photograph">
              <span className="hero-gallery-count">
                Photo {activeImageIdx + 1} / {galleryPhotos.length}
              </span>
              <div className="hero-gallery-thumbs">
                {galleryPhotos.map((imgUrl, idx) => (
                  <button
                    type="button"
                    key={imgUrl}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`hero-thumb-btn ${idx === activeImageIdx ? 'active' : ''}`}
                    aria-label={`View photo ${idx + 1} of ${destination.name}`}
                    aria-pressed={idx === activeImageIdx}
                  >
                    <img src={imgUrl} alt={`${destination.name} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          B. 4 QUICK INFORMATION CARDS BELOW HERO
          ========================================================================= */}
      <section className="dest-quick-info-band" aria-label="Quick destination information">
        <div className="container">
          <div className="quick-info-grid-4">
            <article className="quick-info-card">
              <div className="quick-info-icon">
                <Calendar size={20} aria-hidden="true" />
              </div>
              <div className="quick-info-text">
                <span className="quick-info-label">Best Time to Visit</span>
                <strong className="quick-info-value">
                  {destination.bestTimeToVisit || 'Year-round'}
                </strong>
              </div>
            </article>

            <article className="quick-info-card">
              <div className="quick-info-icon">
                <Clock size={20} aria-hidden="true" />
              </div>
              <div className="quick-info-text">
                <span className="quick-info-label">Recommended Duration</span>
                <strong className="quick-info-value">
                  {destination.idealDuration || '2 - 4 Days'}
                </strong>
              </div>
            </article>

            <article className="quick-info-card">
              <div className="quick-info-icon">
                <Plane size={20} aria-hidden="true" />
              </div>
              <div className="quick-info-text">
                <span className="quick-info-label">Nearest Airport</span>
                <strong className="quick-info-value">
                  {destination.nearestAirport || 'Regional Airport Nearby'}
                </strong>
              </div>
            </article>

            <article className="quick-info-card">
              <div className="quick-info-icon">
                <MapPin size={20} aria-hidden="true" />
              </div>
              <div className="quick-info-text">
                <span className="quick-info-label">Location</span>
                <strong className="quick-info-value">
                  {locationLabel} ({destination.region})
                </strong>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          C. STICKY SECTION NAVIGATION BAR
          ========================================================================= */}
      <nav className="dest-sticky-subnav" aria-label="Destination sections">
        <div className="container dest-subnav-inner">
          <div className="dest-subnav-links">
            {visibleNavItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollToSectionId(item.id)}
                className={`dest-subnav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="dest-subnav-cta"
            onClick={handleAddToTrip}
          >
            <Calendar size={14} aria-hidden="true" />
            <span>Add to Plan</span>
          </button>
        </div>
      </nav>

      {/* =========================================================================
          D. DESTINATION OVERVIEW & HISTORY + GALLERY SHOWCASE
          ========================================================================= */}
      <section id="overview" className="dest-editorial-story section-padding bg-warm-ivory">
        <div className="container">
          <div className="story-split-layout">
            <div className="story-main-col">
              <span className="section-eyebrow">Destination Overview</span>
              <h2 className="story-heading">About {destination.name}</h2>

              <p className="story-lead-paragraph">{destination.overview}</p>

              {destination.history && (
                <div className="story-history-block">
                  <h3 className="story-subheading">Heritage &amp; Story</h3>
                  <p>{destination.history}</p>
                </div>
              )}

              {destination.culturalSignificance && (
                <blockquote className="editorial-quote-box">
                  <p>&ldquo;{destination.culturalSignificance}&rdquo;</p>
                  <cite>Cultural Heritage Note</cite>
                </blockquote>
              )}
            </div>

            {/* Right Showcase Column with Interactive Gallery Frame */}
            <aside className="story-aside-col">
              <div className="destination-vital-card">
                <div className="vital-image-wrapper">
                  <img
                    src={currentHeroPhoto}
                    alt={`${destination.name} gallery highlight`}
                    className="vital-image"
                  />
                  <div className="vital-badge">
                    <ShieldCheck size={14} aria-hidden="true" />
                    <span>{destination.category}</span>
                  </div>
                </div>

                {galleryPhotos.length > 1 && (
                  <div className="vital-thumb-row">
                    {galleryPhotos.map((imgUrl, idx) => (
                      <button
                        type="button"
                        key={imgUrl}
                        onClick={() => setActiveImageIdx(idx)}
                        className={`vital-mini-thumb ${idx === activeImageIdx ? 'active' : ''}`}
                        aria-label={`Select gallery image ${idx + 1}`}
                      >
                        <img src={imgUrl} alt={`${destination.name} view ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}

                <div className="vital-details-body">
                  <h3 className="vital-title">Destination Snapshot</h3>
                  <div className="vital-metric-row">
                    <span className="vital-key">Location</span>
                    <span className="vital-val">{locationLabel}</span>
                  </div>
                  <div className="vital-metric-row">
                    <span className="vital-key">Region</span>
                    <span className="vital-val">{destination.region}</span>
                  </div>
                  {extras?.indicativeDailyBudgetInr && (
                    <div className="vital-metric-row">
                      <span className="vital-key">Indicative Daily Spend</span>
                      <span className="vital-val">{extras.indicativeDailyBudgetInr}</span>
                    </div>
                  )}
                  <div className="vital-metric-row">
                    <span className="vital-key">State Guide</span>
                    <Link to={`/destinations/state/${destination.stateSlug}`} className="vital-link">
                      Explore {destination.state} <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>

                  <button
                    type="button"
                    className="btn-primary full-width-btn"
                    onClick={handleAddToTrip}
                  >
                    <Calendar size={15} aria-hidden="true" />
                    <span>Plan Trip to {destination.name}</span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =========================================================================
          KEY HIGHLIGHTS & ATTRACTIONS
          ========================================================================= */}
      {destination.keyAttractions && destination.keyAttractions.length > 0 && (
        <section id="highlights" className="dest-attractions-section section-padding bg-surface-white">
          <div className="container">
            <div className="section-header text-left">
              <span className="section-eyebrow">Must-See Highlights</span>
              <h2 className="section-title">Signature Landmarks in {destination.name}</h2>
              <p className="section-description">
                Iconic monuments, viewpoints, and heritage precincts to anchor your itinerary.
              </p>
            </div>

            <div className="attractions-editorial-grid">
              {destination.keyAttractions.map((attr, idx) => (
                <article key={attr.title} className="attraction-editorial-card">
                  <div className="attr-ordinal-badge">0{idx + 1}</div>
                  <div className="attr-content">
                    <h3 className="attr-title">{attr.title}</h3>
                    <p className="attr-desc">{attr.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          E. TRAVEL INFORMATION (BEST TIME TO VISIT & HOW TO REACH)
          ========================================================================= */}
      <section className="dest-logistics-section section-padding bg-warm-ivory">
        <div className="container">
          <div className="section-header text-left">
            <span className="section-eyebrow">Essential Travel Guide</span>
            <h2 className="section-title">When to Visit &amp; How to Reach</h2>
            <p className="section-description">
              Seasonal planning, air &amp; rail connectivity, local transfers, and on-ground visitor advice.
            </p>
          </div>

          <div className="travel-info-two-tier">
            {/* Anchor 1: Best Time to Visit */}
            <article id="best-time" className="travel-season-feature-card">
              <div className="travel-feature-header">
                <div className="info-card-header-icon">
                  <Sun size={22} aria-hidden="true" />
                </div>
                <div>
                  <span className="travel-card-tag">Seasonal Guide</span>
                  <h3 className="info-card-title">Best Time to Visit {destination.name}</h3>
                </div>
              </div>

              <div className="season-window-pill">
                <Calendar size={16} aria-hidden="true" />
                <span>Recommended Months: <strong>{destination.bestTimeToVisit}</strong></span>
              </div>

              <p className="info-card-text">
                Plan your visit between <strong>{destination.bestTimeToVisit}</strong> for the most comfortable outdoor sightseeing and clear regional conditions in {destination.state}.
              </p>

              <div className="info-card-highlight">
                <Clock size={15} aria-hidden="true" />
                <span>Suggested Trip Length: <strong>{destination.idealDuration}</strong></span>
              </div>
            </article>

            {/* Anchor 2: How to Reach & Visitor Notes */}
            <div id="how-to-reach" className="travel-reach-tips-stack">
              <article className="editorial-info-card">
                <div className="travel-feature-header">
                  <div className="info-card-header-icon">
                    <Navigation size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="travel-card-tag">Connectivity</span>
                    <h3 className="info-card-title">How to Reach &amp; Local Transport</h3>
                  </div>
                </div>

                <ul className="info-connectivity-list">
                  <li>
                    <Plane size={16} aria-hidden="true" />
                    <span><strong>By Air:</strong> {destination.nearestAirport || 'Accessible via nearest state airport'}</span>
                  </li>
                  <li>
                    <Train size={16} aria-hidden="true" />
                    <span><strong>By Rail:</strong> {destination.nearestRailway || 'Connected via broad-gauge Indian Railways hub'}</span>
                  </li>
                  <li>
                    <Car size={16} aria-hidden="true" />
                    <span>
                      <strong>Local Transport:</strong> Pre-paid airport/station taxis, app-based cabs, and state buses connect major heritage zones and hotels.
                    </span>
                  </li>
                </ul>
              </article>

              <article className="editorial-info-card tips-card">
                <div className="travel-feature-header">
                  <div className="info-card-header-icon">
                    <Info size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="travel-card-tag">Before You Go</span>
                    <h3 className="info-card-title">Visitor Notes &amp; Travel Tips</h3>
                  </div>
                </div>

                <ul className="info-tips-bullets">
                  {(destination.travelTips || []).map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>

                <div className="info-card-highlight helpline-callout">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>24x7 Incredible India Helpline: <strong>1363 (Toll Free)</strong></span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          F. NEARBY PLACES & INTERACTIVE LOCATION MAP
          ========================================================================= */}
      <section id="nearby-places" className="dest-nearby-map-section section-padding bg-surface-white">
        <div className="container">
          <div className="nearby-map-split">
            {/* Left: Nearby Attractions & Distances */}
            <div className="nearby-places-col">
              <div className="section-header text-left" style={{ marginBottom: '22px' }}>
                <span className="section-eyebrow">Surrounding Attractions</span>
                <h2 className="section-title">Nearby Places &amp; Distances</h2>
                <p className="section-description">
                  Notable excursions near {destination.name} with road distances and directions.
                </p>
              </div>

              {extras?.nearbyPlaces?.length > 0 ? (
                <div className="nearby-places-list">
                  {extras.nearbyPlaces.map((place, idx) => {
                    const directionsHref = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
                      `${place.name}, ${destination.state}, India`
                    )}`;
                    return (
                      <article key={place.name} className="nearby-place-card">
                        <div className="nearby-place-thumb">
                          <img
                            src={resolveNearbyThumbnail(place, idx)}
                            alt={place.name}
                            loading="lazy"
                          />
                        </div>
                        <div className="nearby-place-body">
                          <div className="nearby-place-top">
                            <h3>{place.name}</h3>
                            {place.distance && (
                              <span className="nearby-distance-badge">{place.distance}</span>
                            )}
                          </div>
                          <p>{place.desc}</p>
                          <a
                            href={directionsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nearby-directions-link"
                          >
                            <Navigation size={13} aria-hidden="true" />
                            <span>Directions</span>
                            <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="nearby-place-fallback">
                  <p>
                    Explore the {destination.state} regional guide for nearby heritage sites and scenic day excursions.
                  </p>
                </div>
              )}
            </div>

            {/* Right: Responsive Map */}
            <div className="location-map-col">
              <div className="location-map-card">
                <div className="location-map-header">
                  <div>
                    <span className="map-card-eyebrow">Location Map</span>
                    <h3>{locationLabel}</h3>
                  </div>
                  {extras?.lat && extras?.lng && (
                    <a
                      href={`https://www.openstreetmap.org/?mlat=${extras.lat}&mlon=${extras.lng}#map=12/${extras.lat}/${extras.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="map-external-link"
                    >
                      <span>Open Full Map</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>

                {extras?.lat && extras?.lng ? (
                  <div className="osm-embed-wrap">
                    <iframe
                      title={`Interactive map of ${destination.name}`}
                      src={`https://www.openstreetmap.org/export/embed.html?bbox=${extras.lng - 0.08}%2C${extras.lat - 0.06}%2C${extras.lng + 0.08}%2C${extras.lat + 0.06}&layer=mapnik&marker=${extras.lat}%2C${extras.lng}`}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="osm-fallback-box">
                    <MapPin size={24} aria-hidden="true" />
                    <p>
                      Region: <strong>{destination.region}</strong> • State: <strong>{destination.state}</strong>
                    </p>
                  </div>
                )}

                <div className="map-transit-summary">
                  <div>
                    <strong>Nearest Airport:</strong> {destination.nearestAirport}
                  </div>
                  <div>
                    <strong>Nearest Railhead:</strong> {destination.nearestRailway}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          G. EXPERIENCES (IMAGE THEME CARDS + ACTIVITIES & LOCAL CUISINE)
          ========================================================================= */}
      <section id="experiences" className="dest-experiences-section section-padding bg-warm-ivory">
        <div className="container">
          <div className="section-header text-left">
            <span className="section-eyebrow">Immersive Travel</span>
            <h2 className="section-title">Experiences &amp; Local Culture</h2>
            <p className="section-description">
              Signature activities, culinary traditions, and cultural trails unique to {destination.name}.
            </p>
          </div>

          {relatedExperiences.length > 0 && (
            <div className="exp-visual-cards-grid">
              {relatedExperiences.map((exp) => (
                <Link key={exp.id} to={`/experiences/${exp.id}`} className="exp-visual-card">
                  <div className="exp-visual-img-wrap">
                    <img src={exp.image} alt={exp.title} loading="lazy" />
                    <div className="exp-visual-scrim" />
                    <span className="exp-visual-region">{exp.region}</span>
                  </div>
                  <div className="exp-visual-body">
                    <span className="exp-visual-sub">{exp.subtitle}</span>
                    <h3>{exp.title}</h3>
                    <p>{exp.desc}</p>
                    <span className="exp-visual-cta">
                      Explore Experience <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="experiences-split-grid">
            <div className="exp-panel-card">
              <div className="exp-panel-head">
                <Compass size={19} aria-hidden="true" />
                <h3>Things to Experience</h3>
              </div>
              <div className="experiences-list">
                {destination.thingsToExperience?.map((item, i) => (
                  <div key={i} className="experience-item-row">
                    <div className="exp-check-circle">
                      <CheckCircle2 size={16} aria-hidden="true" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="exp-panel-card">
              <div className="exp-panel-head">
                <Utensils size={19} aria-hidden="true" />
                <h3>Food &amp; Local Cuisine</h3>
              </div>
              <div className="cuisine-pills-wrap">
                {destination.localCuisine?.map((dish, i) => (
                  <div key={i} className="cuisine-pill-item">
                    <div className="dish-icon-box">
                      <Utensils size={14} aria-hidden="true" />
                    </div>
                    <span className="dish-name">{dish}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          H. CURATED TRAVEL PACKAGES FOR THIS DESTINATION / STATE
          ========================================================================= */}
      {statePackages.length > 0 && (
        <section id="travel-packages" className="dest-packages-section section-padding bg-surface-white">
          <div className="container">
            <div className="dest-packages-header-row">
              <div className="section-header text-left" style={{ marginBottom: 0 }}>
                <span className="section-eyebrow">Curated Itineraries</span>
                <h2 className="section-title">Suggested {destination.state} Travel Packages</h2>
                <p className="section-description">
                  Ready-to-customize journeys featuring {destination.name} and surrounding {destination.state} circuits.
                </p>
              </div>
              <Link
                to={`/destinations/state/${destination.stateSlug}#packages`}
                className="btn-outline packages-all-link"
              >
                <span>All {destination.state} Packages</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="dest-packages-grid">
              {statePackages.map((pkg) => (
                <article key={pkg.id} className="dest-package-card">
                  <div className="dest-pkg-media">
                    <img src={pkg.image} alt={pkg.title} loading="lazy" />
                    {pkg.category && (
                      <span className="dest-pkg-badge">{pkg.category}</span>
                    )}
                    <div className="dest-pkg-duration">
                      <Clock size={12} aria-hidden="true" />
                      <span>{pkg.duration}</span>
                    </div>
                  </div>

                  <div className="dest-pkg-body">
                    <div className="dest-pkg-meta-top">
                      <div className="dest-pkg-rating">
                        <Star size={13} className="editorial-star-icon" aria-hidden="true" />
                        <span>{pkg.rating || 4.8}</span>
                        {pkg.reviews && <small>({pkg.reviews})</small>}
                      </div>
                      <span className="dest-pkg-price">{pkg.price}</span>
                    </div>

                    <h3 className="dest-pkg-title">{pkg.title}</h3>
                    <p className="dest-pkg-desc">{pkg.desc}</p>

                    {pkg.highlights && pkg.highlights.length > 0 && (
                      <ul className="dest-pkg-highlights">
                        {pkg.highlights.slice(0, 4).map((hl) => (
                          <li key={hl}>
                            <Check size={13} aria-hidden="true" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="dest-pkg-actions">
                      <Link
                        to={`/destinations/state/${destination.stateSlug}#packages`}
                        className="btn-primary dest-pkg-cta"
                      >
                        <Ticket size={15} aria-hidden="true" />
                        <span>View Package</span>
                      </Link>
                      <button
                        type="button"
                        className="dest-pkg-custom-btn"
                        onClick={handleAddToTrip}
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SMART DISCOVERY: RELATED DESTINATIONS
          ========================================================================= */}
      {relatedDestinations.length > 0 && (
        <section className="dest-related-section section-padding bg-warm-ivory">
          <div className="container">
            <div className="section-header text-left">
              <span className="section-eyebrow">
                <Sparkles size={13} aria-hidden="true" /> Continue Exploring
              </span>
              <h2 className="section-title">
                More Destinations in {destination.region}
              </h2>
              <p className="section-description">
                Pair {destination.name} with nearby cultural icons and landscapes.
              </p>
            </div>

            <div className="destinations-grid-3">
              {relatedDestinations.map((rel) => (
                <DestinationCard key={rel.id} destination={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default DestinationDetails;
