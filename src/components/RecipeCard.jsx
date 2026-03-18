// components/RecipeCard.jsx — Individual clickable recipe card with favorite toggle
// Touch-optimized: larger tap targets, reduced hover-transform on mobile
import useFavorites from "../hooks/useFavorites";
import useMediaQuery from "../hooks/useMediaQuery";

export default function RecipeCard({ meal, onSelect, animDelay = 0 }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav      = isFavorite(meal.idMeal);
  const isMobile = useMediaQuery("(max-width: 639px)");

  return (
    <div
      className="animate-fadeUp"
      style={{
        animationDelay: `${animDelay}s`,
        background: "var(--clr-card)",
        border: "1px solid var(--clr-border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.22s, box-shadow 0.22s",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        // Slightly smaller radius on mobile
        ...(isMobile && { borderRadius: 10 }),
      }}
      onMouseEnter={(e) => {
        if (!isMobile) {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.5)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isMobile) {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }
      }}
      // Active press effect for touch devices
      onTouchStart={(e) => {
        e.currentTarget.style.transform = "scale(0.97)";
      }}
      onTouchEnd={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
      onClick={() => onSelect(meal)}
      role="button"
      aria-label={`View recipe: ${meal.strMeal}`}
    >
      {/* ── Thumbnail image ─────────────────────────────── */}
      <div style={{ position: "relative", paddingTop: "65%", overflow: "hidden" }}>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          loading="lazy"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s",
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: "linear-gradient(to top, rgba(13,13,13,0.9) 0%, transparent 100%)",
          }}
        />

        {/* Category badge */}
        {meal.strCategory && (
          <span
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              background: "var(--clr-accent)",
              color: "#0d0d0d",
              fontSize: isMobile ? "0.62rem" : "0.7rem",
              fontWeight: 700,
              padding: isMobile ? "2px 8px" : "3px 10px",
              borderRadius: 999,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
            }}
          >
            {meal.strCategory}
          </span>
        )}

        {/* Favorite heart — larger touch target on mobile */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(meal);
          }}
          title={fav ? "Remove from favorites" : "Add to favorites"}
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            background: fav ? "var(--clr-accent2)" : "rgba(0,0,0,0.55)",
            border: "none",
            borderRadius: "50%",
            // Larger tap target on mobile
            width: isMobile ? 38 : 34,
            height: isMobile ? 38 : 34,
            cursor: "pointer",
            fontSize: isMobile ? "1.1rem" : "1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "transform 0.15s, background 0.2s",
          }}
        >
          {fav ? "❤️" : "🤍"}
        </button>
      </div>

      {/* ── Card body ───────────────────────────────────── */}
      <div style={{ padding: isMobile ? "10px 12px 12px" : "14px 16px 16px" }}>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: isMobile ? "0.9rem" : "1.05rem",
            fontWeight: 700,
            margin: "0 0 4px",
            lineHeight: 1.3,
            color: "var(--clr-text)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {meal.strMeal}
        </h3>

        {meal.strArea && (
          <p
            style={{
              fontSize: "0.73rem",
              color: "var(--clr-muted)",
              margin: 0,
            }}
          >
            🌍 {meal.strArea}
          </p>
        )}
      </div>
    </div>
  );
}
