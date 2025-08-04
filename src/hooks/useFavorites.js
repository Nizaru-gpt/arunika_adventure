import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from memory (in real app, this would be localStorage)
  useEffect(() => {
    // In a real application, you might load from localStorage here
    // const saved = localStorage.getItem('favorites');
    // if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (productId) => {
    setFavorites(prevFavorites => {
      const newFavorites = prevFavorites.includes(productId)
        ? prevFavorites.filter(id => id !== productId)
        : [...prevFavorites, productId];
      
      // In a real application, save to localStorage here
      // localStorage.setItem('favorites', JSON.stringify(newFavorites));
      
      return newFavorites;
    });
  };

  const isFavorite = (productId) => {
    return favorites.includes(productId);
  };

  const getFavoriteCount = () => {
    return favorites.length;
  };

  const clearFavorites = () => {
    setFavorites([]);
    // localStorage.removeItem('favorites');
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    getFavoriteCount,
    clearFavorites
  };
};