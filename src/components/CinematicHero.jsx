import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  Star, 
  Pause, 
  Play, 
  MapPin, 
  Compass,
  Sparkles
} from 'lucide-react';
import { featuredDestinations } from '../data/featuredDestinations';
import { useSaved } from '../context/SavedContext';
import './CinematicHero.css';

const AUTOPLAY_DURATION = 7000; // 7 seconds per slide

const CinematicHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  
  const timerRef = useRef(null);
  const progressIntervalRef = useRef(null);
  const heroRef = useRef(null);
  const navigate = useNavigate();
  const { toggleSave, isSaved } = useSaved();

  const total = featuredDestinations.length;
  const current = featuredDestinations[activeIndex];

  // Next Slide Handler
  const goToNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
    setProgress(0);
  }, [total]);

  // Prev Slide Handler
  const goToPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
    setProgress(0);
  }, [total]);

  // Jump to specific slide
  const goToSlide = (idx) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
    setProgress(0);
  };

  // Autoplay and progress bar timer
  useEffect(() => {
    if (isPaused) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const stepMs = 50;
    const increment = (stepMs / AUTOPLAY_DURATION) * 100;

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goToNext();
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPaused, goToNext]);

  // Mouse parallax effect (subtle tilt and shift)
  const handleMouseMove = (e) => {
    if (!heroRef.current || window.innerWidth < 1024) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: x * 20, y: y * 20 });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
    setIsPaused(false);
  };

  // Prepare upcoming cards (the next 4 destinations in queue)
  const upcomingCards = [];
  for (let i = 1; i <= 4; i++) {
    const cardIndex = (activeIndex + i) % total;
    upcomingCards.push({
      ...featuredDestinations[cardIndex],
      originalIndex: cardIndex,
      slot: i - 1
    });
  }

  // Handle bookmark click
  const handleBookmark = (e, item) => {
    e.stopPropagation();
    toggleSave({
      id: item.destinationSlug || item.id,
      slug: item.destinationSlug || item.id,
      stateSlug: item.stateSlug,
      name: item.destName || item.title,
      state: item.state,
      heroImage: item.cardImage,
      category: item.category,
      tagline: item.subtitle,
      rating: item.rating
    });
  };

  return (
    <section 
      className="cinematic-hero" 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
      aria-label="Cinematic Destination Showcase"
    >
      {/* 1. DYNAMIC CINEMATIC BACKGROUND WITH CROSSFADE & KEN BURNS */}
      <div className="hero-background-wrapper">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current.id}
            className="hero-bg-layer"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: 1, 
              scale: 1.0, 
              x: mouseOffset.x * -0.5, 
              y: mouseOffset.y * -0.5,
              transition: { 
                opacity: { duration: 0.9, ease: 'easeInOut' },
                scale: { duration: 6, ease: 'easeOut' },
                x: { duration: 0.2, ease: 'linear' },
                y: { duration: 0.2, ease: 'linear' }
              } 
            }}
            exit={{ 
              opacity: 0, 
              scale: 0.98, 
              transition: { duration: 0.8, ease: 'easeInOut' } 
            }}
            style={{ backgroundImage: `url(${current.bgImage})` }}
          />
        </AnimatePresence>

        {/* Multi-layer cinematic overlays for contrast and depth */}
        <div className="hero-scrim-left" />
        <div className="hero-scrim-bottom" />
        <div className="hero-scrim-vignette" />
      </div>

      {/* 2. VERTICAL PROGRESS TRACK (Far Left Edge) */}
      <div className="hero-vertical-track" aria-label="Slide Indicator">
        <div className="track-line">
          <div 
            className="track-fill" 
            style={{ 
              height: `${((activeIndex + 1) / total) * 100}%` 
            }} 
          />
        </div>
        <div className="track-nodes">
          {featuredDestinations.map((dest, idx) => (
            <button
              key={dest.id}
              className={`track-node-btn ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}: ${dest.title}`}
              title={`${dest.title} (${dest.state})`}
            >
              <span className="node-dot" />
              <span className="node-tooltip">{dest.title}</span>
            </button>
          ))}
        </div>
        <div className="track-number-current">
          <span>{current.index}</span>
        </div>
      </div>

      {/* 3. MAIN HERO CONTENT GRID */}
      <div className="hero-main-container">
        {/* LEFT COLUMN: Large Typography, Meta, Description & Controls */}
        <div className="hero-left-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="hero-text-motion-block"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {/* Category / Location Pill & Rating */}
              <div className="hero-eyebrow-row">
                <span className="hero-location-badge">
                  <MapPin size={13} className="hero-map-pin" />
                  <span>{current.subtitle}</span>
                </span>
                <div className="hero-rating-badge">
                  <Star size={13} className="star-icon" fill="#FBBF24" color="#FBBF24" />
                  <span className="rating-num">{current.rating}</span>
                  <span className="rating-count">({current.reviews} reviews)</span>
                </div>
              </div>

              {/* Huge Destination Title */}
              <h1 className="hero-dest-title">
                {current.destName || current.title}
              </h1>

              {/* Description */}
              <p className="hero-dest-desc">
                {current.description}
              </p>

              {/* Key Highlight Pills */}
              <div className="hero-highlights-chips">
                {current.highlights.map((h, i) => (
                  <span key={i} className="highlight-chip">
                    <span>{h}</span>
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="hero-action-buttons">
                <Link to={current.route} className="hero-explore-btn">
                  <span>Explore {current.destName || current.title}</span>
                  <ArrowRight size={16} />
                </Link>

                <Link to={current.directDestRoute} className="hero-secondary-dest-btn">
                  <span>Highlights</span>
                </Link>

                <Link to="/destinations" className="hero-view-states-btn" title="Browse all 28 States & 8 Union Territories">
                  <Compass size={15} className="states-icon" />
                  <span>All States</span>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Navigation & Autoplay Controls Bar */}
          <div className="hero-controls-bar">
            {/* Prev / Next Circular Buttons */}
            <div className="hero-nav-arrows">
              <button 
                className="nav-arrow-btn" 
                onClick={goToPrev}
                aria-label="Previous Destination"
                title="Previous Destination"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                className="nav-arrow-btn" 
                onClick={goToNext}
                aria-label="Next Destination"
                title="Next Destination"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Pagination Counter */}
            <div className="hero-pagination-counter">
              <span className="active-num">{current.index}</span>
              <span className="slash-sep">/</span>
              <span className="total-num">{total < 10 ? `0${total}` : total}</span>
            </div>

            {/* Autoplay Pause / Play & Progress Line */}
            <div className="hero-autoplay-widget">
              <button 
                className="autoplay-toggle-btn" 
                onClick={() => setIsPaused(!isPaused)}
                aria-label={isPaused ? 'Resume Autoplay' : 'Pause Autoplay'}
                title={isPaused ? 'Resume Autoplay' : 'Pause Autoplay'}
              >
                {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
              </button>
              <div className="autoplay-progress-track">
                <div 
                  className="autoplay-progress-bar" 
                  style={{ width: `${progress}%` }} 
                />
              </div>
              <span className="autoplay-status-text">
                {isPaused ? 'PAUSED' : 'AUTO'}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Vertical Destination Cards Tray */}
        <div className="hero-right-cards-area">
          <div 
            className="hero-cards-deck"
            style={{
              transform: `translate3d(${mouseOffset.x * 0.4}px, ${mouseOffset.y * 0.4}px, 0)`
            }}
          >
            {upcomingCards.map((card, idx) => {
              const cardSaved = isSaved(card.destinationSlug || card.id);

              return (
                <motion.div
                  key={card.id}
                  layout
                  className={`hero-vertical-card card-slot-${idx}`}
                  onClick={() => goToSlide(card.originalIndex)}
                  whileHover={{ 
                    y: -12, 
                    scale: 1.03,
                    transition: { duration: 0.3 } 
                  }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    duration: 0.55, 
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                >
                  {/* Card Image */}
                  <img 
                    src={card.cardImage} 
                    alt={card.title} 
                    className="card-media-img"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                    }}
                  />

                  {/* Card Gradient Overlays */}
                  <div className="card-top-scrim" />
                  <div className="card-bottom-scrim" />

                  {/* Card Top Pill & Bookmark */}
                  <div className="card-top-bar">
                    <span className="card-region-tag">
                      {card.state}
                    </span>
                    <button
                      className={`card-bookmark-btn ${cardSaved ? 'saved' : ''}`}
                      onClick={(e) => handleBookmark(e, card)}
                      aria-label={`Save ${card.title}`}
                      title={cardSaved ? 'Saved in Wishlist' : 'Add to Wishlist'}
                    >
                      <Heart 
                        size={15} 
                        fill={cardSaved ? '#EF4444' : 'none'} 
                        color={cardSaved ? '#EF4444' : '#FFFFFF'} 
                      />
                    </button>
                  </div>

                  {/* Card Bottom Content */}
                  <div className="card-bottom-content">
                    <div className="card-rating-row">
                      <Star size={11} fill="#FBBF24" color="#FBBF24" />
                      <span>{card.rating}</span>
                      <span className="card-reviews-count">({card.reviews})</span>
                    </div>

                    <h3 className="card-dest-title">{card.destName || card.title}</h3>
                    <p className="card-dest-category">{card.category}</p>

                    <div className="card-click-explore">
                      <span>Explore</span>
                      <ArrowRight size={13} className="card-explore-arrow" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicHero;
