import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Calendar, Clock, Globe, Sparkles } from 'lucide-react';
import DestinationSearchBar from './DestinationSearchBar';
import './CinematicStateHero.css';

const CinematicStateHero = ({ state }) => {
  const scrollToExplore = () => {
    const el = document.getElementById('explore-state');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="cinematic-state-hero-root">
      
      {/* BACKGROUND MEDIA & ATMOSPHERIC LAYERS */}
      <div className="hero-media-wrapper">
        <motion.img 
          src={state.heroImage} 
          alt={state.name} 
          className="hero-media-image"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 18, ease: 'easeOut', repeat: Infinity, repeatType: 'reverse' }}
        />

        {/* Ambient Moving Mist / Clouds Overlay */}
        <div className="atmospheric-mist-layer" />
        
        {/* Dark Vignette Gradients for Maximum Contrast */}
        <div className="hero-vignette-top" />
        <div className="hero-vignette-center" />
        <div className="hero-vignette-bottom" />
      </div>

      {/* CENTERED CONTENT WRAPPER */}
      <div className="container hero-center-container">
        <div className="hero-title-search-stack">
          
          {/* Small Country Label Above State Name */}
          <motion.div 
            className="hero-country-badge"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="badge-line" />
            <span className="badge-text">INDIA</span>
            <span className="badge-line" />
          </motion.div>

          {/* Large State Heading */}
          <motion.h1 
            className="hero-state-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {state.name}
          </motion.h1>

          {/* Short Meaningful State Tagline / Introduction */}
          <motion.p 
            className="hero-state-tagline"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {state.heroTagline || state.tagline || state.heroIntro || state.intro}
          </motion.p>

          {/* Horizontal Travel Search Interface Below Title */}
          <motion.div 
            className="hero-search-bar-motion-wrap"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <DestinationSearchBar currentState={state} onExplore={scrollToExplore} />
          </motion.div>

        </div>
      </div>

      {/* QUICK LOGISTICS BADGES & SCROLL INDICATOR */}
      <div className="hero-bottom-bar">
        <div className="container hero-bottom-container">
          
          <div className="hero-state-badges">
            <span className="hero-badge hero-type-badge">
              {state.type}
            </span>
            <span className="hero-badge hero-region-badge">
              <Globe size={13} className="badge-icon" />
              {state.region}
            </span>
            <span className="hero-badge hero-capital-badge">
              <MapPin size={13} className="badge-icon" />
              Capital: {state.capital}
            </span>
            {state.bestTimeToVisit && (
              <span className="hero-badge hero-season-badge">
                <Calendar size={13} className="badge-icon" />
                Best: {state.bestTimeToVisit}
              </span>
            )}
          </div>

          <button onClick={scrollToExplore} className="hero-scroll-btn" aria-label="Scroll to exploration">
            <span>Explore Destinations</span>
            <ChevronDown size={15} className="scroll-chevron" />
          </button>

        </div>
      </div>

    </section>
  );
};

export default CinematicStateHero;
