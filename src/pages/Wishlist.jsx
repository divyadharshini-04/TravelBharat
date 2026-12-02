import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, MapPin, Trash2, ArrowRight, Calendar, Compass } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import './Wishlist.css';

const Wishlist = () => {
  const { savedItems, toggleSave, clearSaved } = useSaved();
  const [filterType, setFilterType] = useState('all');
  const navigate = useNavigate();

  const filteredItems = useMemo(() => {
    if (filterType === 'all') return savedItems;
    if (filterType === 'states') return savedItems.filter((item) => item.itemType === 'state');
    return savedItems.filter((item) => item.itemType !== 'state');
  }, [savedItems, filterType]);

  const statesCount = useMemo(
    () => savedItems.filter((i) => i.itemType === 'state').length,
    [savedItems]
  );
  const destinationsCount = savedItems.length - statesCount;

  const getItemRoute = (item) => {
    if (item.itemType === 'state') {
      return `/destinations/state/${item.slug || item.id}`;
    }
    return `/destination/${item.slug || item.id}`;
  };

  const handlePlanTrip = () => {
    const names = savedItems.map((i) => i.name).filter(Boolean).slice(0, 5).join(',');
    navigate(names ? `/trip-planner?dest=${encodeURIComponent(names)}` : '/trip-planner');
  };

  return (
    <div className="wishlist-page">
      <section className="wishlist-hero">
        <div className="container wishlist-hero-inner">
          <div>
            <span className="dest-page-eyebrow">Saved Places</span>
            <h1 className="dest-page-title">Your Travel Wishlist</h1>
            <p className="wishlist-hero-subtitle">
              Keep your favourite Indian states and destinations organized here in your browser storage.
            </p>
          </div>

          {savedItems.length > 0 && (
            <div className="wishlist-hero-actions">
              <button type="button" className="btn-primary" onClick={handlePlanTrip}>
                <Calendar size={16} />
                <span>Plan Trip ({savedItems.length})</span>
              </button>
              <button type="button" className="btn-outline-white" onClick={clearSaved}>
                <Trash2 size={15} />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="wishlist-content container section-padding">
        {savedItems.length === 0 ? (
          <div className="wishlist-empty-box">
            <div className="wishlist-empty-icon">
              <Heart size={36} />
            </div>
            <h2>No saved destinations yet</h2>
            <p>
              Tap the heart icon on any state or destination card to build your shortlist for upcoming trips across India.
            </p>
            <div className="wishlist-empty-ctas">
              <Link to="/destinations" className="btn-primary">
                <Compass size={16} />
                <span>Browse Destinations</span>
              </Link>
              <Link to="/destinations?tab=states" className="btn-outline">
                <span>All 36 States &amp; UTs</span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="wishlist-toolbar">
              <div className="wishlist-filter-tabs" role="tablist" aria-label="Filter saved items">
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterType === 'all'}
                  className={`wishlist-tab-btn ${filterType === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterType('all')}
                >
                  All Saved ({savedItems.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterType === 'destinations'}
                  className={`wishlist-tab-btn ${filterType === 'destinations' ? 'active' : ''}`}
                  onClick={() => setFilterType('destinations')}
                >
                  Destinations ({destinationsCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterType === 'states'}
                  className={`wishlist-tab-btn ${filterType === 'states' ? 'active' : ''}`}
                  onClick={() => setFilterType('states')}
                >
                  States &amp; UTs ({statesCount})
                </button>
              </div>
              <span className="wishlist-storage-note">Saved locally in this browser</span>
            </div>

            {filteredItems.length === 0 ? (
              <div className="wishlist-filter-empty">
                <p>No saved items match this filter.</p>
                <button type="button" className="btn-outline" onClick={() => setFilterType('all')}>
                  Show All Saved ({savedItems.length})
                </button>
              </div>
            ) : (
              <div className="destinations-grid-3">
                {filteredItems.map((item) => (
                  <article key={item.id || item.slug} className="wishlist-item-card card-hover">
                    <div className="wishlist-item-media img-zoom-container">
                      <Link to={getItemRoute(item)}>
                        <img
                          src={item.heroImage || '/images/destinations/mysore-palace.jpg'}
                          alt={item.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                          }}
                        />
                      </Link>
                      <span className="wishlist-type-pill">
                        {item.itemType === 'state' ? 'State / UT' : (item.category || 'Destination')}
                      </span>
                      <button
                        type="button"
                        className="wishlist-remove-btn"
                        onClick={() => toggleSave(item)}
                        aria-label={`Remove ${item.name} from wishlist`}
                        title="Remove from Wishlist"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="wishlist-item-body">
                      <div className="wishlist-item-loc">
                        <MapPin size={13} />
                        <span>
                          {item.city ? `${item.city}, ` : ''}
                          {item.state || item.region || 'India'}
                        </span>
                      </div>
                      <h2 className="wishlist-item-title">
                        <Link to={getItemRoute(item)}>{item.name}</Link>
                      </h2>
                      {item.tagline && (
                        <p className="wishlist-item-tagline">{item.tagline}</p>
                      )}
                      <div className="wishlist-item-footer">
                        <Link to={getItemRoute(item)} className="wishlist-link-action">
                          <span>View Guide</span>
                          <ArrowRight size={14} />
                        </Link>
                        <Link
                          to={`/trip-planner?dest=${encodeURIComponent(item.name)}`}
                          className="wishlist-plan-link"
                        >
                          Plan Trip
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default Wishlist;
