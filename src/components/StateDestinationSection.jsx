import React from 'react';
import DestinationGrid from './DestinationGrid';

/**
 * StateDestinationSection Component
 * Reusable Section 2 component displaying the 6-9 destination cards for any Indian state or UT.
 */
const StateDestinationSection = ({ state }) => {
  return <DestinationGrid state={state} />;
};

export default StateDestinationSection;
