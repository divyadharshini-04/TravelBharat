import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Users,
  Compass,
  Save,
  Sparkles,
  Trash2,
  CheckCircle2,
  Clock,
  Printer,
  Plus,
  Info,
  ArrowUp,
  ArrowDown,
  Wallet,
  CheckSquare,
  RotateCcw,
  Edit3,
  Check,
  AlertCircle,
  StickyNote
} from 'lucide-react';
import { destinationsData } from '../data/destinationsData';
import { statesData } from '../data/statesData';
import { useSaved } from '../context/SavedContext';
import {
  PLANNER_SLOTS,
  DEFAULT_PLANNER_CHECKLIST,
  CHECKLIST_CATEGORY_ORDER,
  parseDestinationsParam,
  getPresetDailyRates,
  calculateBudgetSummary,
  normalizeItinerary,
  buildGeneratedItinerary
} from '../utils/tripPlannerHelpers';
import './TripPlanner.css';

const ACTIVE_ITINERARY_KEY = 'travelbharat_active_itinerary_v1';
const SAVED_TRIPS_KEY = 'travelbharat_saved_trips';
const PLANNER_CHECKLIST_KEY = 'travelbharat_planner_checklist_v1';

const formatInr = (value) =>
  `₹${Math.round(Number(value) || 0).toLocaleString('en-IN')}`;

const TripPlanner = () => {
  const [searchParams] = useSearchParams();
  const { savedItems } = useSaved();

  const paramDest = searchParams.get('dest') || '';
  const paramInterest = searchParams.get('interest') || '';

  const [selectedDestinations, setSelectedDestinations] = useState(() =>
    parseDestinationsParam(paramDest, savedItems)
  );
  const [durationDays, setDurationDays] = useState(4);
  const [travelersType, setTravelersType] = useState('Couple');
  const [travelersCount, setTravelersCount] = useState(2);
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [selectedInterests, setSelectedInterests] = useState(
    paramInterest ? [paramInterest] : ['Heritage & History', 'Food & Gastronomy']
  );
  const [formError, setFormError] = useState('');

  // Workspace View Tab inside Right Panel: 'itinerary' | 'budget' | 'checklist'
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState('itinerary');

  // Active editable itinerary (persisted locally)
  const [generatedItinerary, setGeneratedItinerary] = useState(() => {
    if (paramDest) return null;
    try {
      const storedActive = localStorage.getItem(ACTIVE_ITINERARY_KEY);
      if (storedActive) {
        return normalizeItinerary(JSON.parse(storedActive));
      }
    } catch {
      // Fall back to fresh generation
    }
    return null;
  });

  // Inline Activity Edit & Add State
  const [editingActivity, setEditingActivity] = useState(null); // { day, id, slot, text }
  const [newActivityDrafts, setNewActivityDrafts] = useState({}); // { [dayNum]: { slot, text } }

  // Budget Calculator State (all fields editable)
  const initialBudgetRates = useMemo(
    () => getPresetDailyRates(selectedDestinations[0] || 'Jaipur', destinationsData),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const [budgetDest, setBudgetDest] = useState(selectedDestinations[0] || 'Jaipur');
  const [budgetTravelers, setBudgetTravelers] = useState(travelersCount);
  const [budgetDays, setBudgetDays] = useState(durationDays);
  const [budgetTransport, setBudgetTransport] = useState(initialBudgetRates.transport);
  const [budgetStay, setBudgetStay] = useState(initialBudgetRates.stay);
  const [budgetFood, setBudgetFood] = useState(initialBudgetRates.food);
  const [budgetActivities, setBudgetActivities] = useState(initialBudgetRates.activities);

  // Travel Checklist State (persisted locally)
  const [checklistItems, setChecklistItems] = useState(() => {
    try {
      const stored = localStorage.getItem(PLANNER_CHECKLIST_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fall back to defaults
    }
    return DEFAULT_PLANNER_CHECKLIST;
  });
  const [customChecklistInput, setCustomChecklistInput] = useState('');
  const [customChecklistError, setCustomChecklistError] = useState('');

  // Saved Trips from LocalStorage
  const [savedTrips, setSavedTrips] = useState(() => {
    try {
      const stored = localStorage.getItem(SAVED_TRIPS_KEY);
      return stored ? JSON.parse(stored).map(normalizeItinerary) : [];
    } catch {
      return [];
    }
  });

  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Available Interests
  const allInterests = [
    'Heritage & History',
    'Spiritual & Temples',
    'Nature & Landscapes',
    'Wildlife & Safaris',
    'Adventure & Thrills',
    'Beaches & Coastal',
    'Food & Gastronomy',
    'Arts & Culture',
    'Wellness & Ayurveda'
  ];

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleAddDestination = (destName) => {
    setFormError('');
    if (destName && !selectedDestinations.includes(destName)) {
      setSelectedDestinations([...selectedDestinations, destName]);
    }
  };

  const handleRemoveDestination = (destName) => {
    setSelectedDestinations(selectedDestinations.filter((d) => d !== destName));
  };

  const applyBudgetPreset = (destName, syncDays = null, syncTravelers = null) => {
    const preset = getPresetDailyRates(destName, destinationsData);
    setBudgetDest(destName || preset.sourceName);
    setBudgetTransport(preset.transport);
    setBudgetStay(preset.stay);
    setBudgetFood(preset.food);
    setBudgetActivities(preset.activities);
    if (syncDays !== null) setBudgetDays(syncDays);
    if (syncTravelers !== null) setBudgetTravelers(syncTravelers);
  };

  // Generate Itinerary Logic
  const handleGenerateItinerary = () => {
    if (selectedDestinations.length === 0) {
      setFormError('Please add at least one destination before generating an itinerary.');
      return;
    }
    if (!durationDays || durationDays < 1 || durationDays > 30) {
      setFormError('Please select a valid duration between 1 and 30 days.');
      return;
    }
    if (!travelersCount || travelersCount < 1 || travelersCount > 50) {
      setFormError('Please enter between 1 and 50 travelers.');
      return;
    }

    setFormError('');
    const newPlan = buildGeneratedItinerary({
      destinations: selectedDestinations,
      durationDays,
      travelersType,
      travelersCount,
      startDate,
      interests: selectedInterests,
      destinationsData
    });

    setGeneratedItinerary(newPlan);
    applyBudgetPreset(selectedDestinations[0], durationDays, travelersCount);
    setEditingActivity(null);
  };

  // Initialize first plan if none in storage (or query param passed)
  useEffect(() => {
    if (!generatedItinerary) {
      const initialPlan = buildGeneratedItinerary({
        destinations: selectedDestinations,
        durationDays,
        travelersType,
        travelersCount,
        startDate,
        interests: selectedInterests,
        destinationsData
      });
      setGeneratedItinerary(initialPlan);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist active working itinerary in localStorage
  useEffect(() => {
    if (!generatedItinerary) return;
    try {
      localStorage.setItem(ACTIVE_ITINERARY_KEY, JSON.stringify(generatedItinerary));
    } catch {
      // Ignore storage quota errors
    }
  }, [generatedItinerary]);

  // Persist checklist in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(PLANNER_CHECKLIST_KEY, JSON.stringify(checklistItems));
    } catch {
      // Ignore storage errors
    }
  }, [checklistItems]);

  // Computed Budget Summary
  const budgetSummary = useMemo(
    () =>
      calculateBudgetSummary({
        travelers: budgetTravelers,
        days: budgetDays,
        transport: budgetTransport,
        stay: budgetStay,
        food: budgetFood,
        activities: budgetActivities
      }),
    [budgetTravelers, budgetDays, budgetTransport, budgetStay, budgetFood, budgetActivities]
  );

  // Day / Activity Editing Helpers
  const updateDayObject = (dayNum, updater) => {
    setGeneratedItinerary((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        days: prev.days.map((d) => (d.day === dayNum ? updater(d) : d))
      };
    });
  };

  const handleSaveEditedActivity = () => {
    if (!editingActivity || !editingActivity.text.trim()) return;
    updateDayObject(editingActivity.day, (d) => ({
      ...d,
      activities: d.activities.map((a) =>
        a.id === editingActivity.id
          ? { ...a, slot: editingActivity.slot, text: editingActivity.text.trim() }
          : a
      )
    }));
    setEditingActivity(null);
  };

  const handleRemoveActivity = (dayNum, activityId) => {
    updateDayObject(dayNum, (d) => ({
      ...d,
      activities: d.activities.filter((a) => a.id !== activityId)
    }));
  };

  const handleMoveActivity = (dayNum, index, direction) => {
    const targetIdx = index + direction;
    updateDayObject(dayNum, (d) => {
      if (targetIdx < 0 || targetIdx >= d.activities.length) return d;
      const next = [...d.activities];
      const [moved] = next.splice(index, 1);
      next.splice(targetIdx, 0, moved);
      return { ...d, activities: next };
    });
  };

  const handleAddCustomActivity = (dayNum) => {
    const draft = newActivityDrafts[dayNum] || { slot: 'morning', text: '' };
    if (!draft.text.trim()) return;
    updateDayObject(dayNum, (d) => ({
      ...d,
      activities: [
        ...d.activities,
        {
          id: `custom-${dayNum}-${Date.now()}`,
          slot: draft.slot || 'morning',
          text: draft.text.trim()
        }
      ]
    }));
    setNewActivityDrafts((prev) => ({
      ...prev,
      [dayNum]: { slot: draft.slot || 'morning', text: '' }
    }));
  };

  const handleDayNotesChange = (dayNum, notes) => {
    updateDayObject(dayNum, (d) => ({ ...d, notes }));
  };

  const handleDayTitleChange = (dayNum, title) => {
    updateDayObject(dayNum, (d) => ({ ...d, title }));
  };

  // Checklist Actions
  const toggleChecklistItem = (id) => {
    setChecklistItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleAddChecklistItem = (e) => {
    e.preventDefault();
    const text = customChecklistInput.trim();
    if (!text) {
      setCustomChecklistError('Enter a checklist item before adding.');
      return;
    }
    setCustomChecklistError('');
    setChecklistItems((prev) => [
      ...prev,
      {
        id: `custom-chk-${Date.now()}`,
        category: 'Custom Items',
        text,
        checked: false,
        custom: true
      }
    ]);
    setCustomChecklistInput('');
  };

  const handleRemoveChecklistItem = (id) => {
    setChecklistItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetChecklist = () => {
    setChecklistItems(DEFAULT_PLANNER_CHECKLIST.map((i) => ({ ...i, checked: false })));
  };

  const completedChecklistCount = checklistItems.filter((i) => i.checked).length;
  const checklistProgressPct = checklistItems.length
    ? Math.round((completedChecklistCount / checklistItems.length) * 100)
    : 0;

  // Save Trip to LocalStorage (with snapshot of estimated budget)
  const handleSaveTripLocally = () => {
    if (!generatedItinerary) return;
    const planWithSnapshot = {
      ...generatedItinerary,
      budgetSnapshot: {
        totalCost: budgetSummary.totalCost,
        perPersonCost: budgetSummary.perPersonCost,
        travelers: budgetSummary.travelers,
        days: budgetSummary.days
      }
    };
    const updated = [planWithSnapshot, ...savedTrips.filter((t) => t.id !== generatedItinerary.id)];
    setSavedTrips(updated);
    try {
      localStorage.setItem(SAVED_TRIPS_KEY, JSON.stringify(updated));
      setSaveSuccessMsg('Itinerary and estimated budget saved locally in your browser!');
      setTimeout(() => setSaveSuccessMsg(''), 4000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteSavedTrip = (tripId) => {
    const updated = savedTrips.filter((t) => t.id !== tripId);
    setSavedTrips(updated);
    try {
      localStorage.setItem(SAVED_TRIPS_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="trip-planner-page">
      {/* Page Header */}
      <section className="planner-page-hero">
        <div className="container planner-hero-grid">
          <div className="planner-hero-left">
            <span className="dest-page-eyebrow">Itinerary Builder</span>
            <h1 className="dest-page-title">Trip Planner</h1>
            <p className="planner-hero-subtitle">
              Build a practical day-by-day route across India’s cities, heritage regions, hills, and coastal destinations.
            </p>
            <div className="planner-hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => document.getElementById('planner-workspace')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Start Planning</span>
              </button>
              <span className="demo-disclaimer-pill">
                <Info size={14} />
                <span>Saved locally in your browser — no bookings or payments</span>
              </span>
            </div>
          </div>

          <div className="planner-hero-card">
            <span className="planner-card-kicker">How it works</span>
            <div className="planner-steps-list">
              <div className="planner-step-item">
                <span className="planner-step-num">01</span>
                <div>
                  <strong>Choose destinations</strong>
                  <p>Pick one or multiple states and cities from the catalog or your saved list.</p>
                </div>
              </div>
              <div className="planner-step-item">
                <span className="planner-step-num">02</span>
                <div>
                  <strong>Set duration &amp; interests</strong>
                  <p>Adjust travel days, group type, and focus areas such as heritage, nature, or food.</p>
                </div>
              </div>
              <div className="planner-step-item">
                <span className="planner-step-num">03</span>
                <div>
                  <strong>Review, print, or save</strong>
                  <p>Get a structured daily schedule with morning, afternoon, evening, and meal ideas.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="planner-workspace" className="container section-padding">
        {/* Save confirmation banner */}
        {saveSuccessMsg && (
          <div className="save-confirmation-banner">
            <CheckCircle2 size={18} />
            <span>{saveSuccessMsg}</span>
          </div>
        )}

        <div className="planner-workspace-grid">
          {/* STEP 1: PLANNER CONFIGURATION PANEL */}
          <div className="planner-config-panel">
            <h3 className="config-panel-title">
              <Compass size={20} className="title-icon" /> Plan Your Journey
            </h3>

            {/* Destination Selection */}
            <div className="config-form-group">
              <label className="form-label">
                <MapPin size={15} /> Primary Destinations
              </label>
              
              {/* Selected Pills */}
              <div className="selected-dest-pills">
                {selectedDestinations.map((d) => (
                  <span key={d} className="selected-dest-tag">
                    {d}
                    <button 
                      type="button" 
                      onClick={() => handleRemoveDestination(d)}
                      aria-label={`Remove ${d}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              {/* Quick Add from Catalog */}
              <div className="quick-add-dest-row">
                <select 
                  className="config-select"
                  onChange={(e) => {
                    handleAddDestination(e.target.value);
                    e.target.value = '';
                  }}
                  defaultValue=""
                >
                  <option value="" disabled>+ Add another destination from catalog...</option>
                  {destinationsData.map((d) => (
                    <option key={d.id} value={d.name}>{d.name} ({d.state})</option>
                  ))}
                  {statesData.map((s) => (
                    <option key={s.id} value={s.name}>{s.name} (State)</option>
                  ))}
                </select>
              </div>

              {/* Saved Items Quick Import */}
              {savedItems.length > 0 && (
                <div className="saved-import-block">
                  <span className="saved-import-label">Quick Add From Your Saved Items:</span>
                  <div className="saved-import-chips">
                    {savedItems.map((item) => (
                      <button
                        key={item.id || item.slug}
                        type="button"
                        className="import-chip-btn"
                        onClick={() => handleAddDestination(item.name)}
                      >
                        + {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Travel Dates & Duration */}
            <div className="config-row-2">
              <div className="config-form-group">
                <label className="form-label">
                  <Calendar size={15} /> Start Date
                </label>
                <input 
                  type="date" 
                  className="config-input"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div className="config-form-group">
                <label className="form-label">
                  <Clock size={15} /> Duration (Days)
                </label>
                <select 
                  className="config-select"
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                >
                  <option value={2}>2 Days (Weekend Getaway)</option>
                  <option value={3}>3 Days (Long Weekend)</option>
                  <option value={4}>4 Days (Popular)</option>
                  <option value={5}>5 Days (Comprehensive)</option>
                  <option value={7}>7 Days (1 Week Odyssey)</option>
                  <option value={10}>10 Days (Grand Circuit)</option>
                </select>
              </div>
            </div>

            {/* Travelers Count & Type */}
            <div className="config-row-2">
              <div className="config-form-group">
                <label className="form-label">
                  <Users size={15} /> Party Type
                </label>
                <select 
                  className="config-select"
                  value={travelersType}
                  onChange={(e) => setTravelersType(e.target.value)}
                >
                  <option value="Solo">Solo Traveler</option>
                  <option value="Couple">Couple / Partners</option>
                  <option value="Family">Family with Children</option>
                  <option value="Friends">Group of Friends</option>
                </select>
              </div>

              <div className="config-form-group">
                <label className="form-label">
                  Number of Travelers
                </label>
                <input 
                  type="number" 
                  min={1} 
                  max={20}
                  className="config-input"
                  value={travelersCount}
                  onChange={(e) => setTravelersCount(Number(e.target.value))}
                />
              </div>
            </div>

            {/* Travel Interests */}
            <div className="config-form-group">
              <label className="form-label">
                <Sparkles size={15} /> Travel Interests
              </label>
              <div className="interests-checkboxes-grid">
                {allInterests.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    className={`interest-check-btn ${selectedInterests.includes(interest) ? 'active' : ''}`}
                    onClick={() => toggleInterest(interest)}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            {formError && (
              <div className="planner-form-error" role="alert">
                <AlertCircle size={16} />
                <span>{formError}</span>
              </div>
            )}

            {/* Generate Action Button */}
            <button
              type="button"
              className="btn-primary full-width-btn generate-itinerary-btn"
              onClick={handleGenerateItinerary}
            >
              <span>Generate Itinerary</span>
            </button>
          </div>

          {/* STEP 2: ITINERARY, BUDGET & CHECKLIST WORKSPACE */}
          <div className="planner-itinerary-panel">
            {/* Workspace Module Switcher */}
            <div className="planner-workspace-tabs" role="tablist" aria-label="Trip Planner tools">
              <button
                type="button"
                role="tab"
                aria-selected={activeWorkspaceTab === 'itinerary'}
                className={`planner-ws-tab ${activeWorkspaceTab === 'itinerary' ? 'active' : ''}`}
                onClick={() => setActiveWorkspaceTab('itinerary')}
              >
                <Compass size={16} />
                <span>Itinerary Builder</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeWorkspaceTab === 'budget'}
                className={`planner-ws-tab ${activeWorkspaceTab === 'budget' ? 'active' : ''}`}
                onClick={() => setActiveWorkspaceTab('budget')}
              >
                <Wallet size={16} />
                <span>Budget Calculator</span>
                <span className="tab-pill-meta">{formatInr(budgetSummary.totalCost)}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeWorkspaceTab === 'checklist'}
                className={`planner-ws-tab ${activeWorkspaceTab === 'checklist' ? 'active' : ''}`}
                onClick={() => setActiveWorkspaceTab('checklist')}
              >
                <CheckSquare size={16} />
                <span>Travel Checklist</span>
                <span className="tab-pill-meta">
                  {completedChecklistCount}/{checklistItems.length}
                </span>
              </button>
            </div>

            {/* MODULE 1: EDITABLE ITINERARY */}
            <div className={activeWorkspaceTab === 'itinerary' ? 'ws-pane-active' : 'ws-pane-print-only'}>
              {generatedItinerary ? (
                <div className="itinerary-display-card">
                  {/* Itinerary Header */}
                  <div className="itinerary-header">
                    <div className="itinerary-title-area">
                      <span className="itinerary-badge">Rule-Based Editable Plan</span>
                      <h2 className="itinerary-heading font-serif">
                        {generatedItinerary.destinations.join(' & ')} Itinerary
                      </h2>
                      <div className="itinerary-specs">
                        <span><strong>{generatedItinerary.durationDays} Days</strong></span>
                        <span className="spec-dot">•</span>
                        <span>
                          Starting{' '}
                          <strong>
                            {new Date(generatedItinerary.startDate).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </strong>
                        </span>
                        <span className="spec-dot">•</span>
                        <span>
                          {generatedItinerary.travelersCount} Travelers ({generatedItinerary.travelersType})
                        </span>
                        <span className="spec-dot">•</span>
                        <span>
                          Est. Total: <strong>{formatInr(budgetSummary.totalCost)}</strong> (Indicative)
                        </span>
                      </div>
                    </div>

                    {/* Header Actions: Save & Print / PDF */}
                    <div className="itinerary-actions-header">
                      <button
                        type="button"
                        className="btn-primary itinerary-save-btn"
                        onClick={handleSaveTripLocally}
                        title="Save itinerary to browser storage"
                      >
                        <Save size={16} />
                        <span>Save Trip</span>
                      </button>
                      <button
                        type="button"
                        className="btn-outline itinerary-print-btn"
                        onClick={handlePrint}
                        title="Print or save complete trip plan as PDF"
                      >
                        <Printer size={16} />
                        <span>Print / PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* Day-Wise Editable Timeline */}
                  <div className="itinerary-timeline">
                    {generatedItinerary.days.map((d) => {
                      const draft = newActivityDrafts[d.day] || { slot: 'morning', text: '' };
                      return (
                        <div key={d.day} className="timeline-day-card">
                          <div className="timeline-day-badge font-royal">Day {d.day}</div>

                          <div className="timeline-day-body">
                            <input
                              type="text"
                              className="timeline-day-title-input"
                              value={d.title}
                              onChange={(e) => handleDayTitleChange(d.day, e.target.value)}
                              aria-label={`Edit Day ${d.day} title`}
                            />

                            <div className="time-slots-list">
                              {d.activities.map((act, idx) => {
                                const isEditing =
                                  editingActivity &&
                                  editingActivity.day === d.day &&
                                  editingActivity.id === act.id;
                                const slotMeta =
                                  PLANNER_SLOTS.find((s) => s.id === act.slot) || PLANNER_SLOTS[0];

                                return (
                                  <div
                                    key={act.id}
                                    className={`time-slot ${act.slot === 'culinary' ? 'culinary-slot' : ''}`}
                                  >
                                    <span className={`slot-badge ${act.slot}`}>{slotMeta.label}</span>

                                    {isEditing ? (
                                      <div className="activity-inline-editor">
                                        <select
                                          className="activity-slot-select"
                                          value={editingActivity.slot}
                                          onChange={(e) =>
                                            setEditingActivity((prev) => ({
                                              ...prev,
                                              slot: e.target.value
                                            }))
                                          }
                                        >
                                          {PLANNER_SLOTS.map((s) => (
                                            <option key={s.id} value={s.id}>
                                              {s.label}
                                            </option>
                                          ))}
                                        </select>
                                        <input
                                          type="text"
                                          className="activity-text-input"
                                          value={editingActivity.text}
                                          onChange={(e) =>
                                            setEditingActivity((prev) => ({
                                              ...prev,
                                              text: e.target.value
                                            }))
                                          }
                                        />
                                        <button
                                          type="button"
                                          className="slot-action-btn confirm"
                                          onClick={handleSaveEditedActivity}
                                          title="Save change"
                                        >
                                          <Check size={14} />
                                        </button>
                                      </div>
                                    ) : (
                                      <>
                                        <p className="activity-text-display">{act.text}</p>
                                        <div className="activity-controls">
                                          <button
                                            type="button"
                                            className="slot-action-btn"
                                            disabled={idx === 0}
                                            onClick={() => handleMoveActivity(d.day, idx, -1)}
                                            title="Move up"
                                          >
                                            <ArrowUp size={13} />
                                          </button>
                                          <button
                                            type="button"
                                            className="slot-action-btn"
                                            disabled={idx === d.activities.length - 1}
                                            onClick={() => handleMoveActivity(d.day, idx, 1)}
                                            title="Move down"
                                          >
                                            <ArrowDown size={13} />
                                          </button>
                                          <button
                                            type="button"
                                            className="slot-action-btn"
                                            onClick={() =>
                                              setEditingActivity({
                                                day: d.day,
                                                id: act.id,
                                                slot: act.slot,
                                                text: act.text
                                              })
                                            }
                                            title="Edit activity"
                                          >
                                            <Edit3 size={13} />
                                          </button>
                                          <button
                                            type="button"
                                            className="slot-action-btn delete"
                                            onClick={() => handleRemoveActivity(d.day, act.id)}
                                            title="Remove activity"
                                          >
                                            <Trash2 size={13} />
                                          </button>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            {/* Add Activity Bar */}
                            <div className="add-activity-row">
                              <select
                                className="activity-slot-select"
                                value={draft.slot}
                                onChange={(e) =>
                                  setNewActivityDrafts((prev) => ({
                                    ...prev,
                                    [d.day]: { ...draft, slot: e.target.value }
                                  }))
                                }
                              >
                                {PLANNER_SLOTS.map((s) => (
                                  <option key={s.id} value={s.id}>
                                    {s.label}
                                  </option>
                                ))}
                              </select>
                              <input
                                type="text"
                                className="activity-add-input"
                                placeholder={`Add a custom stop or note to Day ${d.day}...`}
                                value={draft.text}
                                onChange={(e) =>
                                  setNewActivityDrafts((prev) => ({
                                    ...prev,
                                    [d.day]: { ...draft, text: e.target.value }
                                  }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddCustomActivity(d.day);
                                  }
                                }}
                              />
                              <button
                                type="button"
                                className="btn-add-activity"
                                onClick={() => handleAddCustomActivity(d.day)}
                              >
                                <Plus size={14} /> Add
                              </button>
                            </div>

                            {/* Personal Day Notes */}
                            <div className="day-notes-box">
                              <label htmlFor={`notes-day-${d.day}`} className="day-notes-label">
                                <StickyNote size={13} /> Personal Notes (saved locally)
                              </label>
                              <textarea
                                id={`notes-day-${d.day}`}
                                rows={2}
                                className="day-notes-textarea"
                                placeholder="Add train numbers, hotel address, timings, or reminders..."
                                value={d.notes || ''}
                                onChange={(e) => handleDayNotesChange(d.day, e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Itinerary Bottom Note */}
                  <div className="itinerary-bottom-notes">
                    <div className="note-item">
                      <strong>Responsible Travel:</strong> Adhere to temple dress codes, respect photography restrictions, and carry reusable water containers.
                    </div>
                    <div className="note-item">
                      <strong>Emergency Helpline:</strong> Multi-lingual 24x7 Tourist Helpline <strong>1363</strong> (Toll Free across India).
                    </div>
                  </div>
                </div>
              ) : (
                <div className="empty-itinerary-box">
                  <h4>No Itinerary Generated Yet</h4>
                  <p>Configure your destination and preferences on the left and click &ldquo;Generate Itinerary&rdquo;.</p>
                </div>
              )}
            </div>

            {/* MODULE 2: TRAVEL BUDGET CALCULATOR */}
            <div className={activeWorkspaceTab === 'budget' ? 'ws-pane-active' : 'ws-pane-print-only'}>
              <div className="planner-subpanel-card">
                <div className="subpanel-header-row">
                  <div>
                    <span className="itinerary-badge">Indicative Budget Estimate</span>
                    <h2 className="subpanel-title">Travel Budget Calculator</h2>
                    <p className="subpanel-desc">
                      Edit daily per-person category values below to estimate your trip cost in Indian Rupees (INR).
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={handlePrint}
                    title="Print / Save budget with itinerary as PDF"
                  >
                    <Printer size={15} /> Print / PDF
                  </button>
                </div>

                <div className="budget-disclaimer-banner">
                  <Info size={16} />
                  <span>
                    <strong>Indicative Planning Estimate Only:</strong> Figures are illustrative mid-range estimates, not confirmed airfares, rail tariffs, hotel quotes, or entrance fees.
                  </span>
                </div>

                <div className="budget-calculator-grid">
                  {/* Inputs Column */}
                  <div className="budget-inputs-col">
                    <div className="budget-field">
                      <label htmlFor="budget-dest-select">Destination Rate Preset</label>
                      <select
                        id="budget-dest-select"
                        className="config-select"
                        value={budgetDest}
                        onChange={(e) => applyBudgetPreset(e.target.value)}
                      >
                        <option value="Mid-Range India Average">General Mid-Range India Average</option>
                        {destinationsData.map((d) => (
                          <option key={d.slug} value={d.name}>
                            {d.name} ({d.state})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="budget-row-2">
                      <div className="budget-field">
                        <label htmlFor="budget-travelers">Number of Travelers</label>
                        <input
                          id="budget-travelers"
                          type="number"
                          min={1}
                          max={50}
                          className="config-input"
                          value={budgetTravelers}
                          onChange={(e) => setBudgetTravelers(Math.max(1, Number(e.target.value) || 1))}
                        />
                      </div>
                      <div className="budget-field">
                        <label htmlFor="budget-days">Number of Days</label>
                        <input
                          id="budget-days"
                          type="number"
                          min={1}
                          max={30}
                          className="config-input"
                          value={budgetDays}
                          onChange={(e) => setBudgetDays(Math.max(1, Number(e.target.value) || 1))}
                        />
                      </div>
                    </div>

                    <div className="budget-row-2">
                      <div className="budget-field">
                        <label htmlFor="budget-transport">Transport (₹ / person / day)</label>
                        <input
                          id="budget-transport"
                          type="number"
                          min={0}
                          step={100}
                          className="config-input"
                          value={budgetTransport}
                          onChange={(e) => setBudgetTransport(Math.max(0, Number(e.target.value) || 0))}
                        />
                      </div>
                      <div className="budget-field">
                        <label htmlFor="budget-stay">Accommodation (₹ / person / night)</label>
                        <input
                          id="budget-stay"
                          type="number"
                          min={0}
                          step={100}
                          className="config-input"
                          value={budgetStay}
                          onChange={(e) => setBudgetStay(Math.max(0, Number(e.target.value) || 0))}
                        />
                      </div>
                    </div>

                    <div className="budget-row-2">
                      <div className="budget-field">
                        <label htmlFor="budget-food">Food &amp; Dining (₹ / person / day)</label>
                        <input
                          id="budget-food"
                          type="number"
                          min={0}
                          step={100}
                          className="config-input"
                          value={budgetFood}
                          onChange={(e) => setBudgetFood(Math.max(0, Number(e.target.value) || 0))}
                        />
                      </div>
                      <div className="budget-field">
                        <label htmlFor="budget-activities">Activities &amp; Sightseeing (₹ / person / day)</label>
                        <input
                          id="budget-activities"
                          type="number"
                          min={0}
                          step={100}
                          className="config-input"
                          value={budgetActivities}
                          onChange={(e) => setBudgetActivities(Math.max(0, Number(e.target.value) || 0))}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Outputs Column */}
                  <div className="budget-summary-col">
                    <div className="budget-totals-cards">
                      <div className="budget-total-box primary">
                        <span>Total Estimated Cost ({budgetSummary.travelers} pax · {budgetSummary.days} days)</span>
                        <strong>{formatInr(budgetSummary.totalCost)}</strong>
                        <small>Indicative planning estimate</small>
                      </div>
                      <div className="budget-total-box">
                        <span>Estimated Cost Per Person</span>
                        <strong>{formatInr(budgetSummary.perPersonCost)}</strong>
                        <small>{formatInr(budgetSummary.perDayGroupCost)} / day for group</small>
                      </div>
                    </div>

                    <div className="budget-breakdown-list">
                      <h4>Category-Wise Expense Breakdown</h4>
                      {budgetSummary.breakdown.map((row) => (
                        <div key={row.key} className="breakdown-item">
                          <div className="breakdown-label-row">
                            <span>{row.label}</span>
                            <span>
                              <strong>{formatInr(row.total)}</strong> ({row.sharePercent}%)
                            </span>
                          </div>
                          <div className="breakdown-bar-track">
                            <div
                              className={`breakdown-bar-fill ${row.key}`}
                              style={{ width: `${row.sharePercent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* MODULE 3: TRAVEL CHECKLIST */}
            <div className={activeWorkspaceTab === 'checklist' ? 'ws-pane-active' : 'ws-pane-print-only'}>
              <div className="planner-subpanel-card">
                <div className="subpanel-header-row">
                  <div>
                    <span className="itinerary-badge">Saved Locally</span>
                    <h2 className="subpanel-title">Trip Packing &amp; Preparation Checklist</h2>
                    <p className="subpanel-desc">
                      Organize clothing, documents, medicines, electronics, booking confirmations, and custom items.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={handleResetChecklist}
                  >
                    <RotateCcw size={15} /> Reset Defaults
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="planner-checklist-progress">
                  <div className="progress-top-row">
                    <span>Preparation Progress</span>
                    <strong>
                      {completedChecklistCount} of {checklistItems.length} completed ({checklistProgressPct}%)
                    </strong>
                  </div>
                  <div className="planner-progress-track">
                    <div
                      className="planner-progress-fill"
                      style={{ width: `${checklistProgressPct}%` }}
                    />
                  </div>
                </div>

                {/* Add Custom Item Form */}
                <form className="checklist-add-form" onSubmit={handleAddChecklistItem}>
                  <input
                    type="text"
                    className="config-input"
                    placeholder="Add a custom packing or booking item (e.g., Polarized sunglasses, Silk saree bag)..."
                    value={customChecklistInput}
                    onChange={(e) => {
                      setCustomChecklistInput(e.target.value);
                      if (customChecklistError) setCustomChecklistError('');
                    }}
                  />
                  <button type="submit" className="btn-primary">
                    <Plus size={15} /> Add Item
                  </button>
                </form>
                {customChecklistError && (
                  <p className="planner-inline-warn">{customChecklistError}</p>
                )}

                {/* Categorized Checklist Grid */}
                <div className="planner-checklist-categories">
                  {CHECKLIST_CATEGORY_ORDER.map((categoryName) => {
                    const catItems = checklistItems.filter((item) => item.category === categoryName);
                    if (catItems.length === 0) return null;
                    return (
                      <div key={categoryName} className="checklist-cat-card">
                        <h4 className="checklist-cat-heading">{categoryName}</h4>
                        <div className="checklist-cat-items">
                          {catItems.map((item) => (
                            <div
                              key={item.id}
                              className={`planner-chk-row ${item.checked ? 'checked' : ''}`}
                            >
                              <button
                                type="button"
                                className="planner-chk-toggle"
                                onClick={() => toggleChecklistItem(item.id)}
                                aria-pressed={item.checked}
                              >
                                <span className={`chk-box ${item.checked ? 'done' : ''}`}>
                                  {item.checked && <Check size={12} />}
                                </span>
                                <span className="chk-label-text">{item.text}</span>
                              </button>
                              {item.custom && (
                                <button
                                  type="button"
                                  className="chk-delete-btn"
                                  onClick={() => handleRemoveChecklistItem(item.id)}
                                  title="Delete custom item"
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* PREVIOUSLY SAVED TRIPS LIST */}
            {savedTrips.length > 0 && (
              <div className="saved-trips-section">
                <h3 className="saved-trips-title font-serif">
                  <Save size={20} /> My Saved Trips ({savedTrips.length})
                </h3>
                <div className="saved-trips-grid">
                  {savedTrips.map((trip) => (
                    <div key={trip.id} className="saved-trip-card">
                      <div className="trip-card-header">
                        <h4>{trip.destinations.join(' & ')}</h4>
                        <button
                          type="button"
                          className="delete-trip-btn"
                          onClick={() => handleDeleteSavedTrip(trip.id)}
                          title="Delete saved trip"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div className="trip-card-meta">
                        <span>{trip.durationDays} Days</span> •{' '}
                        <span>
                          {trip.travelersCount} Guests ({trip.travelersType})
                        </span>
                        {trip.budgetSnapshot?.totalCost ? (
                          <>
                            {' '}• <span>Est. {formatInr(trip.budgetSnapshot.totalCost)}</span>
                          </>
                        ) : null}
                      </div>
                      <div className="trip-card-date">Created on {trip.createdAt}</div>
                      <button
                        type="button"
                        className="btn-outline view-saved-trip-btn"
                        onClick={() => {
                          setGeneratedItinerary(normalizeItinerary(trip));
                          setActiveWorkspaceTab('itinerary');
                          window.scrollTo({ top: 350, behavior: 'smooth' });
                        }}
                      >
                        Load This Itinerary
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripPlanner;
