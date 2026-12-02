import React, { useState, useEffect, useCallback, useRef } from 'react';
import DestinationBackground from './DestinationBackground';
import PerspectiveCarousel from './PerspectiveCarousel';
import CarouselControls from './CarouselControls';
import { carouselDestinations } from '../../data/carouselDestinationsData';
import './destinationHero.css';

const DISPLAY_DURATION = 3000; // 3 seconds display per destination

/**
 * DestinationHero Component
 * 3D Perspective Destination Image Carousel.
 * Matching the exact visual style in the reference screenshots:
 * - Large, prominent center destination image card with bold white title and tagline
 * - 3D perspective rotated side cards that gradually recede into depth
 * - Dynamically blurred full-screen cinematic background matching the active destination
 * - Smooth continuous autoplay (3s display duration) with manual controls
 */
const DestinationHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);

  const total = carouselDestinations.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const selectSlide = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  // Autoplay timer with reset capability on manual interaction
  useEffect(() => {
    const startTimer = () => {
      timerRef.current = setTimeout(() => {
        nextSlide();
      }, DISPLAY_DURATION);
    };

    startTimer();

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [activeIndex, nextSlide]);

  return (
    <section 
      className="destination-hero-3d-section"
      aria-label="Indian Destinations 3D Perspective Showcase"
    >
      {/* 1. Full-screen Cinematic Dynamically Blurred Background */}
      <DestinationBackground 
        destinations={carouselDestinations}
        activeIndex={activeIndex}
      />

      {/* 2. 3D Perspective Card Carousel Stage */}
      <PerspectiveCarousel
        destinations={carouselDestinations}
        activeIndex={activeIndex}
        onSelectIndex={selectSlide}
        onPrev={prevSlide}
        onNext={nextSlide}
      />

      {/* 3. Subtle Previous/Next Navigation Arrows */}
      <CarouselControls
        onPrev={prevSlide}
        onNext={nextSlide}
      />
    </section>
  );
};

export default React.memo(DestinationHero);
