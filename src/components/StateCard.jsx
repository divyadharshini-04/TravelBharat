import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import './StateCard.css';

const StateCard = ({ state }) => {
  const { toggleSave, isSaved } = useSaved();
  const saved = isSaved(state.slug || state.id);

  const handleSaveState = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSave({
      id: state.slug || state.id,
      slug: state.slug || state.id,
      stateSlug: state.slug || state.id,
      itemType: 'state',
      name: state.name,
      state: state.name,
      city: state.capital,
      region: state.region,
      heroImage: state.heroImage,
      category: state.type,
      tagline: state.tagline
    });
  };

  return (
    <div className="state-card card-hover">
      <div className="state-card-image-wrap img-zoom-container">
        <Link to={`/destinations/state/${state.slug}`}>
          <img 
            src={state.heroImage} 
            alt={state.name} 
            loading="lazy"
            className="state-card-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
            }}
          />
        </Link>
        <div className="state-card-overlay" />

        <div className="state-type-badge badge badge-white">
          {state.type}
        </div>

        <button
          type="button"
          className={`state-save-btn ${saved ? 'saved' : ''}`}
          onClick={handleSaveState}
          aria-label={saved ? `Remove ${state.name} from wishlist` : `Save ${state.name} to wishlist`}
          title={saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
        >
          <Heart size={17} className={saved ? 'heart-icon-saved' : ''} />
        </button>

        <div className="state-overlay-content">
          <span className="state-region-text">{state.region}</span>
          <h3 className="state-card-name">
            <Link to={`/destinations/state/${state.slug}`}>
              {state.name}
            </Link>
          </h3>
          <span className="state-tagline-text">{state.tagline}</span>
        </div>
      </div>

      <div className="state-card-body">
        <p className="state-card-intro">{state.intro}</p>

        <div className="state-meta-row">
          <div className="state-meta-item">
            <span className="meta-lbl">Capital</span>
            <span className="meta-val">{state.capital}</span>
          </div>
          <div className="state-meta-item">
            <span className="meta-lbl">Best Time</span>
            <span className="meta-val">{state.bestTimeToVisit.split('(')[0]}</span>
          </div>
        </div>

        <div className="state-card-footer">
          <Link to={`/destinations/state/${state.slug}`} className="state-explore-btn">
            <span>Explore {state.name}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StateCard;
