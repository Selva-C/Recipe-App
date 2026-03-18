// components/RecipeList.jsx — Main recipe browsing page
// Fully responsive: hero text scales with clamp(), grid defined in CSS
import { useState, useCallback } from "react";
import SearchBar from "./SearchBar";
import FilterPanel from "./FilterPanel";
import RecipeCard from "./RecipeCard";
import useMeals from "../hooks/useMeals";
import useMediaQuery from "../hooks/useMediaQuery";

export default function RecipeList({ onSelectMeal }) {
  const [query, setQuery]           = useState("");
  const [category, setCategory]     = useState("");
  const [ingredient, setIngredient] = useState("");

  // Are we on a small screen?
  const isMobile = useMediaQuery("(max-width: 639px)");

  const { meals, loading, error } = useMeals({ query, category, ingredient });

  const handleFilterChange = useCallback(({ category: c, ingredient: i }) => {
    setCategory(c);
    setIngredient(i);
  }, []);

  return (
    <div>
      {/* ── Hero header ─────────────────────────────────── */}
      <div style={{ textAlign: "center", marginBottom: isMobile ? 24 : 40 }}>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(1.7rem, 6vw, 3.5rem)",
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: 10,
          }}
        >
          Discover{" "}
          <span style={{ color: "var(--clr-accent)" }}>Delicious</span>
          <br />
          Recipes
        </h1>
        <p
          style={{
            color: "var(--clr-muted)",
            fontSize: isMobile ? "0.9rem" : "1.05rem",
            margin: 0,
          }}
        >
          Browse thousands of meals — search, filter, and save your favourites.
        </p>
      </div>

      {/* ── Search bar ──────────────────────────────────── */}
      <div style={{ marginBottom: isMobile ? 16 : 24 }}>
        <SearchBar onSearch={setQuery} />
      </div>

      {/* ── Filter panel ────────────────────────────────── */}
      <div
        style={{
          background: "var(--clr-surface)",
          border: "1px solid var(--clr-border)",
          borderRadius: "var(--radius)",
          padding: isMobile ? "12px 14px" : "16px 20px",
          marginBottom: isMobile ? 20 : 32,
        }}
      >
        <FilterPanel onFilterChange={handleFilterChange} />
      </div>

      {/* ── Results count ───────────────────────────────── */}
      {!loading && !error && (
        <p
          style={{
            color: "var(--clr-muted)",
            fontSize: "0.82rem",
            marginBottom: 14,
          }}
        >
          {meals.length === 0
            ? "No recipes found — try a different search or filter."
            : `Showing ${meals.length} recipe${meals.length !== 1 ? "s" : ""}`}
        </p>
      )}

      {/* ── Loading spinner ──────────────────────────────── */}
      {loading && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 200 }}>
          <div className="spinner" />
        </div>
      )}

      {/* ── Error state ──────────────────────────────────── */}
      {error && (
        <div
          style={{
            textAlign: "center",
            padding: 40,
            color: "var(--clr-accent2)",
            background: "var(--clr-surface)",
            borderRadius: "var(--radius)",
            border: "1px solid var(--clr-accent2)",
          }}
        >
          <p style={{ fontSize: "1.5rem" }}>⚠️</p>
          <p>{error}</p>
        </div>
      )}

      {/* ── Recipe grid — columns defined in index.css .recipe-grid ── */}
      {!loading && !error && meals.length > 0 && (
        <div className="recipe-grid">
          {meals.map((meal, idx) => (
            <RecipeCard
              key={meal.idMeal}
              meal={meal}
              onSelect={onSelectMeal}
              animDelay={(idx % 6) * 0.06}
            />
          ))}
        </div>
      )}
    </div>
  );
}
