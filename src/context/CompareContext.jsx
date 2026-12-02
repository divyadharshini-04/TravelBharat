import React, { createContext, useContext, useState, useEffect } from 'react';

const CompareContext = createContext();
const MAX_COMPARE_ITEMS = 3;
const STORAGE_KEY = 'travelbharat_compare_v1';

export const CompareProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed loading compare list from localStorage', e);
      return [];
    }
  });

  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [limitNotice, setLimitNotice] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compareItems));
    } catch (e) {
      console.error('Failed saving compare list to localStorage', e);
    }
  }, [compareItems]);

  const toggleCompare = (destination) => {
    if (!destination) return;
    const key = destination.slug || destination.id;
    setCompareItems((prev) => {
      const exists = prev.some((item) => (item.slug || item.id) === key);
      if (exists) {
        setLimitNotice('');
        return prev.filter((item) => (item.slug || item.id) !== key);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        setLimitNotice(`You can compare up to ${MAX_COMPARE_ITEMS} destinations at a time.`);
        setTimeout(() => setLimitNotice(''), 3000);
        return prev;
      }
      setLimitNotice('');
      return [...prev, destination];
    });
  };

  const removeFromCompare = (slugOrId) => {
    setCompareItems((prev) => prev.filter((item) => (item.slug || item.id) !== slugOrId));
  };

  const clearCompare = () => {
    setCompareItems([]);
    setIsCompareOpen(false);
  };

  const isCompared = (slugOrId) => {
    if (!slugOrId) return false;
    return compareItems.some((item) => (item.slug || item.id) === slugOrId);
  };

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        isCompared,
        isCompareOpen,
        setIsCompareOpen,
        limitNotice,
        maxCompare: MAX_COMPARE_ITEMS
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return ctx;
};
