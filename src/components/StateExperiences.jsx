import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Utensils, 
  PartyPopper, 
  Trees, 
  Landmark, 
  Palette, 
  Compass, 
  Check, 
  ArrowRight,
  Sparkles,
  X
} from 'lucide-react';
import './StateExperiences.css';

const StateExperiences = ({ state }) => {
  const [activeExpModal, setActiveExpModal] = useState(null);

  // Synthesize rich state-specific experiences
  const experiencePillars = [
    {
      id: 'cuisine',
      title: 'Famous Regional Cuisine',
      category: 'Culinary Traditions',
      icon: Utensils,
      image: state.popularDestinations?.[0]?.image || state.heroImage,
      summary: `Savor the rich, authentic flavors, distinct spices, and traditional recipes native to ${state.name}.`,
      details: Array.isArray(state.famousFood) ? state.famousFood : [state.famousFood || 'Traditional thali and local delicacies'],
      tag: 'Gastronomy'
    },
    {
      id: 'festivals',
      title: 'Living Festivals & Celebrations',
      category: 'Cultural Celebrations',
      icon: PartyPopper,
      image: state.popularDestinations?.[1]?.image || state.heroImage,
      summary: `Vibrant harvest fairs, devotional temple celebrations, and centuries-old folk traditions celebrated in ${state.name}.`,
      details: Array.isArray(state.famousFestivals) ? state.famousFestivals : [state.famousFestivals || 'Regional cultural festivals'],
      tag: 'Festivals'
    },
    {
      id: 'nature',
      title: 'Nature & Wildlife Sanctuaries',
      category: 'Biodiversity & Safari',
      icon: Trees,
      image: state.popularDestinations?.[2]?.image || state.heroImage,
      summary: state.natureWildlife || `Untouched national parks, pristine biosphere reserves, and diverse wildlife habitats across ${state.name}.`,
      details: [state.natureWildlife || 'Protected forest reserves and endemic flora and fauna'],
      tag: 'Wildlife'
    },
    {
      id: 'heritage',
      title: 'Monumental Heritage & Architecture',
      category: 'Historic Wonders',
      icon: Landmark,
      image: state.heroImage,
      summary: state.cultureHeritage || `Towering temple gopurams, grand royal fortresses, and UNESCO World Heritage sanctuaries in ${state.name}.`,
      details: [state.cultureHeritage || 'Ancient stone temples, fortresses, and royal architectural marvels'],
      tag: 'Architecture'
    },
    {
      id: 'crafts',
      title: 'Traditional Crafts & Handlooms',
      category: 'Artisanal Legacy',
      icon: Palette,
      image: state.popularDestinations?.[3]?.image || state.heroImage,
      summary: state.traditionalCrafts || `Master artisanal handlooms, GI-tagged silks, metalcraft, and generational folk arts of ${state.name}.`,
      details: [state.traditionalCrafts || 'Intricate handloom weaves, folk paintings, and handmade crafts'],
      tag: 'Handicrafts'
    },
    {
      id: 'adventure',
      title: 'Outdoor & Adventure Escapes',
      category: 'Thrills & Trails',
      icon: Compass,
      image: state.popularDestinations?.[4]?.image || state.heroImage,
      summary: `Exciting trails, trekking routes, river excursions, and wilderness safaris across the varied terrains of ${state.name}.`,
      details: Array.isArray(state.adventureActivities) ? state.adventureActivities : [state.adventureActivities || 'Mountain trekking and outdoor expeditions'],
      tag: 'Adventure'
    }
  ];

  return (
    <section className="state-experiences-section" id="experiences">
      <div className="container">
        <div className="experiences-header-wrap text-center">
          <span className="exp-section-eyebrow">Local Culture</span>
          <h2 className="exp-section-title">Experiences in {state.name}</h2>
          <p className="exp-section-subtitle">
            Food, festivals, wildlife, architecture, crafts, and outdoor activities across {state.name}.
          </p>
        </div>

        {/* 6 Experience Cards Grid */}
        <div className="experiences-grid-3">
          {experiencePillars.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <motion.div
                key={item.id}
                className="exp-interactive-card"
                onClick={() => setActiveExpModal(item)}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="exp-card-media">
                  <img src={item.image} alt={item.title} className="exp-img-cover" loading="lazy" />
                  <div className="exp-media-scrim" />
                  <span className="exp-card-badge">{item.tag}</span>
                  <div className="exp-floating-icon">
                    <IconComponent size={18} />
                  </div>
                </div>

                <div className="exp-card-body">
                  <span className="exp-cat-label">{item.category}</span>
                  <h3 className="exp-card-title">{item.title}</h3>
                  <p className="exp-card-summary">{item.summary}</p>

                  <div className="exp-card-link-btn">
                    <span>Explore Details</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Experience Detail Modal */}
      <AnimatePresence>
        {activeExpModal && (
          <div className="dest-modal-overlay" onClick={() => setActiveExpModal(null)}>
            <motion.div 
              className="exp-modal-box"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <button 
                className="modal-close-btn" 
                onClick={() => setActiveExpModal(null)}
              >
                <X size={20} />
              </button>

              <div className="exp-modal-header-image">
                <img src={activeExpModal.image} alt={activeExpModal.title} />
                <div className="exp-modal-scrim" />
                <div className="exp-modal-caption">
                  <span className="exp-card-badge">{activeExpModal.tag}</span>
                  <h2>{activeExpModal.title}</h2>
                  <span>{state.name} Heritage</span>
                </div>
              </div>

              <div className="exp-modal-body">
                <p className="exp-modal-intro">{activeExpModal.summary}</p>

                <div className="exp-details-list-wrap">
                  <h4>Signature Highlights & Experiences:</h4>
                  <ul className="exp-bullets-list">
                    {activeExpModal.details.map((point, i) => (
                      <li key={i}>
                        <Sparkles size={14} className="bullet-sparkle" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-modal-footer-btn">
                  <button className="btn-primary" onClick={() => setActiveExpModal(null)}>
                    <span>Back to Exploration</span>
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

export default StateExperiences;
