// components/FilterPanel.jsx — Category chips + ingredient dropdown
// Mobile: chips scroll horizontally (.category-chips CSS), compact layout
// Desktop: chips wrap, inline controls

import { useState, useEffect } from "react";
import useMediaQuery from "../hooks/useMediaQuery";

const CATEGORIES = [
  "All", "Beef", "Chicken", "Dessert", "Lamb", "Miscellaneous",
  "Pasta", "Pork", "Seafood", "Side", "Starter", "Vegan", "Vegetarian", "Breakfast",
];

const INGREDIENTS = [
  "", "Chicken", "Garlic", "Onion", "Tomatoes", "Butter", "Olive Oil",
  "Rice", "Pasta", "Cheese", "Eggs", "Salmon", "Beef", "Lemon", "Ginger",
];

export default function FilterPanel({ onFilterChange }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIngredient, setActiveIngredient] = useState("");
  const isMobile = useMediaQuery("(max-width: 639px)");

  useEffect(() => {
    onFilterChange({
      category: activeCategory === "All" ? "" : activeCategory,
      ingredient: activeIngredient,
    });
  }, [activeCategory, activeIngredient, onFilterChange]);

  const hasFilters = activeCategory !== "All" || activeIngredient;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 12 : 14 }}>

      {/* ── Section label row ───────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <p
          style={{
            fontSize: "0.72rem",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--clr-muted)",
            margin: 0,
          }}
        >
          Filter by Category
        </p>

        {/* Reset filters button — shown inline when filters active */}
        {hasFilters && (
          <button
            onClick={() => {
              setActiveCategory("All");
              setActiveIngredient("");
            }}
            style={{
              padding: "4px 12px",
              borderRadius: 8,
              border: "1px solid var(--clr-accent2)",
              background: "transparent",
              color: "var(--clr-accent2)",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--font-body)",
            }}
          >
            ✕ Reset
          </button>
        )}
      </div>

      {/* ── Category chips — horizontally scrollable on mobile ── */}
      {/* CSS class .category-chips handles the scroll behavior */}
      <div className="category-chips">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: isMobile ? "5px 12px" : "5px 14px",
              borderRadius: 999,
              border: `1px solid ${
                activeCategory === cat ? "var(--clr-accent)" : "var(--clr-border)"
              }`,
              background:
                activeCategory === cat ? "var(--clr-accent)" : "transparent",
              color:
                activeCategory === cat ? "#0d0d0d" : "var(--clr-muted)",
              fontSize: isMobile ? "0.75rem" : "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.18s",
              fontFamily: "var(--font-body)",
              // Prevent chips from shrinking on mobile scroll
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Ingredient filter ────────────────────────────── */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <p
          style={{
            fontSize: "0.72rem",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--clr-muted)",
            whiteSpace: "nowrap",
            margin: 0,
          }}
        >
          Ingredient
        </p>
        <select
          value={activeIngredient}
          onChange={(e) => setActiveIngredient(e.target.value)}
          style={{
            padding: isMobile ? "8px 12px" : "7px 12px",
            background: "var(--clr-card)",
            border: "1px solid var(--clr-border)",
            borderRadius: 8,
            color: activeIngredient ? "var(--clr-text)" : "var(--clr-muted)",
            fontFamily: "var(--font-body)",
            fontSize: "0.85rem",
            cursor: "pointer",
            outline: "none",
            // Stretch to fill available width on mobile
            flex: isMobile ? 1 : "unset",
            minWidth: 0,
          }}
        >
          <option value="">Any ingredient</option>
          {INGREDIENTS.filter(Boolean).map((ing) => (
            <option key={ing} value={ing}>{ing}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
