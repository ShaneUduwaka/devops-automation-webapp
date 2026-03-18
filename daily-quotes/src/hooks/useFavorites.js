import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => {
    try {
      const item = window.localStorage.getItem('daily_quotes_favorites');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error('Error reading localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('daily_quotes_favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving to localStorage', error);
    }
  }, [favorites]);

  const addFavorite = (quote) => {
    if (!favorites.some(f => f.id === quote.id)) {
      setFavorites(prev => [...prev, quote]);
    }
  };

  const removeFavorite = (quoteId) => {
    setFavorites(prev => prev.filter(f => f.id !== quoteId));
  };

  const isFavorite = (quoteId) => {
    return favorites.some(f => f.id === quoteId);
  };

  return { favorites, addFavorite, removeFavorite, isFavorite };
};
