// hooks/useMeals.js — Custom hook that fetches meals from TheMealDB API
// Supports search by name and filter by category / ingredient
import { useState, useEffect, useCallback } from "react";

const BASE = "https://www.themealdb.com/api/json/v1/1";

export default function useMeals({ query, category, ingredient }) {
  const [meals, setMeals]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  // Deduplicate meals by idMeal (multiple fetches can overlap)
  const dedupe = (arr) => {
    const seen = new Set();
    return arr.filter((m) => {
      if (seen.has(m.idMeal)) return false;
      seen.add(m.idMeal);
      return true;
    });
  };

  const fetchMeals = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const requests = [];

      // --- Search by name (default: empty = popular meals via "a") ---
      const searchTerm = query.trim() || "a";
      requests.push(
        fetch(`${BASE}/search.php?s=${encodeURIComponent(searchTerm)}`).then(
          (r) => r.json()
        )
      );

      // --- Filter by category if set ---
      if (category) {
        requests.push(
          fetch(`${BASE}/filter.php?c=${encodeURIComponent(category)}`).then(
            (r) => r.json()
          )
        );
      }

      // --- Filter by ingredient if set ---
      if (ingredient) {
        requests.push(
          fetch(`${BASE}/filter.php?i=${encodeURIComponent(ingredient)}`).then(
            (r) => r.json()
          )
        );
      }

      const results = await Promise.all(requests);

      // Collect all meal arrays from each response
      let combined = results.flatMap((r) => r.meals || []);
      combined = dedupe(combined);

      // When both category and ingredient filters are active,
      // intersect by idMeal so only meals satisfying BOTH are shown.
      if (category && ingredient && results.length === 3) {
        const catIds = new Set((results[1].meals || []).map((m) => m.idMeal));
        const ingIds = new Set((results[2].meals || []).map((m) => m.idMeal));
        combined = combined.filter(
          (m) => catIds.has(m.idMeal) && ingIds.has(m.idMeal)
        );
      } else if (category && !ingredient && results.length === 2) {
        const catIds = new Set((results[1].meals || []).map((m) => m.idMeal));
        combined = combined.filter((m) => catIds.has(m.idMeal));
      } else if (!category && ingredient && results.length === 2) {
        const ingIds = new Set((results[1].meals || []).map((m) => m.idMeal));
        combined = combined.filter((m) => ingIds.has(m.idMeal));
      }

      setMeals(combined);
    } catch (err) {
      setError("Failed to fetch recipes. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, [query, category, ingredient]);

  useEffect(() => {
    fetchMeals();
  }, [fetchMeals]);

  return { meals, loading, error, refetch: fetchMeals };
}
