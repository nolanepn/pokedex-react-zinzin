import React, { useState, useEffect } from "react";

const PokemonQuiz = () => {
  const [pokemon, setPokemon] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuestion();
  }, []);

  const loadQuestion = async () => {
    setLoading(true);
    setShowResult(false);
    
    try {
      const correctId = Math.floor(Math.random() * 151) + 1;
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${correctId}`);
      const data = await response.json();
      
      const speciesResponse = await fetch(data.species.url);
      const speciesData = await speciesResponse.json();
      const frenchName = speciesData.names.find(n => n.language.name === "fr");

      setPokemon({
        name: frenchName ? frenchName.name : data.name,
        sprite: data.sprites.front_default
      });

      const wrongOptions = [];
      while (wrongOptions.length < 3) {
        const wrongId = Math.floor(Math.random() * 151) + 1;
        if (wrongId !== correctId) {
          const wrongResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${wrongId}`);
          const wrongData = await wrongResponse.json();
          const wrongSpecies = await fetch(wrongData.species.url);
          const wrongSpeciesData = await wrongSpecies.json();
          const wrongFrenchName = wrongSpeciesData.names.find(n => n.language.name === "fr");
          const finalName = wrongFrenchName ? wrongFrenchName.name : wrongData.name;
          
          if (!wrongOptions.includes(finalName)) {
            wrongOptions.push(finalName);
          }
        }
      }

      const allOptions = [...wrongOptions, frenchName ? frenchName.name : data.name]
        .sort(() => Math.random() - 0.5);
      setOptions(allOptions);
    } catch (error) {
      console.error("Erreur quiz:", error);
    }
    
    setLoading(false);
  };

  const handleAnswer = (selectedName) => {
    const correct = selectedName === pokemon.name;
    setIsCorrect(correct);
    setShowResult(true);
    if (correct) setScore(score + 1);

    setTimeout(() => loadQuestion(), 2000);
  };

  if (loading || !pokemon) {
    return (
      <div className="loading-container">
        <div className="pokeball-loader"></div>
        <p>Chargement du quiz...</p>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">🎮 QUI EST CE POKÉMON ? 🎮</h1>
      
      <div className="quiz-score">Score: {score}</div>

      <div className="quiz-card">
        <img 
          src={pokemon.sprite} 
          alt="???" 
          className={`quiz-sprite ${!showResult ? "silhouette" : ""}`}
        />
        
        <div className="quiz-options">
          {options.map((option, index) => (
            <button
              key={index}
              className={`quiz-option ${showResult && option === pokemon.name ? "correct" : ""} ${showResult && option !== pokemon.name ? "wrong" : ""}`}
              onClick={() => handleAnswer(option)}
              disabled={showResult}
            >
              {option}
            </button>
          ))}
        </div>

        {showResult && (
          <div className={`result-message ${isCorrect ? "correct-answer" : "wrong-answer"}`}>
            {isCorrect ? "✅ BRAVO !" : `❌ C'était ${pokemon.name} !`}
          </div>
        )}
      </div>
    </div>
  );
};

export default PokemonQuiz;
