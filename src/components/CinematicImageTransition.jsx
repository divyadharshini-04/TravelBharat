import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Sparkles, X, ArrowRight } from 'lucide-react';
import './CinematicImageTransition.css';

/**
 * CinematicImageTransition Component
 * Seamlessly expands the clicked destination card into the full-screen hero image.
 * No globes, no world maps, no 3D earth transitions.
 * Creates a continuous, photographic portal into the destination page.
 */
const CinematicImageTransition = ({ target, sourceRect, phase, onCancel }) => {
  // Listen for Escape key to cancel
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  const isHandingOff = phase === 'handing-off';

  return (
    <div 
      className={`cinematic-transition-portal ${isHandingOff ? 'portal-fading-out' : ''}`}
      aria-live="polite"
      role="dialog"
      aria-label={`Transitioning to ${target.name}`}
    >
      {/* Expanding Card Container */}
      <motion.div
        className="cinematic-expanding-card"
        initial={{
          top: sourceRect.top,
          left: sourceRect.left,
          width: sourceRect.width,
          height: sourceRect.height,
          borderRadius: 24,
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)'
        }}
        animate={{
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          borderRadius: 0,
          boxShadow: '0 0 0 rgba(0, 0, 0, 0)'
        }}
        transition={{
          duration: 0.72,
          ease: [0.16, 1, 0.3, 1] // Custom cubic-bezier for smooth cinematic easing
        }}
      >
        {/* Destination Image with Ken Burns zoom */}
        <motion.img
          src={target.heroImage}
          alt={target.name}
          className="cinematic-portal-img"
          initial={{ scale: 1.0 }}
          animate={{ scale: 1.07 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />

        {/* Cinematic Scrim & Gradients */}
        <motion.div 
          className="cinematic-scrim-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        />

        {/* Bottom Ambient Glow Scrim */}
        <motion.div 
          className="cinematic-bottom-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        />

        {/* Top Control Bar: "Entering Destination..." & Skip */}
        <motion.div 
          className="cinematic-top-telemetry"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="telemetry-pill">
            <span className="telemetry-beacon-dot" />
            <span className="telemetry-label">Entering Destination • {target.state}</span>
          </div>

          <button 
            className="telemetry-skip-btn" 
            onClick={onCancel}
            title="Skip transition (Esc)"
          >
            <span>Skip</span>
            <X size={14} />
          </button>
        </motion.div>

        {/* Hero Content Reveal (Aligned with DestinationDetails hero) */}
        <div className="cinematic-content-container">
          <div className="cinematic-content-inner">
            {/* Category Eyebrow Pill */}
            <motion.div 
              className="cinematic-eyebrow-pill"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
            >
              <Sparkles size={12} className="eyebrow-sparkle" />
              <span>{target.state?.toUpperCase()} • {target.category?.toUpperCase() || 'EXPLORE INDIA'}</span>
            </motion.div>

            {/* Destination Title in Serif Typography */}
            <motion.h1 
              className="cinematic-hero-title font-serif"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
            >
              {target.name}
            </motion.h1>

            {/* Location Pill */}
            <motion.div 
              className="cinematic-hero-location"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <MapPin size={17} className="cinematic-pin-icon" />
              <span>{target.city ? `${target.city}, ` : ''}{target.state}, India</span>
            </motion.div>

            {/* Poetic Tagline */}
            {target.tagline && (
              <motion.p 
                className="cinematic-hero-tagline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {target.tagline}
              </motion.p>
            )}
          </div>
        </div>

        {/* Bottom Progress Shimmer Line */}
        <motion.div 
          className="cinematic-progress-track"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="cinematic-progress-fill"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.72, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CinematicImageTransition;
