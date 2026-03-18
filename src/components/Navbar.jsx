// components/Navbar.jsx — Top navigation bar
// On mobile: shows only logo + a hamburger-style icon row (compact)
// On tablet+: shows logo + full nav buttons
import useMediaQuery from "../hooks/useMediaQuery";

export default function Navbar({ onGoHome, onGoFavorites, activeView }) {
  // True when viewport is 640px or wider
  const isDesktop = useMediaQuery("(min-width: 640px)");

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "rgba(13,13,13,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #2e2e2e",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(12px, 4vw, 24px)",
          height: isDesktop ? 64 : 56, /* slightly shorter on mobile */
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* ── Brand / Logo ────────────────────────────────── */}
        <button
          onClick={onGoHome}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: 0,
          }}
        >
          <span style={{ fontSize: isDesktop ? 24 : 20 }}>🍽️</span>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "1.4rem" : "1.15rem",
              fontWeight: 900,
              color: "var(--clr-accent)",
              letterSpacing: "-0.5px",
            }}
          >
            Flavour<span style={{ color: "var(--clr-text)" }}>Hunt</span>
          </span>
        </button>

        {/* ── Nav buttons — only on tablet/desktop ────────── */}
        {/* On mobile the MobileBottomNav handles navigation */}
        {isDesktop && (
          <div style={{ display: "flex", gap: 8 }}>
            <NavBtn
              label="Recipes"
              active={activeView === "home" || activeView === "detail"}
              onClick={onGoHome}
            />
            <NavBtn
              label="❤ Favorites"
              active={activeView === "favorites"}
              onClick={onGoFavorites}
            />
          </div>
        )}
      </div>
    </nav>
  );
}

function NavBtn({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? "var(--clr-accent)" : "transparent",
        color: active ? "#0d0d0d" : "var(--clr-muted)",
        border: `1px solid ${active ? "var(--clr-accent)" : "var(--clr-border)"}`,
        borderRadius: 8,
        padding: "6px 16px",
        cursor: "pointer",
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: "0.85rem",
        transition: "all 0.2s",
        minHeight: 36,
      }}
    >
      {label}
    </button>
  );
}
