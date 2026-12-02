import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Calendar,
  BookOpen,
  Heart,
  Clock,
  Star,
  Check,
  MapPin,
  Sun,
  Snowflake,
  CloudRain,
  ShieldCheck
} from 'lucide-react';
import CinematicHero from '../components/CinematicHero';
import IndiaExplorerMap from '../components/IndiaExplorerMap';
import DestinationCard from '../components/DestinationCard';
import ContactSection from '../components/ContactSection';
import { regionsData } from '../data/regionsData';
import { destinationsData } from '../data/destinationsData';
import { stateExplorationDetails } from '../data/stateExplorationData';
import { cultureData } from '../data/cultureData';
import { travelGuideData } from '../data/travelGuideData';
import { useSaved } from '../context/SavedContext';
import './Home.css';

const REGION_CARD_CONFIG = [
  {
    id: 'north-india',
    displayName: 'North India',
    featuredStates: 'Rajasthan, Delhi, Himachal Pradesh, Uttarakhand'
  },
  {
    id: 'south-india',
    displayName: 'South India',
    featuredStates: 'Tamil Nadu, Kerala, Karnataka, Andhra Pradesh'
  },
  {
    id: 'east-india',
    displayName: 'East India',
    featuredStates: 'West Bengal, Odisha, Bihar, Jharkhand'
  },
  {
    id: 'west-india',
    displayName: 'West India',
    featuredStates: 'Goa, Gujarat, Maharashtra'
  },
  {
    id: 'north-east-india',
    displayName: 'Northeast India',
    featuredStates: 'Assam, Meghalaya, Sikkim, Arunachal Pradesh'
  }
];

const CATEGORY_FILTERS = [
  { label: 'All Destinations', value: 'All' },
  { label: 'Heritage', value: 'Heritage' },
  { label: 'Nature', value: 'Nature' },
  { label: 'Beaches', value: 'Beach' },
  { label: 'Adventure', value: 'Adventure' },
  { label: 'Spiritual', value: 'Spiritual' }
];

const FEATURED_PACKAGES = [
  {
    stateSlug: 'rajasthan',
    stateName: 'Rajasthan',
    pkg: stateExplorationDetails['rajasthan']?.packages?.[0]
  },
  {
    stateSlug: 'kerala',
    stateName: 'Kerala',
    pkg: stateExplorationDetails['kerala']?.packages?.[0]
  },
  {
    stateSlug: 'tamil-nadu',
    stateName: 'Tamil Nadu',
    pkg: stateExplorationDetails['tamil-nadu']?.packages?.[0]
  }
].filter((item) => Boolean(item.pkg));

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
};

const getSeasonBadgeIcon = (seasonTitle = '') => {
  const lower = seasonTitle.toLowerCase();
  if (lower.includes('winter')) return <Snowflake size={16} />;
  if (lower.includes('summer')) return <Sun size={16} />;
  return <CloudRain size={16} />;
};

/**
 * Redesigned TravelBharat Homepage
 * 1. Original Full-Screen Cinematic Destination Slider Hero
 * 2. Explore India by Region (5 curated regional cards)
 * 3. Interactive India Map (State by State)
 * 4. Places to Start With (Filterable destination discovery grid)
 * 5. Suggested Travel Packages
 * 6. Culture & Experiences
 * 7. Seasons in India, Travel Tips & Trip Planning Tools
 * 8. Contact & Tourist Assistance
 */
const Home = () => {
  const { savedItems } = useSaved();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Build 5 region cards from existing regionsData + dynamic destination counts
  const regionCards = useMemo(() => {
    return REGION_CARD_CONFIG.map((cfg) => {
      const region = regionsData.find((r) => r.id === cfg.id);
      if (!region) return null;
      const destCount = destinationsData.filter(
        (d) => (d.region || '').toLowerCase() === region.name.toLowerCase()
      ).length;
      return {
        ...region,
        displayName: cfg.displayName,
        featuredStates: cfg.featuredStates,
        destCount,
        statesCount: region.states?.length || 0
      };
    }).filter(Boolean);
  }, []);

  // Filter destinations by category
  const filteredDestinations = useMemo(() => {
    const matches = destinationsData.filter((d) => {
      if (selectedCategory === 'All') return true;
      return (d.category || '').toLowerCase().includes(selectedCategory.toLowerCase());
    });
    return matches.slice(0, selectedCategory === 'All' ? 5 : 6);
  }, [selectedCategory]);

  // 6 Editorial Culture & Experiences cards composed from existing cultureData
  const culturalShowcase = useMemo(() => {
    const traditions = cultureData.livingTraditions || [];
    const trails = cultureData.heritageTrails || [];
    return [
      {
        id: 'festivals',
        theme: 'Indian Festivals',
        item: traditions.find((t) => t.id === 'tribal-folk-festivals'),
        route: '/culture-heritage#living-traditions'
      },
      {
        id: 'food',
        theme: 'Traditional Food',
        item: traditions.find((t) => t.id === 'culinary-traditions'),
        route: '/experiences'
      },
      {
        id: 'architecture',
        theme: 'Architecture',
        item: trails.find((t) => t.id === 'karnataka-hampi-trail'),
        route: '/culture-heritage#heritage-trails'
      },
      {
        id: 'crafts',
        theme: 'Arts & Crafts',
        item: traditions.find((t) => t.id === 'handloom-cooperatives'),
        route: '/culture-heritage#living-traditions'
      },
      {
        id: 'local',
        theme: 'Local Experiences',
        item: traditions.find((t) => t.id === 'ganga-aarti'),
        route: '/experiences'
      },
      {
        id: 'heritage',
        theme: 'Heritage Destinations',
        item: trails.find((t) => t.id === 'rajasthan-royal-heritage-trail'),
        route: '/destinations?category=Heritage'
      }
    ].filter((c) => Boolean(c.item));
  }, []);

  const seasonsList = travelGuideData.seasonsAndClimate || [];
  const quickTips = (travelGuideData.travelTipsAndInspiration || []).slice(0, 3);

  return (
    <div className="home-page clean-cinematic-home">
      {/* 1. FULL-BLEED CINEMATIC HERO WITH WORKING SEARCH */}
      <CinematicHero />

      {/* 2. EXPLORE INDIA BY REGION (5 PREMIUM REGION CARDS) */}
      <section className="home-regions-section" id="explore-regions" aria-labelledby="regions-heading">
        <div className="container">
          <motion.div className="home-rec-header" {...revealProps}>
            <div>
              <span className="section-eyebrow">Explore India by Region</span>
              <h2 id="regions-heading" className="section-title">
                Every Region Has a Story
              </h2>
              <p className="home-rec-subtitle">
                Discover the incredible diversity of India, one region at a time.
              </p>
            </div>
            <Link to="/destinations?tab=states" className="btn-outline">
              <span>All 36 States &amp; UTs</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <div className="regions-bento-grid">
            {regionCards.map((region, idx) => (
              <motion.div
                key={region.id}
                className={`region-editorial-card ${idx < 2 ? 'is-featured' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={`/destinations?region=${encodeURIComponent(region.name)}`}
                  className="region-card-link"
                  aria-label={`Explore ${region.displayName}`}
                >
                  <img
                    src={region.heroImage}
                    alt={`${region.displayName} landscape`}
                    className="region-card-img"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                    }}
                  />
                  <div className="region-card-scrim" />

                  <div className="region-card-top">
                    <span className="region-count-pill">
                      {region.destCount > 0
                        ? `${region.destCount} Featured Destinations • ${region.statesCount} States & UTs`
                        : `${region.statesCount} States & UTs`}
                    </span>
                  </div>

                  <div className="region-card-bottom">
                    <span className="region-states-line">{region.featuredStates}</span>
                    <h3 className="region-card-title">{region.displayName}</h3>
                    <p className="region-card-tagline">{region.tagline}</p>
                    <span className="region-card-cta">
                      <span>Explore Region</span>
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE INDIA EXPLORER MAP */}
      <IndiaExplorerMap />

      {/* 4. PLACES TO START WITH (FILTERABLE DESTINATION DISCOVERY) */}
      <section className="home-recommendations-section" id="places-to-start" aria-labelledby="adventure-heading">
        <div className="container">
          <motion.div className="home-rec-header" {...revealProps}>
            <div>
              <span className="section-eyebrow">Places to Start With</span>
              <h2 id="adventure-heading" className="section-title">
                Find Your Next Adventure
              </h2>
              <p className="home-rec-subtitle">
                Filter across heritage monuments, tranquil waters, coastal escapes, and mountain valleys.
              </p>
            </div>
            <Link to="/destinations" className="btn-outline">
              <span>All Destinations &amp; Compare</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Working Category Filter Pills */}
          <div className="home-category-filters" role="tablist" aria-label="Filter destinations by category">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.value}
                className={`home-cat-pill ${selectedCategory === cat.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div
            className="destinations-grid-3 home-adventure-grid"
            data-count={filteredDestinations.length}
          >
            {filteredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SUGGESTED TRAVEL PACKAGES */}
      <section className="home-packages-section" id="suggested-packages" aria-labelledby="home-packages-heading">
        <div className="container">
          <motion.div className="home-rec-header" {...revealProps}>
            <div>
              <span className="section-eyebrow">Suggested Travel Packages</span>
              <h2 id="home-packages-heading" className="section-title">
                Curated Multi-Day Circuits
              </h2>
              <p className="home-rec-subtitle">
                Thoughtfully paced itineraries across Rajasthan, Kerala, and Tamil Nadu with indicative budgets.
              </p>
            </div>
            <Link to="/trip-planner" className="btn-primary">
              <Calendar size={15} />
              <span>Customize Your Trip</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <div className="home-packages-grid">
            {FEATURED_PACKAGES.map(({ stateSlug, stateName, pkg }, idx) => (
              <motion.article
                key={pkg.id}
                className="home-pkg-card card-hover"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="home-pkg-media img-zoom-container">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                    }}
                  />
                  <div className="home-pkg-scrim" />
                  <span className="home-pkg-state-pill">{stateName}</span>
                  <span className="home-pkg-duration-pill">
                    <Clock size={12} />
                    <span>{pkg.duration}</span>
                  </span>
                </div>

                <div className="home-pkg-body">
                  <div className="home-pkg-meta-row">
                    <span className="home-pkg-category">{pkg.category}</span>
                    {pkg.rating && (
                      <span className="home-pkg-rating">
                        <Star size={13} fill="#D9B77E" color="#B58F4E" />
                        <strong>{pkg.rating}</strong>
                        {pkg.reviews && <small>({pkg.reviews})</small>}
                      </span>
                    )}
                  </div>

                  <h3 className="home-pkg-title">{pkg.title}</h3>
                  <p className="home-pkg-desc">{pkg.desc}</p>

                  {pkg.highlights && (
                    <ul className="home-pkg-highlights">
                      {pkg.highlights.slice(0, 3).map((hl) => (
                        <li key={hl}>
                          <Check size={13} />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="home-pkg-footer">
                    {pkg.price && (
                      <div className="home-pkg-price">
                        <span className="price-lbl">Est. Budget</span>
                        <div className="price-row">
                          <strong>{pkg.price}</strong>
                          <span>/ person</span>
                        </div>
                      </div>
                    )}

                    <Link
                      to={`/destinations/state/${stateSlug}#packages`}
                      className="home-pkg-cta"
                    >
                      <span>View Package</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CULTURE & EXPERIENCES EDITORIAL SECTION */}
      <section className="home-culture-section" id="culture-experiences" aria-labelledby="culture-heading">
        <div className="container">
          <motion.div className="home-rec-header" {...revealProps}>
            <div>
              <span className="section-eyebrow">Culture &amp; Experiences</span>
              <h2 id="culture-heading" className="section-title">
                Living Traditions &amp; Heritage
              </h2>
              <p className="home-rec-subtitle">
                Festivals, regional kitchens, classical arts, craft guilds, and centuries-old architectural trails.
              </p>
            </div>
            <Link to="/culture-heritage" className="btn-outline">
              <span>Explore Culture &amp; Heritage</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          <div className="home-culture-grid">
            {culturalShowcase.map(({ id, theme, item, route }, idx) => (
              <motion.article
                key={id}
                className="home-culture-card card-hover"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.07 }}
              >
                <Link to={route} className="culture-card-link">
                  <div className="culture-card-media img-zoom-container">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                      }}
                    />
                    <div className="culture-card-scrim" />
                    <span className="culture-theme-pill">{theme}</span>
                  </div>
                  <div className="culture-card-content">
                    <span className="culture-loc-line">
                      <MapPin size={12} />
                      <span>{item.location || item.region}</span>
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.desc || item.intro}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SEASONS IN INDIA, TRAVEL TIPS & TRIP PLANNING */}
      <section className="home-planning-guide-section" id="travel-essentials-home" aria-labelledby="seasons-tips-heading">
        <div className="container">
          <motion.div className="home-rec-header" {...revealProps}>
            <div>
              <span className="section-eyebrow">Plan Smarter</span>
              <h2 id="seasons-tips-heading" className="section-title">
                Seasons in India &amp; Travel Tips
              </h2>
              <p className="home-rec-subtitle">
                Time your visit by regional climate, review practical field notes, and build your personal itinerary.
              </p>
            </div>
            <Link to="/travel-guide" className="btn-outline">
              <span>Full Travel Guide</span>
              <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Seasons in India */}
          <div className="home-seasons-grid">
            {seasonsList.map((s) => (
              <Link key={s.season} to="/travel-guide#seasons" className="home-season-card card-hover">
                <div className="season-top-row">
                  <span className="season-icon-pill">{getSeasonBadgeIcon(s.season)}</span>
                  <span className="season-title-txt">{s.season}</span>
                </div>
                <span className="season-verdict-txt">{s.verdict}</span>
                <p className="season-desc-txt">{s.desc}</p>
                <div className="season-regions-pills">
                  {s.recommendedRegions.slice(0, 3).map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          {/* Travel Tips Strip */}
          <div className="home-tips-grid">
            {quickTips.map((tip) => (
              <Link key={tip.id} to="/travel-guide" className="home-tip-card card-hover">
                <div className="tip-thumb-wrap img-zoom-container">
                  <img
                    src={tip.image}
                    alt={tip.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                    }}
                  />
                </div>
                <div className="tip-card-body">
                  <span className="tip-eyebrow">
                    <ShieldCheck size={12} />
                    <span>{tip.eyebrow}</span>
                  </span>
                  <h3>{tip.title}</h3>
                  <p>{tip.summary}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Trip Planning Tools Bar */}
          <div className="home-tools-bar">
            <Link to="/destinations" className="home-tool-link">
              <Compass size={19} className="tool-link-icon" />
              <div>
                <strong>Compare Destinations</strong>
                <span>Compare seasons, duration &amp; budget</span>
              </div>
              <ArrowRight size={15} />
            </Link>
            <Link to="/trip-planner" className="home-tool-link">
              <Calendar size={19} className="tool-link-icon" />
              <div>
                <strong>Trip Planner &amp; Budget</strong>
                <span>Build schedules, calculate costs &amp; checklist</span>
              </div>
              <ArrowRight size={15} />
            </Link>
            <Link to="/travel-guide#seasons" className="home-tool-link">
              <BookOpen size={19} className="tool-link-icon" />
              <div>
                <strong>Month-by-Month Guide</strong>
                <span>Seasonal weather &amp; travel advice</span>
              </div>
              <ArrowRight size={15} />
            </Link>
            <Link to="/wishlist" className="home-tool-link">
              <Heart size={19} className="tool-link-icon" />
              <div>
                <strong>Saved Wishlist ({savedItems.length})</strong>
                <span>Review your saved states &amp; places</span>
              </div>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. CONTACT US SECTION IMMEDIATELY ABOVE FOOTER */}
      <ContactSection />
    </div>
  );
};

export default Home;
