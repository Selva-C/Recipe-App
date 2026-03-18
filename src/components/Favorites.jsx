// components/Favorites.jsx — View saved/favorited recipes from localStorage
import useFavorites from "../hooks/useFavorites";
import RecipeCard from "./RecipeCard";
import useMediaQuery from "../hooks/useMediaQuery";

export default function Favorites({ onSelectMeal }) {
  const { favorites } = useFavorites();
  const isMobile = useMediaQuery("(max-width: 639px)");

  return (
    <div>
      {/* ── Header ───────────────────────────────────────── */}
      <div style={{ marginBottom: isMobile ? 20 : 32 }}>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(1.6rem, 5vw, 3rem)",
            fontWeight: 900,
            marginBottom: 6,
            marginTop: 0,
          }}
        >
          ❤️ Your{" "}
          <span style={{ color: "var(--clr-accent)" }}>Favorites</span>
        </h1>
        <p style={{ color: "var(--clr-muted)", margin: 0, fontSize: isMobile ? "0.88rem" : "1rem" }}>
          {favorites.length > 0
            ? `${favorites.length} saved recipe${favorites.length !== 1 ? "s" : ""}`
            : "You haven't saved any recipes yet."}
        </p>
      </div>

      {/* ── Empty state ──────────────────────────────────── */}
      {favorites.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: isMobile ? "40px 20px" : "60px 20px",
            background: "var(--clr-surface)",
            borderRadius: "var(--radius)",
            border: "1px dashed var(--clr-border)",
          }}
        >
          <p style={{ fontSize: "3rem", marginBottom: 12 }}>🍽️</p>
          <p style={{ color: "var(--clr-muted)", fontSize: isMobile ? "0.88rem" : "1rem", margin: 0 }}>
            Browse recipes and tap the heart icon to save your favourites here.
          </p>
        </div>
      )}

      {/* ── Favorites grid — uses same responsive .recipe-grid class ── */}
      {favorites.length > 0 && (
        <div className="recipe-grid">
          {favorites.map((meal, idx) => (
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
