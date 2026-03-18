// components/RecipeDetail.jsx — Full recipe detail view
// Responsive: stacks to single column on mobile using CSS grid classes
import { useEffect, useState } from "react";
import useFavorites from "../hooks/useFavorites";
import useMediaQuery from "../hooks/useMediaQuery";

export default function RecipeDetail({ meal: previewMeal, onBack }) {
  const [meal, setMeal]       = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();
  const isMobile = useMediaQuery("(max-width: 639px)");

  // Fetch the FULL meal details by ID
  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res  = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${previewMeal.idMeal}`
        );
        const data = await res.json();
        setMeal(data.meals?.[0] || previewMeal);
      } catch {
        setMeal(previewMeal);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [previewMeal]);

  // TheMealDB uses strIngredient1..20 / strMeasure1..20
  const getIngredients = (m) => {
    const list = [];
    for (let i = 1; i <= 20; i++) {
      const name    = m[`strIngredient${i}`];
      const measure = m[`strMeasure${i}`];
      if (name && name.trim()) {
        list.push({ name: name.trim(), measure: measure?.trim() || "" });
      }
    }
    return list;
  };

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", paddingTop: 80 }}>
        <div className="spinner" />
      </div>
    );
  }

  if (!meal) return null;

  const ingredients = getIngredients(meal);
  const fav         = isFavorite(meal.idMeal);

  const getYouTubeId = (url) => {
    if (!url) return null;
    const match = url.match(/[?&]v=([^&]+)/);
    return match ? match[1] : null;
  };
  const ytId = getYouTubeId(meal.strYoutube);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>

      {/* ── Back button — only on desktop; mobile uses bottom nav ── */}
      {!isMobile && (
        <button
          onClick={onBack}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "transparent",
            border: "1px solid var(--clr-border)",
            borderRadius: 8,
            color: "var(--clr-muted)",
            padding: "8px 16px",
            cursor: "pointer",
            marginBottom: 28,
            fontFamily: "var(--font-body)",
            fontSize: "0.9rem",
            transition: "color 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--clr-text)";
            e.currentTarget.style.borderColor = "var(--clr-text)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--clr-muted)";
            e.currentTarget.style.borderColor = "var(--clr-border)";
          }}
        >
          ← Back to recipes
        </button>
      )}

      {/* ── Hero section — .detail-hero-grid handles responsive layout ── */}
      <div className="detail-hero-grid">

        {/* Image — square on desktop, 16:9 on mobile to save space */}
        <div
          style={{
            borderRadius: "var(--radius)",
            overflow: "hidden",
            aspectRatio: isMobile ? "16/9" : "1/1",
          }}
        >
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Meta info */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: isMobile ? 12 : 16,
          }}
        >
          {/* Badges */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {meal.strCategory && <Badge text={meal.strCategory} color="var(--clr-accent)" />}
            {meal.strArea     && <Badge text={`🌍 ${meal.strArea}`} color="var(--clr-border)" />}
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: isMobile
                ? "clamp(1.3rem, 5vw, 1.8rem)"
                : "clamp(1.5rem, 3.5vw, 2.2rem)",
              fontWeight: 900,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            {meal.strMeal}
          </h1>

          {/* Tags */}
          {meal.strTags && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {meal.strTags.split(",").map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: "var(--clr-surface)",
                    border: "1px solid var(--clr-border)",
                    borderRadius: 999,
                    padding: "3px 10px",
                    fontSize: "0.72rem",
                    color: "var(--clr-muted)",
                  }}
                >
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Action buttons — full width on mobile */}
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 4,
              flexWrap: "wrap",
              ...(isMobile && { flexDirection: "column" }),
            }}
          >
            <button
              onClick={() => toggleFavorite(meal)}
              style={{
                padding: "12px 20px",
                borderRadius: 10,
                border: "none",
                background: fav ? "var(--clr-accent2)" : "var(--clr-accent)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                // Full width on mobile
                ...(isMobile && { width: "100%" }),
              }}
            >
              {fav ? "❤️ Saved" : "🤍 Save Recipe"}
            </button>

            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "12px 20px",
                  borderRadius: 10,
                  border: "1px solid var(--clr-border)",
                  color: "var(--clr-muted)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  ...(isMobile && { width: "100%" }),
                }}
              >
                🔗 View Source
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ── Ingredients + Instructions — .detail-content-grid handles layout ── */}
      <div className="detail-content-grid">

        {/* Ingredients */}
        <div
          style={{
            background: "var(--clr-surface)",
            border: "1px solid var(--clr-border)",
            borderRadius: "var(--radius)",
            padding: isMobile ? 16 : 24,
          }}
        >
          <h2
            className="font-display"
            style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 14, marginTop: 0 }}
          >
            🥘 Ingredients
          </h2>

          {/* On mobile: show as a 2-column grid of chips for compact display */}
          {isMobile ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {ingredients.map((ing, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--clr-card)",
                    border: "1px solid var(--clr-border)",
                    borderRadius: 8,
                    padding: "8px 10px",
                  }}
                >
                  <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--clr-text)", fontWeight: 600 }}>
                    {ing.name}
                  </p>
                  <p style={{ margin: 0, fontSize: "0.72rem", color: "var(--clr-accent)" }}>
                    {ing.measure || "—"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            // Desktop: classic list with dividers
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {ingredients.map((ing, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingBottom: 10,
                    borderBottom: i < ingredients.length - 1 ? "1px solid var(--clr-border)" : "none",
                    gap: 8,
                  }}
                >
                  <span style={{ color: "var(--clr-text)", fontSize: "0.9rem" }}>{ing.name}</span>
                  <span style={{ color: "var(--clr-accent)", fontSize: "0.82rem", fontWeight: 600, whiteSpace: "nowrap" }}>
                    {ing.measure}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Instructions */}
        <div
          style={{
            background: "var(--clr-surface)",
            border: "1px solid var(--clr-border)",
            borderRadius: "var(--radius)",
            padding: isMobile ? 16 : 24,
          }}
        >
          <h2
            className="font-display"
            style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 14, marginTop: 0 }}
          >
            📋 Instructions
          </h2>
          {meal.strInstructions
            ?.split(/\r?\n/)
            .filter((s) => s.trim().length > 0)
            .map((step, i) => (
              <p
                key={i}
                style={{
                  fontSize: isMobile ? "0.87rem" : "0.92rem",
                  lineHeight: 1.75,
                  color: "var(--clr-text)",
                  marginBottom: 14,
                  opacity: 0.9,
                }}
              >
                {step}
              </p>
            ))}
        </div>
      </div>

      {/* ── YouTube embed ─────────────────────────────────── */}
      {ytId && (
        <div
          style={{
            background: "var(--clr-surface)",
            border: "1px solid var(--clr-border)",
            borderRadius: "var(--radius)",
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          <div style={{ padding: isMobile ? "12px 16px 10px" : "16px 20px 12px" }}>
            <h2 className="font-display" style={{ fontSize: "1rem", fontWeight: 700, margin: 0 }}>
              🎬 Video Guide
            </h2>
          </div>
          {/* Responsive 16:9 iframe */}
          <div style={{ position: "relative", paddingTop: "56.25%" }}>
            <iframe
              src={`https://www.youtube.com/embed/${ytId}`}
              title={`${meal.strMeal} video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Badge({ text, color }) {
  return (
    <span
      style={{
        background: color,
        color: color === "var(--clr-accent)" ? "#0d0d0d" : "var(--clr-muted)",
        fontSize: "0.72rem",
        fontWeight: 700,
        padding: "4px 12px",
        borderRadius: 999,
        display: "inline-block",
        border: color === "var(--clr-border)" ? "1px solid var(--clr-border)" : "none",
      }}
    >
      {text}
    </span>
  );
}
