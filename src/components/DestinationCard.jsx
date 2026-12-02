import React, { useRef } from 'react';
import { MapPin, Heart, Star, ArrowRight, Scale, Check, Calendar } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { useCompare } from '../context/CompareContext';
import { useCinematicTransition } from '../context/CinematicTransitionContext';
import './DestinationCard.css';

const DestinationCard = ({ destination }) => {
  const { toggleSave, isSaved } = useSaved();
  const { toggleCompare, isCompared } = useCompare();
  const { startTransition } = useCinematicTransition();
  const cardRef = useRef(null);
  const saved = isSaved(destination.id || destination.slug);
  const compared = isCompared(destination.slug || destination.id);

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSave(destination);
  };

  const handleExploreClick = (e) => {
    e.preventDefault();
    startTransition({
      slug: destination.slug,
      destinationName: destination.name,
      name: destination.name,
      stateName: destination.state,
      state: destination.state,
      stateSlug: destination.stateSlug,
      image: destination.heroImage,
      heroImage: destination.heroImage,
      category: destination.category,
      city: destination.city,
      tagline: destination.tagline,
      overview: destination.overview || destination.shortDesc
    }, cardRef.current);
  };

  return (
    <div className="destination-card card-hover" ref={cardRef}>
      {/* Image Container with Zoom */}
      <div className="dest-card-image-wrap img-zoom-container">
        <a 
          href={`/destination/${destination.slug}`} 
          onClick={handleExploreClick}
          aria-label={`Explore ${destination.name}`}
        >
          <img 
            src={destination.heroImage} 
            alt={destination.name} 
            loading="lazy"
            className="dest-card-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
            }}
          />
        </a>

        {/* Gradient Overlay */}
        <div className="dest-image-gradient" />

        {/* Category Badge */}
        {destination.category && (
          <span className="dest-badge badge badge-white">
            {destination.category}
          </span>
        )}

        {/* Bookmark Heart Button */}
        <button 
          className={`dest-save-btn ${saved ? 'saved' : ''}`}
          onClick={handleHeartClick}
          aria-label={saved ? `Remove ${destination.name} from saved` : `Save ${destination.name}`}
          title={saved ? "Saved" : "Save destination"}
        >
          <Heart size={18} className={saved ? 'heart-icon-saved' : ''} />
        </button>

        {/* Bottom State Location Pill */}
        <div className="dest-image-location">
          <MapPin size={13} />
          <span>{destination.city ? `${destination.city}, ` : ''}{destination.state}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="dest-card-body">
        <div className="dest-rating-row">
          <div className="rating-pill">
            <Star size={13} className="star-icon" />
            <span className="rating-val">{destination.rating || 4.8}</span>
            <span className="reviews-val">({(destination.reviewsCount || 1200).toLocaleString()})</span>
          </div>
          {destination.region && (
            <span className="dest-region-pill">{destination.region}</span>
          )}
        </div>

        <h3 className="dest-card-title">
          <a href={`/destination/${destination.slug}`} onClick={handleExploreClick}>
            {destination.name}
          </a>
        </h3>

        <p className="dest-card-desc">
          {destination.shortDesc || destination.overview}
        </p>

        {destination.bestTimeToVisit && (
          <div className="dest-meta-season">
            <Calendar size={13} aria-hidden="true" />
            <span>Best time: <strong>{destination.bestTimeToVisit}</strong></span>
          </div>
        )}

        {/* Footer with Explore & Compare Controls */}
        <div className="dest-card-footer">
          <button 
            type="button"
            onClick={handleExploreClick} 
            className="dest-explore-btn"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <span>Explore Details</span>
            <ArrowRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(destination)}
            className={`dest-compare-btn ${compared ? 'active' : ''}`}
            aria-label={compared ? `Remove ${destination.name} from compare` : `Add ${destination.name} to compare`}
          >
            {compared ? <Check size={13} /> : <Scale size={13} />}
            <span>{compared ? 'Comparing' : 'Compare'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
