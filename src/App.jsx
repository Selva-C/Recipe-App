// App.jsx — Root component managing page-level routing between views
import { useState } from "react";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";
import Favorites from "./components/Favorites";
import Navbar from "./components/Navbar";
import MobileBottomNav from "./components/MobileBottomNav";

export default function App() {
  const [view, setView] = useState("home");
  const [selectedMeal, setSelectedMeal] = useState(null);

  const handleSelectMeal = (meal) => {
    setSelectedMeal(meal);
    setView("detail");
  };

  const handleBack = () => {
    setSelectedMeal(null);
    setView("home");
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--clr-bg)", fontFamily: "var(--font-body)" }}>
      {/* Fixed top navbar */}
      <Navbar
        onGoHome={() => setView("home")}
        onGoFavorites={() => setView("favorites")}
        activeView={view}
      />

      {/* .page-main handles padding-top (navbar) + padding-bottom (mobile bottom nav) */}
      <main className="page-main">
        {view === "home" && <RecipeList onSelectMeal={handleSelectMeal} />}
        {view === "detail" && selectedMeal && (
          <RecipeDetail meal={selectedMeal} onBack={handleBack} />
        )}
        {view === "favorites" && <Favorites onSelectMeal={handleSelectMeal} />}
      </main>

      {/* Mobile-only bottom navigation bar (CSS hides it on sm+) */}
      <MobileBottomNav
        onGoHome={() => setView("home")}
        onGoFavorites={() => setView("favorites")}
        onGoBack={view === "detail" ? handleBack : null}
        activeView={view}
      />
    </div>
  );
}
