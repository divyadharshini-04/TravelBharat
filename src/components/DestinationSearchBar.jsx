import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Search, 
  ChevronDown, 
  Check, 
  X, 
  ArrowRight, 
  AlertCircle,
  Compass
} from 'lucide-react';
import { statesData } from '../data/statesData.js';
import './DestinationSearchBar.css';

const DestinationSearchBar = ({ currentState, onExplore }) => {
  const navigate = useNavigate();

  // State selection: starts as null to display placeholder "Choose a State or Union Territory"
  const [selectedState, setSelectedState] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [validationError, setValidationError] = useState('');

  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  // Close dropdown on click outside or escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Autofocus search input when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    } else {
      setSearchQuery('');
    }
  }, [isOpen]);

  // Filter states based on search query
  const filteredStates = useMemo(() => {
    if (!searchQuery.trim()) return statesData;
    const q = searchQuery.toLowerCase().trim();
    return statesData.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.capital?.toLowerCase().includes(q) ||
        s.region?.toLowerCase().includes(q) ||
        s.tagline?.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Group states by region for clean organized display
  const regionOrder = [
    'North India',
    'South India',
    'West India',
    'East India',
    'Central India',
    'North East India'
  ];

  const groupedStates = useMemo(() => {
    if (searchQuery.trim()) {
      return null; // flat list during search
    }
    const groups = {};
    regionOrder.forEach((r) => {
      groups[r] = statesData.filter((s) => s.region === r);
    });
    return groups;
  }, [searchQuery]);

  // Handle select state
  const handleSelect = (stateItem) => {
    setSelectedState(stateItem);
    setIsOpen(false);
    setValidationError('');
  };

  // Clear selected state
  const handleClear = (e) => {
    e.stopPropagation();
    setSelectedState(null);
    setValidationError('');
  };

  // Handle explore button click
  const handleExplore = (e) => {
    e.preventDefault();
    if (!selectedState) {
      setValidationError('Please choose a State or Union Territory first');
      setIsOpen(true);
      setTimeout(() => {
        setValidationError('');
      }, 3500);
      return;
    }

    setValidationError('');
    navigate(`/destinations/state/${selectedState.slug}`);
    if (onExplore) {
      onExplore(selectedState);
    }
  };

  return (
    <div className="destination-search-bar-wrap" ref={containerRef}>
      <form onSubmit={handleExplore} className="simple-search-bar-container" role="search">
        
        {/* STATE / UT SELECTOR TRIGGER */}
        <div 
          className={`state-selector-field ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen(!isOpen);
            }
          }}
        >
          <div className="state-selector-icon-wrap">
            <MapPin size={20} className="state-pin-icon" />
          </div>

          <div className="state-selector-text-col">
            <span className="state-selector-label">EXPLORE INDIA</span>
            {selectedState ? (
              <div className="state-selector-value-wrap">
                <span className="state-selected-name">{selectedState.name}</span>
                <span className="state-selected-sub">
                  {selectedState.type} • {selectedState.region}
                </span>
              </div>
            ) : (
              <span className="state-selector-placeholder">
                Choose a State or Union Territory
              </span>
            )}
          </div>

          <div className="state-selector-actions">
            {selectedState && (
              <button 
                type="button" 
                className="state-clear-btn" 
                onClick={handleClear}
                aria-label="Clear selection"
                title="Clear selection"
              >
                <X size={15} />
              </button>
            )}
            <ChevronDown size={18} className={`state-chevron-icon ${isOpen ? 'open' : ''}`} />
          </div>
        </div>

        {/* EXPLORE DESTINATION BUTTON */}
        <button type="submit" className="btn-simple-explore">
          <Compass size={18} className="explore-btn-compass" />
          <span className="explore-btn-text">Explore Destination</span>
          <ArrowRight size={16} className="explore-btn-arrow" />
        </button>
      </form>

      {/* VALIDATION MESSAGE */}
      {validationError && (
        <div className="state-validation-message" role="alert">
          <AlertCircle size={15} className="validation-icon" />
          <span>{validationError}</span>
        </div>
      )}

      {/* SEARCHABLE DROPDOWN MENU */}
      {isOpen && (
        <div className="state-dropdown-menu" role="listbox">
          {/* SEARCH INPUT HEADER */}
          <div className="dropdown-search-header">
            <Search size={16} className="dropdown-search-icon" />
            <input 
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by state name, capital, or region..."
              className="dropdown-search-input"
              onClick={(e) => e.stopPropagation()}
            />
            {searchQuery && (
              <button 
                type="button" 
                className="dropdown-search-clear"
                onClick={(e) => {
                  e.stopPropagation();
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* DROPDOWN STATES LIST */}
          <div className="dropdown-options-scroll">
            {searchQuery.trim() ? (
              // FILTERED RESULTS VIEW
              filteredStates.length > 0 ? (
                <div className="dropdown-flat-list">
                  <div className="dropdown-section-header">
                    <span>MATCHING DESTINATIONS ({filteredStates.length})</span>
                  </div>
                  {filteredStates.map((st) => (
                    <button
                      key={st.slug}
                      type="button"
                      className={`dropdown-state-option ${selectedState?.slug === st.slug ? 'selected' : ''}`}
                      onClick={() => handleSelect(st)}
                    >
                      <div className="state-option-main">
                        <strong className="state-option-name">{st.name}</strong>
                        <span className="state-option-meta">
                          {st.capital ? `Capital: ${st.capital} • ` : ''}{st.region}
                        </span>
                      </div>
                      <span className={`state-type-badge ${st.type === 'State' ? 'type-state' : 'type-ut'}`}>
                        {st.type === 'State' ? 'State' : 'UT'}
                      </span>
                      {selectedState?.slug === st.slug && (
                        <Check size={16} className="state-option-check" />
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="dropdown-empty-state">
                  <span>No states or territories match "{searchQuery}"</span>
                </div>
              )
            ) : (
              // GROUPED BY REGIONS VIEW (All 28 States & 8 Union Territories)
              Object.entries(groupedStates || {}).map(([region, states]) => (
                <div key={region} className="dropdown-region-group">
                  <div className="dropdown-section-header">
                    <span>{region.toUpperCase()}</span>
                    <span className="region-count">{states.length}</span>
                  </div>
                  <div className="dropdown-region-items">
                    {states.map((st) => (
                      <button
                        key={st.slug}
                        type="button"
                        className={`dropdown-state-option ${selectedState?.slug === st.slug ? 'selected' : ''}`}
                        onClick={() => handleSelect(st)}
                      >
                        <div className="state-option-main">
                          <strong className="state-option-name">{st.name}</strong>
                          <span className="state-option-meta">
                            {st.type === 'State' ? 'State' : 'Union Territory'} • {st.capital || st.region}
                          </span>
                        </div>
                        <span className={`state-type-badge ${st.type === 'State' ? 'type-state' : 'type-ut'}`}>
                          {st.type === 'State' ? 'State' : 'UT'}
                        </span>
                        {selectedState?.slug === st.slug && (
                          <Check size={16} className="state-option-check" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* DROPDOWN FOOTER */}
          <div className="dropdown-menu-footer">
            <span>All 28 States & 8 Union Territories of India</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationSearchBar;
