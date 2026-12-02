import React, { createContext, useContext, useState, useEffect } from 'react';

const SavedContext = createContext();

export const SavedProvider = ({ children }) => {
  const [savedItems, setSavedItems] = useState(() => {
    try {
      const stored = localStorage.getItem('travelbharat_saved');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed reading saved items from localStorage', e);
      return [];
    }
  });

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('travelbharat_saved', JSON.stringify(savedItems));
    } catch (e) {
      console.error('Failed saving items to localStorage', e);
    }
  }, [savedItems]);

  const toggleSave = (destination) => {
    if (!destination) return;
    setSavedItems((prev) => {
      const exists = prev.some((item) => item.id === destination.id || item.slug === destination.slug);
      if (exists) {
        return prev.filter((item) => item.id !== destination.id && item.slug !== destination.slug);
      } else {
        return [...prev, destination];
      }
    });
  };

  const isSaved = (idOrSlug) => {
    if (!idOrSlug) return false;
    return savedItems.some((item) => item.id === idOrSlug || item.slug === idOrSlug);
  };

  const clearSaved = () => {
    setSavedItems([]);
  };

  return (
    <SavedContext.Provider
      value={{
        savedItems,
        toggleSave,
        isSaved,
        clearSaved,
        isSavedDrawerOpen,
        setIsSavedDrawerOpen
      }}
    >
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => {
  const context = useContext(SavedContext);
  if (!context) {
    throw new Error('useSaved must be used within a SavedProvider');
  }
  return context;
};
