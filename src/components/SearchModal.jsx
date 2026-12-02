import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, MapPin, Compass, ArrowRight, Sparkles } from 'lucide-react';
import { destinationsData } from '../data/destinationsData';
import { statesData } from '../data/statesData';
import { experiencesData } from '../data/experiencesData';
import './SearchModal.css';

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ destinations: [], states: [], experiences: [] });
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
      setResults({ destinations: [], states: [], experiences: [] });
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      setResults({ destinations: [], states: [], experiences: [] });
      return;
    }

    const matchedDestinations = destinationsData.filter((d) => 
      (d.name || '').toLowerCase().includes(trimmed) ||
      (d.city || '').toLowerCase().includes(trimmed) ||
      (d.state || '').toLowerCase().includes(trimmed) ||
      (d.category || '').toLowerCase().includes(trimmed)
    ).slice(0, 5);

    const matchedStates = statesData.filter((s) => 
      (s.name || '').toLowerCase().includes(trimmed) ||
      (s.capital || '').toLowerCase().includes(trimmed) ||
      (s.region || '').toLowerCase().includes(trimmed) ||
      (s.tagline || '').toLowerCase().includes(trimmed)
    ).slice(0, 5);

    const matchedExperiences = experiencesData.filter((e) => 
      (e.title || '').toLowerCase().includes(trimmed) ||
      (e.subtitle || '').toLowerCase().includes(trimmed) ||
      (e.desc || e.description || '').toLowerCase().includes(trimmed)
    ).slice(0, 4);

    setResults({
      destinations: matchedDestinations,
      states: matchedStates,
      experiences: matchedExperiences
    });
  }, [query]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelect = (url) => {
    onClose();
    navigate(url);
  };

  const totalResults = results.destinations.length + results.states.length + results.experiences.length;

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="search-input-header">
          <Search size={22} className="search-input-icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-main-input"
            placeholder="Search destinations, states, experiences, monuments..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="clear-query-btn" onClick={() => setQuery('')} aria-label="Clear query">
              <X size={18} />
            </button>
          )}
          <button className="close-search-btn" onClick={onClose} aria-label="Close search">
            ESC
          </button>
        </div>

        {/* Quick Suggestion Chips when query is empty */}
        {!query && (
          <div className="search-suggestions-panel">
            <span className="search-panel-label">Popular Searches:</span>
            <div className="search-chips-wrap">
              {['Taj Mahal', 'Varanasi Ghats', 'Kerala Backwaters', 'Goa', 'Jaipur', 'Ladakh', 'Meghalaya', 'Hampi', 'Kaziranga'].map((chip) => (
                <button
                  key={chip}
                  className="search-chip"
                  onClick={() => setQuery(chip)}
                >
                  <MapPin size={13} />
                  <span>{chip}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Container */}
        {query && (
          <div className="search-results-panel">
            {totalResults === 0 ? (
              <div className="no-search-results">
                <p>No matches found for "<strong>{query}</strong>"</p>
                <span className="no-results-hint">Try searching for states like "Rajasthan", monuments like "Taj Mahal", or themes like "Wildlife".</span>
              </div>
            ) : (
              <div className="search-results-scroll">
                {/* Destinations Matches */}
                {results.destinations.length > 0 && (
                  <div className="search-result-group">
                    <div className="result-group-title">
                      <MapPin size={14} /> Destinations ({results.destinations.length})
                    </div>
                    <div className="result-items-list">
                      {results.destinations.map((d) => (
                        <div
                          key={d.id}
                          className="search-result-card"
                          onClick={() => handleSelect(`/destination/${d.slug}`)}
                        >
                          <img src={d.heroImage} alt={d.name} className="result-thumb" />
                          <div className="result-info">
                            <div className="result-title-row">
                              <span className="result-title">{d.name}</span>
                              <span className="badge badge-primary">{d.category}</span>
                            </div>
                            <span className="result-location">{d.city}, {d.state}</span>
                          </div>
                          <ArrowRight size={16} className="result-arrow" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* States Matches */}
                {results.states.length > 0 && (
                  <div className="search-result-group">
                    <div className="result-group-title">
                      <Sparkles size={14} /> States & Union Territories ({results.states.length})
                    </div>
                    <div className="result-items-list">
                      {results.states.map((s) => (
                        <div
                          key={s.id}
                          className="search-result-card"
                          onClick={() => handleSelect(`/destinations/state/${s.slug}`)}
                        >
                          <img src={s.heroImage} alt={s.name} className="result-thumb" />
                          <div className="result-info">
                            <div className="result-title-row">
                              <span className="result-title">{s.name}</span>
                              <span className="badge badge-navy">{s.type}</span>
                            </div>
                            <span className="result-location">{s.capital} • {s.region}</span>
                          </div>
                          <ArrowRight size={16} className="result-arrow" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Experiences Matches */}
                {results.experiences.length > 0 && (
                  <div className="search-result-group">
                    <div className="result-group-title">
                      <Compass size={14} /> Travel Experiences ({results.experiences.length})
                    </div>
                    <div className="result-items-list">
                      {results.experiences.map((e) => (
                        <div
                          key={e.id}
                          className="search-result-card"
                          onClick={() => handleSelect(`/experiences/${e.slug || e.id}`)}
                        >
                          <img src={e.image || e.heroImage} alt={e.title} className="result-thumb" />
                          <div className="result-info">
                            <span className="result-title">{e.title}</span>
                            <span className="result-location">{e.subtitle}</span>
                          </div>
                          <ArrowRight size={16} className="result-arrow" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchModal;
