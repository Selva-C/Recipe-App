// hooks/useFavorites.js — Manages favorite recipes persisted in localStorage
import { useState, useEffect } from "react";

const STORAGE_KEY = "recipeApp_favorites";

export default function useFavorites() {
  // Initialise state from localStorage on first render
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist whenever favorites list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // Check if a meal is already favorited by ID
  const isFavorite = (idMeal) => favorites.some((m) => m.idMeal === idMeal);

  // Toggle — add if absent, remove if present
  const toggleFavorite = (meal) => {
    setFavorites((prev) =>
      isFavorite(meal.idMeal)
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [...prev, meal]
    );
  };

  return { favorites, isFavorite, toggleFavorite };
}
