import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * CarouselControls Component
 * Elegant, subtle navigation arrows on left and right edges,
 * plus minimalist slide indicators at the bottom.
 */
const CarouselControls = ({ 
  onPrev, 
  onNext 
}) => {
  return (
    <div className="carousel-controls-layer" aria-label="Carousel Navigation">
      {/* Previous Arrow Control */}
      <button
        type="button"
        onClick={onPrev}
        className="carousel-nav-btn prev-btn"
        aria-label="Previous Destination"
      >
        <ChevronLeft size={28} strokeWidth={2} className="nav-arrow-icon" />
      </button>

      {/* Next Arrow Control */}
      <button
        type="button"
        onClick={onNext}
        className="carousel-nav-btn next-btn"
        aria-label="Next Destination"
      >
        <ChevronRight size={28} strokeWidth={2} className="nav-arrow-icon" />
      </button>
    </div>
  );
};

export default React.memo(CarouselControls);
