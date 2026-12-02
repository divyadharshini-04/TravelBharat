import React from 'react';
import HolidayPackages from './HolidayPackages';

/**
 * StatePackages Component
 * Reusable Section 3 component displaying curated travel packages with frontend filters for any Indian state or UT.
 */
const StatePackages = ({ state }) => {
  return <HolidayPackages state={state} />;
};

export default StatePackages;
