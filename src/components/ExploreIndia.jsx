import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Sparkles, Filter } from 'lucide-react';
import SectionTitle from './SectionTitle';
import DestinationCard from './DestinationCard';
import { destinationsData } from '../data/destinationsData';
import './ExploreIndia.css';

const CATEGORIES = [
  'All Horizons',
  'Heritage',
  'Spiritual',
  'Beaches',
  'Nature & Hills',
  'Wildlife'
];

const ExploreIndia = () => {
  const [activeFilter, setActiveFilter] = useState('All Horizons');

  const filteredDestinations = destinationsData.filter((dest) => {
    if (activeFilter === 'All Horizons') return true;
    if (activeFilter === 'Heritage') return dest.category === 'Heritage' || dest.category.includes('Heritage');
    if (activeFilter === 'Spiritual') return dest.category === 'Spiritual' || dest.category.includes('Spiritual');
    if (activeFilter === 'Beaches') return dest.category === 'Beaches' || dest.category.includes('Beaches');
    if (activeFilter === 'Nature & Hills') return dest.category.includes('Nature') || dest.category.includes('Hills');
    if (activeFilter === 'Wildlife') return dest.category.includes('Wildlife');
    return true;
  });

  return (
    <section className="explore-india-section section-padding" id="explore-india">
      <div className="container">
        <div className="section-header-flex">
          <SectionTitle
            align="left"
            eyebrow="Curated Horizons"
            title="Explore India’s Iconic Landmarks"
            description="From centuries-old marble monuments and carved stone temple towers to tranquil backwaters and sun-drenched coastal shores."
          />

          <div className="explore-header-cta">
            <Link to="/destinations" className="btn-outline">
              <span>View All 36 States & UTs</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="explore-category-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`explore-cat-pill ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="destinations-grid-3">
          {filteredDestinations.slice(0, 6).map((dest) => (
            <DestinationCard key={dest.id || dest.slug} destination={dest} />
          ))}
        </div>

        <div className="explore-bottom-bar">
          <div className="explore-bottom-info">
            <Sparkles size={16} className="sparkle-gold" />
            <span>Discover more than 500+ curated points of interest across 28 States and 8 Union Territories.</span>
          </div>
          <Link to="/destinations" className="btn-primary">
            <span>Explore All Horizons</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExploreIndia;
