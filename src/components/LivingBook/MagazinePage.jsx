import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Landmark, 
  Music, 
  Utensils, 
  Sparkles, 
  MapPin, 
  Compass, 
  ArrowRight,
  Calendar,
  ExternalLink
} from 'lucide-react';

const MagazinePage = ({ page, side = 'left', onTurnPage }) => {
  if (!page) return null;

  return (
    <div className={`magazine-page magazine-page-${side}`}>
      {/* Decorative Outer Page Border & Corner Ornaments */}
      <div className="magazine-border-frame">
        <div className="corner-ornament top-left" />
        <div className="corner-ornament top-right" />
        <div className="corner-ornament bottom-left" />
        <div className="corner-ornament bottom-right" />
      </div>

      {/* Subtle Paper Grain & Crease Shadow */}
      <div className="paper-texture-overlay" />
      <div className={`spine-crease-shadow shadow-${side}`} />

      {/* Interactive Corner Dog-Ear Click Target */}
      <button 
        className={`page-turn-corner corner-${side}`}
        onClick={onTurnPage}
        title={side === 'left' ? 'Previous Page (Turn Left)' : 'Next Page (Turn Right)'}
        aria-label={side === 'left' ? 'Previous Page' : 'Next Page'}
      >
        <span className="corner-fold-visual" />
        <span className="corner-hint-text">{side === 'left' ? '‹ PREV' : 'NEXT ›'}</span>
      </button>

      {/* Magazine Content Container */}
      <div className="magazine-content-wrap">
        
        {/* Header: Running Tag & State Title */}
        <header className="magazine-page-header">
          <div className="magazine-running-header">
            <span className="magazine-region-badge">{page.region}</span>
            <span className="magazine-separator">•</span>
            <span className="magazine-type-badge">{page.type}</span>
            <span className="magazine-separator">•</span>
            <span className="magazine-cap-tag">Cap: {page.capital}</span>
          </div>

          <h2 className="magazine-state-title font-serif">
            {page.name}
          </h2>

          <p className="magazine-tagline font-serif">
            "{page.tagline}"
          </p>
        </header>

        {/* Hero Image Showcase */}
        <div className="magazine-hero-media">
          <img 
            src={page.heroImage} 
            alt={page.name} 
            className="magazine-hero-img"
            loading="lazy"
          />
          <div className="magazine-media-frame" />
          <div className="magazine-image-caption">
            <span className="caption-text">{page.bestTimeToVisit ? `Best Season: ${page.bestTimeToVisit}` : page.name}</span>
            <span className="caption-dot">•</span>
            <span className="caption-lang">Lang: {page.languages?.split(',')[0]}</span>
          </div>
        </div>

        {/* Pull Quote Editorial Callout */}
        <blockquote className="magazine-pull-quote font-serif">
          <span className="quote-mark">“</span>
          {page.pullQuote}
          <span className="quote-mark">”</span>
        </blockquote>

        {/* Two-Column Magazine Body Content */}
        <div className="magazine-columns-grid">
          
          {/* Column 1: Destinations & Special Heritage */}
          <div className="magazine-col">
            {/* Discover Section */}
            <div className="mag-section-block">
              <div className="mag-block-header">
                <Landmark size={13} className="mag-icon orange" />
                <h4 className="mag-block-title">Key Places</h4>
              </div>
              <ul className="mag-items-list">
                {page.topAttractions.slice(0, 3).map((item, i) => (
                  <li key={i} className="mag-item">
                    <span className="mag-bullet">›</span>
                    <span>{typeof item === 'object' ? item.name : item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What Makes It Special */}
            <div className="mag-section-block highlight-box">
              <div className="mag-block-header">
                <Sparkles size={13} className="mag-icon green" />
                <h4 className="mag-block-title">What Makes It Special</h4>
              </div>
              <p className="mag-special-text">
                {page.whatMakesItSpecial}
              </p>
            </div>
          </div>

          {/* Column 2: Culture & Cuisine */}
          <div className="magazine-col">
            {/* Culture & Traditions */}
            <div className="mag-section-block">
              <div className="mag-block-header">
                <Music size={13} className="mag-icon green" />
                <h4 className="mag-block-title">Culture & Traditions</h4>
              </div>
              <p className="mag-prose-text">
                {page.cultureTraditions}
              </p>
            </div>

            {/* Taste of the State */}
            <div className="mag-section-block">
              <div className="mag-block-header">
                <Utensils size={13} className="mag-icon orange" />
                <h4 className="mag-block-title">Taste of the Region</h4>
              </div>
              <ul className="mag-food-chips">
                {page.signatureDishes.slice(0, 3).map((dish, i) => (
                  <li key={i} className="mag-food-chip">
                    {typeof dish === 'object' ? dish.name : dish}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Magazine Footer: Page Number & Direct State Explore Link */}
        <footer className="magazine-page-footer">
          <div className="footer-page-indicator">
            <span className="footer-pg-num">{page.pageNumber}</span>
            <span className="footer-pipe">|</span>
            <span className="footer-pub-name">THE LIVING BOOK OF INDIA</span>
          </div>

          <Link 
            to={`/destinations/state/${page.slug}`}
            className="mag-explore-btn"
            title={`Explore ${page.name} Destination Guide`}
          >
            <span>Explore {page.name}</span>
            <ArrowRight size={13} />
          </Link>
        </footer>

      </div>
    </div>
  );
};

export default MagazinePage;
