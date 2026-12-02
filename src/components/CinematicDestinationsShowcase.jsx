import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Compass, 
  MapPin, 
  Star, 
  Sparkles
} from 'lucide-react';
import { featuredDestinations } from '../data/featuredDestinations.js';
import { statesData } from '../data/statesData.js';
import DestinationSearchBar from './DestinationSearchBar';
import './CinematicDestinationsShowcase.css';

const CinematicDestinationsShowcase = ({ onScrollToDiscovery }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const current = featuredDestinations[activeIndex];

  // Map to full state object if available
  const matchingState = statesData.find(
    (s) => s.slug === current.stateSlug || s.name.toLowerCase() === current.state.toLowerCase()
  ) || {
    name: current.title,
    slug: current.stateSlug,
    region: current.subtitle.split('•')[1]?.trim() || 'India',
    type: 'State'
  };

  // Auto-advance slides every 8 seconds when not hovered
  useEffect(() => {
    if (isAutoPlaying) {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % featuredDestinations.length);
      }, 8000);
    }
    return () => clearInterval(timerRef.current);
  }, [isAutoPlaying]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredDestinations.length) % featuredDestinations.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredDestinations.length);
  };

  const handleSelectSlide = (idx) => {
    setActiveIndex(idx);
  };

  // Preview cards: show next 4 destinations
  const previewCards = [];
  for (let i = 1; i <= 4; i++) {
    const cardIdx = (activeIndex + i) % featuredDestinations.length;
    previewCards.push({
      ...featuredDestinations[cardIdx],
      originalIndex: cardIdx
    });
  }

  return (
    <div 
      className="cinematic-showcase-root"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* BACKGROUND MEDIA WITH SMOOTH CROSSFADE */}
      <div className="showcase-bg-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="showcase-bg-slide"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src={current.bgImage} 
              alt={current.title} 
              className="showcase-bg-img"
            />
          </motion.div>
        </AnimatePresence>

        {/* Atmospheric Moving Mist Layer */}
        <div className="showcase-mist-layer" />

        {/* Contrast Vignette Gradients */}
        <div className="showcase-vignette-top" />
        <div className="showcase-vignette-left" />
        <div className="showcase-vignette-bottom" />
      </div>

      {/* MAIN HERO VIEWPORT CONTENT */}
      <div className="container showcase-viewport-container">
        
        {/* TOP ROW: DESTINATION INFO (LEFT) + VERTICAL PREVIEW CARDS (RIGHT) */}
        <div className="showcase-main-grid">
          
          {/* LEFT COLUMN: ANIMATED DESTINATION TYPOGRAPHY & CTA */}
          <div className="showcase-text-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="showcase-text-content"
              >
                {/* Country / Region Eyebrow */}
                <div className="showcase-eyebrow-row">
                  <span className="eyebrow-badge">INDIA</span>
                  <span className="eyebrow-dot">•</span>
                  <span className="eyebrow-sub">{current.subtitle}</span>
                </div>

                {/* Large Bold Destination Heading */}
                <h1 className="showcase-title">
                  {current.title}
                </h1>

                {/* Description */}
                <p className="showcase-description">
                  {current.description}
                </p>

                {/* Highlights Chips */}
                <div className="showcase-highlights-row">
                  {current.highlights.slice(0, 3).map((hl, i) => (
                    <span key={i} className="showcase-chip">
                      <Sparkles size={12} className="chip-icon" />
                      {hl}
                    </span>
                  ))}
                  <span className="showcase-rating-chip">
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                    {current.rating} ({current.reviews})
                  </span>
                </div>

                {/* Primary Destination CTA Button */}
                <div className="showcase-actions-row">
                  <Link 
                    to={`/destinations/${current.stateSlug}`}
                    className="btn-showcase-explore"
                  >
                    <span>Explore {current.title} State Page</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE DESTINATION PREVIEW CARDS */}
          <div className="showcase-cards-col">
            <div className="preview-deck-header">
              <span className="deck-eyebrow">FEATURED DESTINATIONS</span>
              <span className="deck-counter">
                0{activeIndex + 1} / 0{featuredDestinations.length}
              </span>
            </div>

            <div className="preview-cards-deck">
              {previewCards.map((card, i) => (
                <motion.div
                  key={card.id}
                  className="preview-card-item"
                  onClick={() => handleSelectSlide(card.originalIndex)}
                  whileHover={{ y: -6, scale: 1.03 }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="preview-card-img-wrap">
                    <img src={card.cardImage || card.bgImage} alt={card.title} className="preview-card-img" />
                    <div className="preview-card-overlay" />
                    <span className="preview-card-index">0{card.originalIndex + 1}</span>
                  </div>
                  <div className="preview-card-info">
                    <h4 className="preview-card-title">{card.title}</h4>
                    <span className="preview-card-state">{card.state}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Slider Navigation Controls */}
            <div className="showcase-nav-controls">
              <button 
                onClick={handlePrev} 
                className="showcase-nav-btn" 
                aria-label="Previous destination"
                title="Previous Destination"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="showcase-progress-track">
                <div 
                  className="showcase-progress-bar"
                  style={{ width: `${((activeIndex + 1) / featuredDestinations.length) * 100}%` }}
                />
              </div>
              <button 
                onClick={handleNext} 
                className="showcase-nav-btn" 
                aria-label="Next destination"
                title="Next Destination"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM ROW: HORIZONTAL DESTINATION SEARCH INTERFACE */}
        <div className="showcase-search-bar-row">
          <DestinationSearchBar 
            currentState={matchingState} 
            onExplore={onScrollToDiscovery}
          />
        </div>

      </div>
    </div>
  );
};

export default CinematicDestinationsShowcase;
