import React from 'react';

/**
 * DestinationCard Component
 * Individual 3D perspective destination card.
 * Center card is large, prominent, and displays bold white title and tagline.
 * Side cards have 3D rotateY, reduced scale, and are clickable to rotate to center.
 */
const DestinationCard = ({ destination, position, isCenter, onSelect }) => {
  // If position is beyond visible range (|position| > 2), we hide it
  const isVisible = Math.abs(position) <= 2;

  const handleClick = () => {
    if (!isCenter && onSelect) {
      onSelect();
    }
  };

  return (
    <div
      className={`perspective-card pos-${position} ${isCenter ? 'is-center-card' : 'is-side-card'} ${
        isVisible ? 'is-visible' : 'is-hidden'
      }`}
      onClick={handleClick}
      role={!isCenter ? 'button' : undefined}
      tabIndex={!isCenter && isVisible ? 0 : undefined}
      aria-label={`${destination.name} - ${destination.tagline}`}
      aria-current={isCenter ? 'true' : undefined}
    >
      <div className="perspective-card-inner">
        {/* Destination Vertical Image */}
        <img
          src={destination.image}
          alt={destination.name}
          className="card-media-image"
          loading="eager"
          decoding="async"
        />

        {/* Lighting & Depth Vignette Overlay */}
        <div className="card-lighting-overlay" />

        {/* Center Card Content */}
        {isCenter && (
          <div className="center-card-content">
            <span className="card-subtitle-badge">{destination.subtitle}</span>
            <h2 className="card-destination-title">{destination.name}</h2>
            <div className="card-title-separator" />
            <p className="card-destination-tagline">{destination.tagline}</p>
          </div>
        )}

        {/* Subtle click indicator for side cards */}
        {!isCenter && isVisible && (
          <div className="side-card-click-hint" aria-hidden="true" />
        )}
      </div>
    </div>
  );
};

export default React.memo(DestinationCard);
