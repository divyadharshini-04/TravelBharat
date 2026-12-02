import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Plane, 
  Train, 
  Car, 
  Utensils, 
  Info, 
  MapPin, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import './TravelInformation.css';

const TravelInformation = ({ state }) => {
  const famousFoods = Array.isArray(state.famousFood) ? state.famousFood : [state.famousFood || 'Traditional regional recipes'];
  const nearbyPlaces = Array.isArray(state.nearbyDestinations) ? state.nearbyDestinations : [state.nearbyDestinations || 'Neighboring regions'];

  return (
    <section className="travel-info-section" id="travel-info">
      <div className="container">
        <div className="info-section-header text-center">
          <span className="info-eyebrow">Travel Guide</span>
          <h2 className="info-main-title">Travel Information for {state.name}</h2>
          <p className="info-subtitle">
            Best seasons, transport connections, regional dishes, and visitor tips.
          </p>
        </div>

        <div className="travel-info-cards-grid">
          {/* 1. Best Time to Visit */}
          <div className="info-box-card">
            <div className="info-box-header">
              <div className="info-icon-circle">
                <Calendar size={20} />
              </div>
              <div>
                <span className="box-sub">Climate & Seasons</span>
                <h3 className="box-title">Best Time to Visit</h3>
              </div>
            </div>
            <div className="info-box-body">
              <div className="season-highlight-pill">
                <span>Recommended: {state.bestTimeToVisit}</span>
              </div>
              <p className="box-text">
                Ideal travel windows provide pleasant temperatures for heritage walks, scenic hill climbs, and outdoor festival celebrations.
              </p>
              <div className="season-bullets">
                <div className="season-row">
                  <strong>Winter (Oct - Mar):</strong> Peak sightseeing & temple festivities.
                </div>
                <div className="season-row">
                  <strong>Monsoon (Jun - Sep):</strong> Lush emerald green hills & roaring waterfalls.
                </div>
              </div>
            </div>
          </div>

          {/* 2. How to Reach */}
          <div className="info-box-card">
            <div className="info-box-header">
              <div className="info-icon-circle">
                <Plane size={20} />
              </div>
              <div>
                <span className="box-sub">Connectivity & Transit</span>
                <h3 className="box-title">How to Reach {state.name}</h3>
              </div>
            </div>
            <div className="info-box-body">
              <div className="transit-item">
                <Plane size={15} className="transit-icon" />
                <div>
                  <strong>Airports:</strong>
                  <p>{state.majorAirports}</p>
                </div>
              </div>
              <div className="transit-item">
                <Train size={15} className="transit-icon" />
                <div>
                  <strong>Rail Connectivity:</strong>
                  <p>{state.travelInfo || `Extensive superfast and express rail networks link ${state.name} to major Indian metropolitan hubs.`}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Popular Local Food */}
          <div className="info-box-card">
            <div className="info-box-header">
              <div className="info-icon-circle">
                <Utensils size={20} />
              </div>
              <div>
                <span className="box-sub">Flavors of the Land</span>
                <h3 className="box-title">Popular Local Food</h3>
              </div>
            </div>
            <div className="info-box-body">
              <p className="box-text">Must-try culinary specialties prepared with indigenous spices and heritage recipes:</p>
              <div className="food-pills-wrap">
                {famousFoods.map((f, i) => (
                  <span key={i} className="food-dish-chip">
                    <Utensils size={12} className="dish-icon" />
                    <span>{f}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Travel Tips & Etiquette */}
          <div className="info-box-card">
            <div className="info-box-header">
              <div className="info-icon-circle">
                <Info size={20} />
              </div>
              <div>
                <span className="box-sub">Local Insights</span>
                <h3 className="box-title">Travel Tips & Etiquette</h3>
              </div>
            </div>
            <div className="info-box-body">
              <ul className="tips-checklist">
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>Respect temple dress codes (traditional attire preferred for major sanctums).</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>Pre-book heritage toy trains, safari vehicles, and monument passes online.</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>Stay hydrated and carry sunscreen for coastal or desert destinations.</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>Support local artisans by purchasing handlooms and crafts from authorized state emporiums.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Nearby Destinations Bar */}
        <div className="nearby-circuits-bar">
          <div className="nearby-label-col">
            <MapPin size={18} className="nearby-pin" />
            <span>Connect Your Journey (Nearby States & Circuits):</span>
          </div>
          <div className="nearby-links-col">
            {nearbyPlaces.map((place, i) => (
              <span key={i} className="nearby-dest-tag">
                {place}
              </span>
            ))}
          </div>
          <Link to="/trip-planner" className="btn-primary nearby-plan-cta">
            <span>Customize Journey</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TravelInformation;
