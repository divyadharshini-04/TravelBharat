import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, X, Sparkles, Calendar, Heart, Plus, Compass } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { useCinematicTransition } from '../context/CinematicTransitionContext';
import './DestinationGrid.css';

const DestinationGrid = ({ state }) => {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const { toggleSave, isSaved } = useSaved();
  const { startTransition } = useCinematicTransition();
  const navigate = useNavigate();

  const destinations = state.destinations || [];

  const handlePlanTrip = (dest) => {
    navigate(`/trip-planner?dest=${encodeURIComponent(dest.name)}&state=${encodeURIComponent(state.name)}`);
  };

  const handleExploreDestination = (dest, e) => {
    let sourceEl = null;
    if (e) {
      e.preventDefault();
      e.stopPropagation();
      sourceEl = e.currentTarget.closest?.('.destination-tile-card') || e.currentTarget;
    }
    if (selectedDestination) {
      setSelectedDestination(null);
    }
    startTransition({
      slug: dest.slug || dest.name.toLowerCase().replace(/\s+/g, '-'),
      destinationName: dest.name,
      name: dest.name,
      stateName: state.name,
      state: state.name,
      stateSlug: state.slug || state.name.toLowerCase().replace(/\s+/g, '-'),
      image: dest.image,
      heroImage: dest.image,
      category: dest.category,
      city: dest.district || state.name,
      district: dest.district,
      tagline: dest.desc,
      overview: dest.desc
    }, sourceEl);
  };

  return (
    <section className="explore-state-section" id="explore-state">
      <div className="container">
        {/* Section Header */}
        <div className="explore-header-split">
          <div className="header-col-left">
            <span className="whats-inside-eyebrow">Highlights</span>
            <h2 className="journey-heading">
              Places to visit in {state.name}
            </h2>
          </div>
          <div className="header-col-right">
            <p className="state-soul-narrative">
              {state.heroIntro || state.intro}
            </p>
          </div>
        </div>

        {/* 6 to 9 Destination Cards Grid */}
        <div className="destination-cards-grid-3">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.name}
              className="destination-tile-card"
              onClick={() => setSelectedDestination(dest)}
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
            >
              {/* Card Image with zoom */}
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="tile-card-img" 
                loading="lazy" 
              />

              {/* Top Category Badge */}
              {dest.category && (
                <span className="tile-category-tag">{dest.category}</span>
              )}

              {/* Bottom Frosted Glass Overlay Bar (from Bali screenshot) */}
              <div className="tile-glass-bar">
                <div className="tile-info-block">
                  <h3 className="tile-dest-name">{dest.name}</h3>
                  <div className="tile-dest-district">
                    <MapPin size={12} className="tile-pin-icon" />
                    <span>{dest.district || `${state.name}`}</span>
                  </div>
                </div>

                <button 
                  type="button"
                  className="tile-explore-btn" 
                  title={`Explore ${dest.name}`}
                  onClick={(e) => handleExploreDestination(dest, e)}
                  aria-label={`Explore ${dest.name}`}
                >
                  <span>Explore</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Bar Indicator (Matching Bali Screenshot) */}
        <div className="grid-slider-indicator">
          <div className="slider-bar-active" />
          <div className="slider-bar-inactive" />
        </div>
      </div>

      {/* Interactive Destination Preview Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <div className="dest-modal-overlay" onClick={() => setSelectedDestination(null)}>
            <motion.div 
              className="dest-modal-container"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <button 
                className="modal-close-btn" 
                onClick={() => setSelectedDestination(null)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>

              <div className="modal-media-wrap">
                <img 
                  src={selectedDestination.image} 
                  alt={selectedDestination.name} 
                  className="modal-hero-img" 
                />
                <div className="modal-media-scrim" />
                <div className="modal-media-caption">
                  <span className="modal-category-pill">{selectedDestination.category || state.name}</span>
                  <h2 className="modal-title">{selectedDestination.name}</h2>
                  <span className="modal-location">
                    <MapPin size={13} /> {selectedDestination.district || state.name}
                  </span>
                </div>
              </div>

              <div className="modal-body-content">
                <p className="modal-description">{selectedDestination.desc}</p>

                {selectedDestination.highlights && (
                  <div className="modal-highlights-box">
                    <span className="modal-subheading">Signature Highlights:</span>
                    <div className="modal-chips-row">
                      {selectedDestination.highlights.map((h, i) => (
                        <span key={i} className="highlight-pill">
                          <Sparkles size={11} className="chip-sparkle" />
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedDestination.bestTime && (
                  <div className="modal-best-season">
                    <Calendar size={15} className="season-icon" />
                    <span><strong>Best Season to Visit:</strong> {selectedDestination.bestTime}</span>
                  </div>
                )}

                <div className="modal-action-footer">
                  <button 
                    className={`modal-wishlist-btn ${isSaved(selectedDestination.name) ? 'saved' : ''}`}
                    onClick={() => toggleSave({
                      id: selectedDestination.name,
                      slug: selectedDestination.name.toLowerCase().replace(/\s+/g, '-'),
                      name: selectedDestination.name,
                      state: state.name,
                      heroImage: selectedDestination.image,
                      category: selectedDestination.category,
                      tagline: selectedDestination.desc
                    })}
                  >
                    <Heart size={16} fill={isSaved(selectedDestination.name) ? '#EF4444' : 'none'} />
                    <span>{isSaved(selectedDestination.name) ? 'Saved' : 'Wishlist'}</span>
                  </button>

                  <button 
                    type="button"
                    className="modal-explore-btn"
                    onClick={(e) => handleExploreDestination(selectedDestination, e)}
                  >
                    <Compass size={16} />
                    <span>Explore Place</span>
                  </button>

                  <button 
                    className="btn-primary modal-plan-btn"
                    onClick={() => handlePlanTrip(selectedDestination)}
                  >
                    <Calendar size={16} />
                    <span>Plan Trip</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default DestinationGrid;
