import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Compass } from 'lucide-react';
import { statesData } from '../data/statesData';
import './ExploreMoreStates.css';

const REGIONS = ['All', 'North India', 'South India', 'East India', 'West India', 'Central India', 'North East India'];

const ExploreMoreStates = ({ currentStateSlug }) => {
  const [selectedRegion, setSelectedRegion] = useState('All');

  // Filter out the current state
  const otherStates = statesData.filter((s) => s.slug !== currentStateSlug);

  const filteredStates = otherStates.filter((s) => {
    if (selectedRegion === 'All') return true;
    return s.region === selectedRegion || s.region.toLowerCase().includes(selectedRegion.toLowerCase());
  });

  return (
    <section className="explore-more-states-section" id="explore-more">
      <div className="container">
        <div className="more-states-header text-center">
          <span className="more-states-eyebrow">Other Regions</span>
          <h2 className="more-states-title">Explore Other States</h2>
          <p className="more-states-subtitle">
            Browse guides for all 28 states and 8 union territories across India.
          </p>
        </div>

        {/* Region filter tabs */}
        <div className="more-states-region-tabs">
          {REGIONS.map((reg) => (
            <button
              key={reg}
              className={`region-pill-btn ${selectedRegion === reg ? 'active' : ''}`}
              onClick={() => setSelectedRegion(reg)}
            >
              <span>{reg}</span>
            </button>
          ))}
        </div>

        {/* States Cards Grid */}
        <div className="more-states-grid-4">
          {filteredStates.slice(0, 8).map((st, idx) => (
            <motion.div
              key={st.slug}
              className="state-explore-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Link to={`/destinations/state/${st.slug}`} className="state-card-link-wrap">
                <div className="state-card-image-wrap">
                  <img
                    src={st.heroImage}
                    alt={st.name}
                    className="state-card-img"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                    }}
                  />
                  <div className="state-card-scrim" />
                  <span className="state-region-tag">{st.region}</span>
                </div>

                <div className="state-card-content">
                  <h3 className="state-name-heading">{st.name}</h3>
                  <div className="state-capital-line">
                    <MapPin size={12} className="capital-pin" />
                    <span>Capital: {st.capital}</span>
                  </div>
                  <p className="state-tagline-text">{st.tagline}</p>

                  <div className="state-view-arrow-row">
                    <span>Explore {st.type === 'State' ? 'State' : 'UT'}</span>
                    <ArrowRight size={14} className="explore-arrow-icon" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="more-states-bottom-cta">
          <Link to="/destinations?tab=states" className="btn-primary">
            <span>View All 36 States & Union Territories</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExploreMoreStates;
