import React from 'react';
import CinematicStateHero from './CinematicStateHero';

/**
 * StateHero Component
 * Delegates to the full-screen cinematic destination opening component.
 */
const StateHero = ({ state }) => {
  return <CinematicStateHero state={state} />;
};

export default StateHero;
