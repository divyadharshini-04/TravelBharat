import React from 'react';

/**
 * DestinationBackground Component
 * Cinematic cloudy mountain-atmosphere background with multiple layers of slowly drifting clouds.
 * Exactly reproducing the stormy mountain atmosphere in the reference video screenshot:
 * - Mountain silhouette atmosphere base with subtle active destination tint
 * - Back cloud formation layer drifting slowly left-to-right (110s)
 * - Front wispy mist/fog layer drifting at a parallax speed (75s)
 * - Soft breathing atmospheric fog
 * - Dark cinematic vignette to ensure high contrast for foreground destination cards
 */
const DestinationBackground = ({ destinations, activeIndex }) => {
  const currentDest = destinations[activeIndex] || destinations[0];

  return (
    <div className="destination-cinematic-bg-container" aria-hidden="true">
      {/* 1. Base Mountain & Moody Overcast Atmosphere */}
      <div className="cloud-mountain-base-layer" />

      {/* 2. Subtle Active Destination Horizon Tint Cross-Fade */}
      {destinations.map((dest, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={dest.id}
            className={`destination-ambient-tint ${isActive ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${dest.bgImage})` }}
          />
        );
      })}

      {/* 3. Back Dense Cloud Formations (Slow Parallax Drift Left-to-Right) */}
      <div className="cloud-layer cloud-layer-back" />

      {/* 4. Front Smoky Mist & Atmospheric Fog (Continuous Parallax Drift Left-to-Right) */}
      <div className="cloud-layer cloud-layer-front" />

      {/* 5. Breathing Soft Fog Layer */}
      <div className="cloud-layer-ambient-mist" />

      {/* 6. Cinematic Dark Vignette & Edge Shadow Overlay */}
      <div className="cinematic-bg-vignette" />
      <div className="cinematic-bg-gradient-overlay" />
    </div>
  );
};

export default React.memo(DestinationBackground);
