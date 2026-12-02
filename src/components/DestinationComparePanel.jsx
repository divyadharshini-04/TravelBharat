import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, X, Trash2, Calendar, ArrowRight, Plus } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { destinationsData } from '../data/destinationsData';
import { getDestinationExtras } from '../data/destinationExtrasData';
import './DestinationComparePanel.css';

const DestinationComparePanel = () => {
  const {
    compareItems,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    isCompareOpen,
    setIsCompareOpen,
    limitNotice,
    maxCompare
  } = useCompare();

  if (compareItems.length === 0 && !isCompareOpen) {
    return null;
  }

  const availableToAdd = destinationsData.filter(
    (d) => !compareItems.some((c) => (c.slug || c.id) === d.slug)
  );

  return (
    <>
      {/* Floating Sticky Bottom Comparison Tray */}
      <div className="compare-tray-dock" role="region" aria-label="Destination comparison bar">
        <div className="container compare-tray-inner">
          <div className="compare-tray-left">
            <div className="compare-tray-label">
              <Scale size={16} />
              <span>Compare ({compareItems.length}/{maxCompare})</span>
            </div>

            <div className="compare-tray-chips">
              {compareItems.map((item) => (
                <span key={item.slug || item.id} className="compare-tray-chip">
                  <span>{item.name}</span>
                  <button
                    type="button"
                    onClick={() => removeFromCompare(item.slug || item.id)}
                    aria-label={`Remove ${item.name} from comparison`}
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {limitNotice && <span className="compare-limit-alert">{limitNotice}</span>}

          <div className="compare-tray-actions">
            <button
              type="button"
              className="btn-primary compare-open-btn"
              onClick={() => setIsCompareOpen(true)}
            >
              <span>Compare Destinations</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="compare-clear-btn"
              onClick={clearCompare}
              aria-label="Clear comparison list"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Table Modal */}
      {isCompareOpen && (
        <div
          className="compare-modal-backdrop"
          onClick={() => setIsCompareOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-heading"
        >
          <div className="compare-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="compare-modal-header">
              <div>
                <h2 id="compare-modal-heading">Destination Comparison</h2>
                <p>Side-by-side overview of up to {maxCompare} destinations. Budget figures are indicative per-person daily estimates.</p>
              </div>
              <button
                type="button"
                className="compare-close-btn"
                onClick={() => setIsCompareOpen(false)}
                aria-label="Close comparison table"
              >
                <X size={20} />
              </button>
            </div>

            {compareItems.length < maxCompare && availableToAdd.length > 0 && (
              <div className="compare-add-bar">
                <label htmlFor="compare-add-select">
                  <Plus size={14} /> Add another destination to compare:
                </label>
                <select
                  id="compare-add-select"
                  defaultValue=""
                  onChange={(e) => {
                    const match = destinationsData.find((d) => d.slug === e.target.value);
                    if (match) toggleCompare(match);
                    e.target.value = '';
                  }}
                >
                  <option value="" disabled>
                    Select a destination...
                  </option>
                  {availableToAdd.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name} ({d.state})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {compareItems.length === 0 ? (
              <div className="compare-empty-panel">
                <p>No destinations selected for comparison yet.</p>
              </div>
            ) : (
              <div className="compare-table-scroll">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th scope="col">Criteria</th>
                      {compareItems.map((item) => (
                        <th key={item.slug || item.id} scope="col">
                          <div className="compare-col-head">
                            <img
                              src={item.heroImage || '/images/destinations/mysore-palace.jpg'}
                              alt={item.name}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                              }}
                            />
                            <div className="compare-col-title-row">
                              <Link
                                to={`/destination/${item.slug || item.id}`}
                                onClick={() => setIsCompareOpen(false)}
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                className="compare-remove-col-btn"
                                onClick={() => removeFromCompare(item.slug || item.id)}
                                title={`Remove ${item.name}`}
                                aria-label={`Remove ${item.name}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <span className="compare-col-state">{item.state}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Region</th>
                      {compareItems.map((item) => (
                        <td key={item.slug || item.id}>{item.region || 'India'}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Travel Category</th>
                      {compareItems.map((item) => (
                        <td key={item.slug || item.id}>
                          <span className="compare-cat-badge">{item.category || 'Heritage'}</span>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Best Time to Visit</th>
                      {compareItems.map((item) => (
                        <td key={item.slug || item.id}>{item.bestTimeToVisit || 'October to March'}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Ideal Trip Duration</th>
                      {compareItems.map((item) => (
                        <td key={item.slug || item.id}>{item.idealDuration || '3 - 4 Days'}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Estimated Travel Budget (Indicative)</th>
                      {compareItems.map((item) => {
                        const extras = getDestinationExtras(item);
                        const perDay = extras?.indicativeDailyBudgetInr || 4200;
                        return (
                          <td key={item.slug || item.id}>
                            <strong className="compare-budget-val">
                              ₹{perDay.toLocaleString('en-IN')} / day
                            </strong>
                            <span className="compare-budget-note">Indicative per person (stay, food, local transit)</span>
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <th scope="row">Famous Attractions</th>
                      {compareItems.map((item) => (
                        <td key={item.slug || item.id}>
                          <ul className="compare-attr-list">
                            {(item.keyAttractions || []).slice(0, 4).map((attr, idx) => (
                              <li key={idx}>{attr.title || attr}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Actions</th>
                      {compareItems.map((item) => (
                        <td key={item.slug || item.id}>
                          <div className="compare-cell-actions">
                            <Link
                              to={`/destination/${item.slug || item.id}`}
                              className="btn-outline compare-cell-btn"
                              onClick={() => setIsCompareOpen(false)}
                            >
                              View Guide
                            </Link>
                            <Link
                              to={`/trip-planner?dest=${encodeURIComponent(item.name)}`}
                              className="btn-primary compare-cell-btn"
                              onClick={() => setIsCompareOpen(false)}
                            >
                              <Calendar size={14} />
                              <span>Plan Trip</span>
                            </Link>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default DestinationComparePanel;
