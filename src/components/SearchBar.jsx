// components/SearchBar.jsx — Debounced search input, mobile-optimized
// Uses type="search" for native mobile clear button + proper keyboard type
import { useState, useEffect } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  // Debounce: fires onSearch 400ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => onSearch(value), 400);
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Search icon */}
      <span
        style={{
          position: "absolute",
          left: 14,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "1.05rem",
          pointerEvents: "none",
          color: "var(--clr-muted)",
          zIndex: 1,
        }}
      >
        🔍
      </span>

      <input
        type="search"                       /* triggers search keyboard on iOS/Android */
        inputMode="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search recipes… e.g. chicken"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        style={{
          width: "100%",
          /* Generous touch target height */
          padding: "13px 42px 13px 42px",
          background: "var(--clr-surface)",
          border: "1px solid var(--clr-border)",
          borderRadius: "var(--radius)",
          color: "var(--clr-text)",
          fontFamily: "var(--font-body)",
          fontSize: "1rem",
          outline: "none",
          transition: "border-color 0.2s",
          /* Remove native search input styling */
          WebkitAppearance: "none",
          appearance: "none",
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--clr-accent)")}
        onBlur={(e) => (e.target.style.borderColor = "var(--clr-border)")}
      />

      {/* Custom clear button */}
      {value && (
        <button
          onClick={() => setValue("")}
          aria-label="Clear search"
          style={{
            position: "absolute",
            right: 12,
            top: "50%",
            transform: "translateY(-50%)",
            background: "var(--clr-border)",
            border: "none",
            borderRadius: "50%",
            width: 24,
            height: 24,
            cursor: "pointer",
            color: "var(--clr-text)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.75rem",
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
