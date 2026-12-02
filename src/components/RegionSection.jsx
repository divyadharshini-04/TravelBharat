import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Compass, Sparkles } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { regionsData } from '../data/regionsData';
import './RegionSection.css';

const RegionSection = () => {
  const [selectedRegion, setSelectedRegion] = useState('north-india');

  const activeRegion = regionsData.find((r) => r.id === selectedRegion) || regionsData[0];

  return (
    <section className="region-section section-padding" id="regions">
      <div className="container">
        <SectionTitle
          eyebrow="Geographical Panorama"
          title="Explore India by Region"
          description="Select a region to uncover its unique topography, historic kingdoms, climate zones, and premier travel circuits."
        />

        {/* Region Selector Tabs */}
        <div className="region-tabs-nav">
          {regionsData.map((reg) => (
            <button
              key={reg.id}
              className={`region-nav-btn ${selectedRegion === reg.id ? 'active' : ''}`}
              onClick={() => setSelectedRegion(reg.id)}
            >
              <span>{reg.name}</span>
            </button>
          ))}
        </div>

        {/* Region Showcase Card */}
        <div className="region-display-card">
          <div className="region-media-col">
            <img 
              src={activeRegion.heroImage} 
              alt={activeRegion.name} 
              className="region-media-image"
            />
            <div className="region-media-scrim" />
            <div className="region-media-caption">
              <span className="region-cap-tag">Region Spotlight</span>
              <h3 className="region-cap-name">{activeRegion.name}</h3>
              <p className="region-cap-slogan">{activeRegion.tagline}</p>
            </div>
          </div>

          <div className="region-details-col">
            <p className="region-narrative">{activeRegion.description}</p>

            {/* States & UTs cluster */}
            <div className="region-states-group">
              <span className="states-group-heading">
                Included States & Territories ({activeRegion.states.length}):
              </span>
              <div className="states-pills-row">
                {activeRegion.states.map((st) => (
                  <Link 
                    key={st.slug} 
                    to={`/destinations/${st.slug}`} 
                    className="state-route-pill"
                    title={`Explore ${st.name}`}
                  >
                    <MapPin size={12} className="pill-pin-icon" />
                    <span>{st.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="region-highlights-group">
              <span className="states-group-heading">Signature Highlights:</span>
              <ul className="region-bullet-list">
                {activeRegion.highlights.map((h, i) => (
                  <li key={i}>
                    <Sparkles size={13} className="bullet-sparkle" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="region-col-cta">
              <Link 
                to={`/destinations?region=${encodeURIComponent(activeRegion.name)}`}
                className="btn-primary"
              >
                <span>Discover {activeRegion.name} Circuits</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionSection;
