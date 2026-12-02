const RECENT_DESTINATIONS_KEY = 'travelbharat_recent_destinations_v1';
const SEARCH_HISTORY_KEY = 'travelbharat_search_history_v1';
const RECENT_EXPERIENCES_KEY = 'travelbharat_recent_experiences_v1';

const readStorageArray = (key) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeStorageArray = (key, items) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private browsing write failures
  }
};

/**
 * Record a viewed destination slug + display summary so Smart Discovery
 * shelves can surface recently visited destinations cleanly across pages.
 */
export const recordRecentlyViewed = (destination, maxItems = 6) => {
  if (!destination?.slug) return [];
  const entry = {
    slug: destination.slug,
    name: destination.name,
    state: destination.state,
    region: destination.region,
    category: destination.category,
    heroImage: destination.heroImage,
    bestTimeToVisit: destination.bestTimeToVisit,
    viewedAt: Date.now()
  };

  const existing = readStorageArray(RECENT_DESTINATIONS_KEY).filter(
    (item) => item && item.slug && item.slug !== entry.slug
  );
  const next = [entry, ...existing].slice(0, maxItems);
  writeStorageArray(RECENT_DESTINATIONS_KEY, next);
  return next;
};

export const getRecentlyViewed = (limit = 4) => {
  return readStorageArray(RECENT_DESTINATIONS_KEY).slice(0, limit);
};

export const clearRecentlyViewed = () => {
  writeStorageArray(RECENT_DESTINATIONS_KEY, []);
  return [];
};

/**
 * Save meaningful search terms into local history for quick re-discovery.
 */
export const recordSearchTerm = (term, maxItems = 6) => {
  const normalized = (term || '').trim();
  if (normalized.length < 2) return getSearchHistory(maxItems);

  const lower = normalized.toLowerCase();
  const existing = readStorageArray(SEARCH_HISTORY_KEY).filter(
    (item) => typeof item === 'string' && item.trim().toLowerCase() !== lower
  );
  const next = [normalized, ...existing].slice(0, maxItems);
  writeStorageArray(SEARCH_HISTORY_KEY, next);
  return next;
};

export const getSearchHistory = (limit = 6) => {
  return readStorageArray(SEARCH_HISTORY_KEY)
    .filter((item) => typeof item === 'string' && item.trim().length > 0)
    .slice(0, limit);
};

export const removeSearchTerm = (term) => {
  const lower = (term || '').trim().toLowerCase();
  const next = readStorageArray(SEARCH_HISTORY_KEY).filter(
    (item) => typeof item === 'string' && item.trim().toLowerCase() !== lower
  );
  writeStorageArray(SEARCH_HISTORY_KEY, next);
  return next;
};

export const clearSearchHistory = () => {
  writeStorageArray(SEARCH_HISTORY_KEY, []);
  return [];
};

/**
 * Record a viewed experience route or theme for Recently Viewed Experiences.
 */
export const recordRecentExperience = (exp, maxItems = 4) => {
  if (!exp?.id || !exp?.title) return [];
  const entry = {
    id: exp.id,
    title: exp.title,
    category: exp.category || exp.subtitle || 'Experience',
    location: exp.location || exp.region || 'India',
    image: exp.image,
    route: exp.route || `/experiences/${exp.id}`,
    viewedAt: Date.now()
  };

  const existing = readStorageArray(RECENT_EXPERIENCES_KEY).filter(
    (item) => item && item.id && item.id !== entry.id
  );
  const next = [entry, ...existing].slice(0, maxItems);
  writeStorageArray(RECENT_EXPERIENCES_KEY, next);
  return next;
};

export const getRecentExperiences = (limit = 4) => {
  return readStorageArray(RECENT_EXPERIENCES_KEY).slice(0, limit);
};

export const clearRecentExperiences = () => {
  writeStorageArray(RECENT_EXPERIENCES_KEY, []);
  return [];
};
