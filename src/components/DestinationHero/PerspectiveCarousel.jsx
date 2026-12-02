import React, { useRef, useState } from 'react';
import DestinationCard from './DestinationCard';

/**
 * PerspectiveCarousel Component
 * 3D perspective container for destination cards.
 * Manages 5 visible cards: Far Left (-2), Left (-1), Center (0), Right (+1), Far Right (+2).
 * Supports click selection and touch swipes.
 */
const PerspectiveCarousel = ({ 
  destinations, 
  activeIndex, 
  onSelectIndex,
  onPrev,
  onNext
}) => {
  const total = destinations.length;
  const touchStartXRef = useRef(0);
  const [isSwiping, setIsSwiping] = useState(false);

  // Touch handlers for mobile swipe navigation
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    setIsSwiping(true);
  };

  const handleTouchEnd = (e) => {
    if (!isSwiping) return;
    setIsSwiping(false);
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchEndX - touchStartXRef.current;

    // Minimum swipe threshold of 45px
    if (diffX > 45) {
      onPrev?.();
    } else if (diffX < -45) {
      onNext?.();
    }
  };

  return (
    <div 
      className="perspective-carousel-wrapper"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="3D Destination Cards Carousel"
    >
      <div className="perspective-carousel-stage">
        {destinations.map((dest, index) => {
          // Calculate shortest circular modular distance from activeIndex
          let diff = (index - activeIndex) % total;
          if (diff > total / 2) diff -= total;
          if (diff < -total / 2) diff += total;

          const isCenter = diff === 0;

          return (
            <DestinationCard
              key={dest.id}
              destination={dest}
              position={diff}
              isCenter={isCenter}
              onSelect={() => onSelectIndex(index)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(PerspectiveCarousel);
