import React, { useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import CinematicStateHero from '../components/CinematicStateHero';
import StateDestinationSection from '../components/StateDestinationSection';
import StatePackages from '../components/StatePackages';
import StateExperiences from '../components/StateExperiences';
import TravelInformation from '../components/TravelInformation';
import ExploreMoreStates from '../components/ExploreMoreStates';
import { getFullStateExplorationData } from '../data/stateExplorationData.js';
import { getStateBySlug } from '../data/statesData.js';

const StateExplorePage = () => {
  const { stateSlug } = useParams();
  const { hash } = useLocation();

  // Scroll to hash section if provided, otherwise scroll to top
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [stateSlug, hash]);

  // Retrieve base state and augmented exploration details
  const baseState = getStateBySlug(stateSlug);
  const stateData = baseState ? getFullStateExplorationData(baseState.slug) : null;

  if (!stateData) {
    return (
      <div className="state-not-found container section-padding" style={{ padding: '120px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>State or Territory Not Found</h2>
        <p style={{ color: '#64748B', marginBottom: '24px' }}>
          We could not find an exploration page matching "{stateSlug}".
        </p>
        <Link to="/destinations?tab=states" className="btn-primary">
          Browse All 36 States & Union Territories
        </Link>
      </div>
    );
  }

  return (
    <div className="state-explore-page">
      {/* SECTION 1: CINEMATIC FULL-SCREEN DESTINATION HERO (Matching Video Reference) */}
      <CinematicStateHero state={stateData} />

      {/* SECTION 2: EXPLORE THE STATE (6-9 Cards Grid based on Bali reference) */}
      <StateDestinationSection state={stateData} />

      {/* SECTION 3: HOLIDAY PACKAGES (Interactive Cards & Filters) */}
      <StatePackages state={stateData} />

      {/* SECTION 4: STATE EXPERIENCES (Food, Festivals, Wildlife, Architecture, Crafts, Adventure) */}
      <StateExperiences state={stateData} />

      {/* SECTION 5: TRAVEL INFORMATION & LOGISTICS (Best time, How to reach, Food, Tips) */}
      <TravelInformation state={stateData} />

      {/* SECTION 6: EXPLORE MORE STATES */}
      <ExploreMoreStates currentStateSlug={stateData.slug} />
    </div>
  );
};

export default StateExplorePage;
