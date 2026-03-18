// components/MobileBottomNav.jsx
// Fixed bottom navigation bar shown ONLY on mobile (< 640px).
// Provides quick access to Home, Favorites, and Back (when on detail view).
// Visibility is controlled via CSS class .mobile-bottom-nav in index.css.

export default function MobileBottomNav({ onGoHome, onGoFavorites, onGoBack, activeView }) {
  return (
    <nav className="mobile-bottom-nav">

      {/* ── Home tab ──────────────────────────────────────── */}
      <MobileNavBtn
        icon="🏠"
        label="Recipes"
        active={activeView === "home"}
        onClick={onGoHome}
      />

      {/* ── Back tab (only rendered when on the detail view) ── */}
      {onGoBack ? (
        <MobileNavBtn
          icon="←"
          label="Back"
          active={false}
          onClick={onGoBack}
          iconStyle={{ fontSize: "1.3rem", lineHeight: 1 }}
        />
      ) : (
        // Placeholder so the other tabs stay evenly distributed
        <div style={{ flex: 1 }} />
      )}

      {/* ── Favorites tab ─────────────────────────────────── */}
      <MobileNavBtn
        icon="❤️"
        label="Saved"
        active={activeView === "favorites"}
        onClick={onGoFavorites}
      />
    </nav>
  );
}

// Individual tab button inside the bottom nav
function MobileNavBtn({ icon, label, active, onClick, iconStyle = {} }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "6px 0",
        color: active ? "var(--clr-accent)" : "var(--clr-muted)",
        transition: "color 0.18s",
      }}
    >
      {/* Icon */}
      <span style={{ fontSize: "1.4rem", lineHeight: 1, ...iconStyle }}>{icon}</span>

      {/* Label — hidden on very tiny screens via .nav-label CSS class */}
      <span
        className="nav-label"
        style={{
          fontSize: "0.68rem",
          fontWeight: active ? 700 : 400,
          fontFamily: "var(--font-body)",
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </span>

      {/* Active indicator dot */}
      {active && (
        <span
          style={{
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "var(--clr-accent)",
            marginTop: 2,
          }}
        />
      )}
    </button>
  );
}
