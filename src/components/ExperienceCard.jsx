import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import './ExperienceCard.css';

const ExperienceCard = ({ experience }) => {
  return (
    <div className="experience-card card-hover">
      <div className="exp-card-image img-zoom-container">
        <Link to={`/experiences/${experience.slug}`}>
          <img 
            src={experience.heroImage} 
            alt={experience.title} 
            loading="lazy"
            className="exp-img" 
          />
        </Link>
        <div className="exp-img-gradient" />
        
        <div className="exp-overlay-text">
          <span className="exp-eyebrow">Experience Theme</span>
          <h3 className="exp-title">
            <Link to={`/experiences/${experience.slug}`}>
              {experience.title}
            </Link>
          </h3>
          <p className="exp-subtitle">{experience.subtitle}</p>
        </div>
      </div>

      <div className="exp-card-body">
        <p className="exp-desc">{experience.description}</p>

        {experience.curatedSpots && (
          <div className="exp-curated-preview">
            <span className="curated-label">Iconic Destinations:</span>
            <div className="curated-tags-wrap">
              {experience.curatedSpots.slice(0, 3).map((spot, i) => (
                <span key={i} className="curated-spot-pill">
                  {spot.name.split(' ')[0]} ({spot.state.split(' ')[0]})
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="exp-card-footer">
          <Link to={`/experiences/${experience.slug}`} className="exp-link">
            <span>Explore Experience</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
