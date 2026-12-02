import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, Calendar, Check, ArrowRight, X, Sparkles, ShieldCheck } from 'lucide-react';
import './HolidayPackages.css';

const PACKAGE_FILTERS = [
  'All',
  'Adventure',
  'Family',
  'Nature',
  'Heritage',
  'Spiritual',
  'Beach',
  'Weekend Getaways'
];

const HolidayPackages = ({ state }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activePackageModal, setActivePackageModal] = useState(null);
  const navigate = useNavigate();

  const packages = state.packages || [];

  const filteredPackages = packages.filter((pkg) => {
    if (selectedFilter === 'All') return true;
    return pkg.category.toLowerCase() === selectedFilter.toLowerCase() ||
      pkg.category.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  const handleCustomizeTrip = (pkg) => {
    navigate(`/trip-planner?package=${encodeURIComponent(pkg.title)}&state=${encodeURIComponent(state.name)}`);
  };

  return (
    <section className="holiday-packages-section" id="packages">
      <div className="container">
        {/* Section Header */}
        <div className="packages-header text-center">
          <h2 className="packages-main-title">Suggested Packages</h2>
          <p className="packages-subtitle">
            Sample routes and budget estimates across {state.name} by trip style and duration.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="packages-filter-tabs">
          {PACKAGE_FILTERS.map((cat) => (
            <button
              key={cat}
              className={`package-filter-btn ${selectedFilter === cat ? 'active' : ''}`}
              onClick={() => setSelectedFilter(cat)}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Holiday Package Cards Grid */}
        <div className="packages-grid-3">
          {filteredPackages.map((pkg, idx) => (
            <motion.div
              key={pkg.id || pkg.title}
              className="holiday-pkg-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              {/* Card Image */}
              <div className="pkg-image-wrapper">
                <img src={pkg.image} alt={pkg.title} className="pkg-cover-img" loading="lazy" />
                <span className="pkg-category-tag">{pkg.category}</span>
                <span className="pkg-duration-badge">
                  <Clock size={12} /> {pkg.duration}
                </span>
              </div>

              {/* Card Body */}
              <div className="pkg-card-body">
                {/* Rating & Reviews */}
                <div className="pkg-rating-row">
                  <div className="pkg-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="#FBBF24" color="#FBBF24" />
                    ))}
                  </div>
                  <span className="pkg-score">{pkg.rating || 4.9}</span>
                  <span className="pkg-reviews-count">({pkg.reviews || 280} reviews)</span>
                </div>

                <h3 className="pkg-title">{pkg.title}</h3>
                <p className="pkg-description">{pkg.desc}</p>

                {/* Highlights list */}
                {pkg.highlights && (
                  <ul className="pkg-highlights-list">
                    {pkg.highlights.slice(0, 3).map((item, i) => (
                      <li key={i}>
                        <Check size={13} className="check-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Price and Action Button */}
                <div className="pkg-footer-row">
                  <div className="pkg-price-block">
                    <span className="price-est-label">Est. Budget</span>
                    <div className="price-num-wrap">
                      <span className="price-value">{pkg.price}</span>
                      <span className="price-per">/ person</span>
                    </div>
                  </div>

                  <button 
                    className="pkg-view-btn"
                    onClick={() => setActivePackageModal(pkg)}
                  >
                    <span>View Package</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Package Details Modal */}
      <AnimatePresence>
        {activePackageModal && (
          <div className="dest-modal-overlay" onClick={() => setActivePackageModal(null)}>
            <motion.div 
              className="pkg-modal-container"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <button 
                className="modal-close-btn"
                onClick={() => setActivePackageModal(null)}
              >
                <X size={20} />
              </button>

              <div className="pkg-modal-header-img">
                <img src={activePackageModal.image} alt={activePackageModal.title} />
                <div className="pkg-modal-scrim" />
                <div className="pkg-modal-header-text">
                  <span className="pkg-category-tag">{activePackageModal.category}</span>
                  <h2>{activePackageModal.title}</h2>
                  <span className="pkg-modal-dur">
                    <Clock size={14} /> {activePackageModal.duration} • {state.name}
                  </span>
                </div>
              </div>

              <div className="pkg-modal-body">
                <p className="pkg-modal-lead">{activePackageModal.desc}</p>

                <div className="pkg-inclusions-card">
                  <h4>Included in this Circuit:</h4>
                  <ul className="inclusions-grid">
                    {activePackageModal.highlights?.map((h, i) => (
                      <li key={i}>
                        <Check size={15} className="check-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pricing-disclaimer-box">
                  <ShieldCheck size={18} className="shield-icon" />
                  <div>
                    <strong>Illustrative Pricing: {activePackageModal.price} per traveler</strong>
                    <p>Prices are estimates based on standard season double-occupancy. TravelBharat is an official discovery platform; customize this circuit directly in our client-side Trip Planner.</p>
                  </div>
                </div>

                <div className="pkg-modal-footer">
                  <button 
                    className="btn-outline" 
                    onClick={() => setActivePackageModal(null)}
                  >
                    Close
                  </button>
                  <button 
                    className="btn-primary"
                    onClick={() => handleCustomizeTrip(activePackageModal)}
                  >
                    <Calendar size={16} />
                    <span>Customize in Trip Planner</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HolidayPackages;
