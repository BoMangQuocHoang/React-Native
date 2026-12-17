import React, { createContext, useContext, useMemo, useState } from 'react';
import { DESTINATIONS } from '../data/destinations';

const TravelContext = createContext(null);

export const TravelProvider = ({ children }) => {
  // Pre-seed 3 iconic destinations so FavoritesScreen immediately showcases rich data
  const [favoriteIds, setFavoriteIds] = useState(['dest-01', 'dest-02', 'dest-04']);
  const [visitedIds, setVisitedIds] = useState(['dest-02', 'dest-06']);
  const [settings, setSettings] = useState({
    notifications: true,
    offlineMaps: true,
    currencyUSD: false,
    highContrastBadges: true,
  });

  const toggleFavorite = (destinationId) => {
    setFavoriteIds((prev) =>
      prev.includes(destinationId)
        ? prev.filter((id) => id !== destinationId)
        : [destinationId, ...prev]
    );
  };

  const removeFavorite = (destinationId) => {
    setFavoriteIds((prev) => prev.filter((id) => id !== destinationId));
  };

  const clearFavorites = () => {
    setFavoriteIds([]);
  };

  const toggleVisited = (destinationId) => {
    setVisitedIds((prev) =>
      prev.includes(destinationId)
        ? prev.filter((id) => id !== destinationId)
        : [...prev, destinationId]
    );
  };

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const favoriteDestinations = useMemo(
    () =>
      favoriteIds
        .map((id) => DESTINATIONS.find((item) => item.id === id))
        .filter(Boolean),
    [favoriteIds]
  );

  const formatPrice = (priceVND) => {
    if (settings.currencyUSD) {
      const usd = Math.round(priceVND / 25000);
      return `$${usd} USD`;
    }
    return `${priceVND.toLocaleString('vi-VN')}đ`;
  };

  const value = {
    favoriteIds,
    favoriteDestinations,
    visitedIds,
    settings,
    isFavorite: (id) => favoriteIds.includes(id),
    isVisited: (id) => visitedIds.includes(id),
    toggleFavorite,
    removeFavorite,
    clearFavorites,
    toggleVisited,
    updateSetting,
    formatPrice,
  };

  return <TravelContext.Provider value={value}>{children}</TravelContext.Provider>;
};

export const useTravel = () => {
  const ctx = useContext(TravelContext);
  if (!ctx) {
    throw new Error('useTravel must be used inside TravelProvider');
  }
  return ctx;
};
