import React, { useState, useEffect } from "react";
import MonComposant from "./MonComposant";
import WeatherWidget from "./components/WeatherWidget";
import PokemonBattle from "./components/PokemonBattle";
import PokemonQuiz from "./components/PokemonQuiz";
import GameBoyEmulator from "./components/GameBoyEmulator";
import useKonamiCode from "./hooks/useKonamiCode";

const App = () => {
  const [activeTab, setActiveTab] = useState("pokedex");
  const [isFlipped, setIsFlipped] = useState(false);
  const konamiActivated = useKonamiCode();

  useEffect(() => {
    if (konamiActivated) {
      setIsFlipped(prev => !prev);
      
      // Notification visuelle
      const notification = document.createElement('div');
      notification.className = 'konami-notification';
      notification.innerHTML = '🎮 KONAMI CODE ACTIVÉ ! 🎮';
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.remove();
      }, 3000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [konamiActivated]);

  return (
    <div className={`app-container ${isFlipped ? 'flipped' : ''}`}>
      <nav className="main-nav">
        <button 
          className={`nav-btn ${activeTab === "pokedex" ? "active" : ""}`}
          onClick={() => setActiveTab("pokedex")}
        >
          📖 POKÉDEX
        </button>
        <button 
          className={`nav-btn ${activeTab === "battle" ? "active" : ""}`}
          onClick={() => setActiveTab("battle")}
        >
          ⚔️ COMBAT
        </button>
        <button 
          className={`nav-btn ${activeTab === "quiz" ? "active" : ""}`}
          onClick={() => setActiveTab("quiz")}
        >
          🎮 QUIZ
        </button>
        <button 
          className={`nav-btn ${activeTab === "weather" ? "active" : ""}`}
          onClick={() => setActiveTab("weather")}
        >
          🌤️ MÉTÉO
        </button>
        <button 
          className={`nav-btn ${activeTab === "emulator" ? "active" : ""}`}
          onClick={() => setActiveTab("emulator")}
        >
          🕹️ ÉMULATEUR
        </button>
      </nav>

      <div className="content-wrapper">
        {activeTab === "pokedex" && <MonComposant />}
        {activeTab === "battle" && <PokemonBattle />}
        {activeTab === "quiz" && <PokemonQuiz />}
        {activeTab === "weather" && <WeatherWidget />}
        {activeTab === "emulator" && <GameBoyEmulator />}
      </div>

      {isFlipped && (
        <div className="konami-hint">
          Tape encore le code Konami pour remettre à l'endroit !<br />
          (↑ ↑ ↓ ↓ ← → ← → B A)
        </div>
      )}
    </div>
  );
};

export default App;
