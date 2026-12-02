import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Calendar, MapPin, ArrowRight, Heart } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import './SavedDrawer.css';

const SavedDrawer = () => {
  const { savedItems, toggleSave, clearSaved, isSavedDrawerOpen, setIsSavedDrawerOpen } = useSaved();
  const navigate = useNavigate();

  if (!isSavedDrawerOpen) return null;

  const handleStartTripWithSaved = () => {
    setIsSavedDrawerOpen(false);
    const names = savedItems.map((i) => i.name).filter(Boolean).slice(0, 4).join(',');
    navigate(names ? `/trip-planner?dest=${encodeURIComponent(names)}` : '/trip-planner');
  };

  const handleOpenDestination = (item) => {
    setIsSavedDrawerOpen(false);
    if (item.itemType === 'state') {
      navigate(`/destinations/state/${item.slug || item.id}`);
    } else {
      navigate(`/destination/${item.slug || item.id}`);
    }
  };

  const handleOpenWishlistPage = () => {
    setIsSavedDrawerOpen(false);
    navigate('/wishlist');
  };

  return (
    <div className="saved-drawer-overlay" onClick={() => setIsSavedDrawerOpen(false)}>
      <div className="saved-drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="saved-drawer-header">
          <div className="saved-header-title-wrap">
            <Heart size={20} className="header-heart-icon" />
            <h3 className="saved-drawer-title">Saved Destinations</h3>
            <span className="saved-count-pill">{savedItems.length}</span>
          </div>
          <button 
            className="close-drawer-icon" 
            onClick={() => setIsSavedDrawerOpen(false)}
            aria-label="Close saved drawer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="saved-drawer-body">
          {savedItems.length === 0 ? (
            <div className="empty-saved-state">
              <div className="empty-saved-icon">
                <Heart size={36} />
              </div>
              <h4>No Saved Places Yet</h4>
              <p>
                Save destinations using the heart icon to build your trip list.
              </p>
              <button 
                className="btn-primary start-exploring-btn"
                onClick={() => {
                  setIsSavedDrawerOpen(false);
                  navigate('/destinations');
                }}
              >
                Explore Destinations
              </button>
            </div>
          ) : (
            <div className="saved-items-list">
              <div className="saved-actions-top">
                <span className="saved-subtitle">Saved places</span>
                <button className="clear-all-saved-btn" onClick={clearSaved}>
                  <Trash2 size={13} /> Clear All
                </button>
              </div>

              {savedItems.map((item) => (
                <div key={item.id || item.slug} className="saved-destination-card">
                  <img 
                    src={item.heroImage} 
                    alt={item.name} 
                    className="saved-card-thumb" 
                    onClick={() => handleOpenDestination(item)}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/destinations/mysore-palace.jpg';
                    }}
                  />
                  <div className="saved-card-info" onClick={() => handleOpenDestination(item)}>
                    <h5 className="saved-card-name">{item.name}</h5>
                    <span className="saved-card-location">
                      <MapPin size={12} /> {item.city || item.state}, {item.state}
                    </span>
                    {item.category && (
                      <span className="saved-category-tag">{item.category}</span>
                    )}
                  </div>
                  <button 
                    className="remove-saved-item-btn" 
                    onClick={() => toggleSave(item)}
                    title="Remove from saved"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer CTA */}
        <div className="saved-drawer-footer">
          <button
            type="button"
            className="btn-outline"
            style={{ width: '100%', marginBottom: savedItems.length > 0 ? '8px' : '0' }}
            onClick={handleOpenWishlistPage}
          >
            <span>Open Wishlist Page</span>
            <ArrowRight size={15} />
          </button>
          {savedItems.length > 0 && (
            <button 
              className="btn-primary plan-with-saved-btn" 
              onClick={handleStartTripWithSaved}
            >
              <Calendar size={16} />
              <span>Plan Trip with Saved Places ({savedItems.length})</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedDrawer;
