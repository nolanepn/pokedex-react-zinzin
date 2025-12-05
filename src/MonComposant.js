import React, { useState, useEffect } from "react";

const MonComposant = () => {
  const [pokemon, setPokemon] = useState(null);
  const [pokemonId, setPokemonId] = useState(1);
  const [loading, setLoading] = useState(false);
  const [shiny, setShiny] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [allPokemon, setAllPokemon] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [animate, setAnimate] = useState(false);
  const [battleMode, setBattleMode] = useState(false);

  const types = ["all", "fire", "water", "grass", "electric", "psychic", "ice", "dragon", "dark", "fairy", "fighting", "flying", "poison", "ground", "rock", "bug", "ghost", "steel", "normal"];

  const fetchAllPokemon = async () => {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
      const data = await response.json();
      setAllPokemon(data.results);
      setFilteredPokemon(data.results);
    } catch (error) {
      console.error("Erreur lors du chargement des Pokémon:", error);
    }
  };

  const fetchPokemon = async (id) => {
    setLoading(true);
    setAnimate(true);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();
      
      const speciesResponse = await fetch(data.species.url);
      const speciesData = await speciesResponse.json();
      const frenchName = speciesData.names.find(n => n.language.name === "fr");
      
      setPokemon({
        ...data,
        frenchName: frenchName ? frenchName.name : data.name,
        cry: `https://play.pokemonshowdown.com/audio/cries/${data.name.toLowerCase()}.mp3`
      });
      
      playSound(`https://play.pokemonshowdown.com/audio/cries/${data.name.toLowerCase()}.mp3`);
    } catch (error) {
      console.error("Erreur:", error);
    }
    setLoading(false);
    setTimeout(() => setAnimate(false), 600);
  };

  const filterPokemon = () => {
    let filtered = allPokemon;
    
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredPokemon(filtered);
  };

  useEffect(() => {
    fetchAllPokemon();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchPokemon(pokemonId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pokemonId, shiny]);

  useEffect(() => {
    filterPokemon();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, typeFilter, allPokemon]);

  const playSound = (url) => {
    const audio = new Audio(url);
    audio.volume = 0.3;
    audio.play().catch(() => console.log("Son non disponible"));
  };

  const getTypeColor = (type) => {
    const colors = {
      fire: "#F08030", water: "#6890F0", grass: "#78C850",
      electric: "#F8D030", psychic: "#F85888", ice: "#98D8D8",
      dragon: "#7038F8", dark: "#705848", fairy: "#EE99AC",
      fighting: "#C03028", flying: "#A890F0", poison: "#A040A0",
      ground: "#E0C068", rock: "#B8A038", bug: "#A8B820",
      ghost: "#705898", steel: "#B8B8D0", normal: "#A8A878"
    };
    return colors[type] || "#68A090";
  };

  const randomPokemon = () => {
    const randomId = Math.floor(Math.random() * 151) + 1;
    setPokemonId(randomId);
  };

  if (loading || !pokemon) {
    return (
      <div className="loading-container">
        <div className="pokeball-loader"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="pokedex-container">
      <div className="header-section">
        <h1 className="title glitch" data-text="POKÉDEX ZINZIN">POKÉDEX ZINZIN</h1>
        
        <div className="controls-section">
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher un Pokémon..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <select 
            className="type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            {types.map(type => (
              <option key={type} value={type}>{type.toUpperCase()}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="main-display">
        <div className={`pokemon-card ${animate ? 'animate-entry' : ''} ${battleMode ? 'battle-mode' : ''}`}>
          <div className="card-header" style={{background: `linear-gradient(135deg, ${getTypeColor(pokemon.types[0].type.name)}, ${getTypeColor(pokemon.types[pokemon.types.length - 1].type.name)})`}}>
            <span className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</span>
            <h2 className="pokemon-name">{pokemon.frenchName.toUpperCase()}</h2>
          </div>

          <div className="image-container">
            <img
              src={shiny ? pokemon.sprites.front_shiny : pokemon.sprites.front_default}
              alt={pokemon.name}
              className={`pokemon-image ${battleMode ? 'battle-shake' : ''}`}
            />
            {shiny && <div className="sparkle-effect">✨</div>}
          </div>

          <div className="pokemon-types">
            {pokemon.types.map((type, index) => (
              <span 
                key={index} 
                className="type-badge" 
                style={{backgroundColor: getTypeColor(type.type.name)}}
              >
                {type.type.name.toUpperCase()}
              </span>
            ))}
          </div>

          <div className="stats-section">
            <h3>Statistiques</h3>
            {pokemon.stats.map((stat, index) => (
              <div key={index} className="stat-bar">
                <span className="stat-name">{stat.stat.name}</span>
                <div className="bar-container">
                  <div 
                    className="bar-fill" 
                    style={{
                      width: `${(stat.base_stat / 255) * 100}%`,
                      backgroundColor: getTypeColor(pokemon.types[0].type.name)
                    }}
                  >
                    {stat.base_stat}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="abilities-section">
            <h3>Capacités</h3>
            <div className="abilities-list">
              {pokemon.abilities.map((ability, index) => (
                <span key={index} className="ability-badge">
                  {ability.ability.name}
                </span>
              ))}
            </div>
          </div>

          <div className="pokemon-info">
            <p><strong>Poids:</strong> {pokemon.weight / 10} kg</p>
            <p><strong>Taille:</strong> {pokemon.height / 10} m</p>
            <p><strong>XP de base:</strong> {pokemon.base_experience}</p>
          </div>
        </div>

        <div className="pokemon-grid">
          {filteredPokemon.slice(0, 20).map((p, index) => (
            <div
              key={index}
              className="grid-item"
              onClick={() => {
                const id = p.url.split('/').filter(Boolean).pop();
                setPokemonId(parseInt(id));
              }}
            >
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.url.split('/').filter(Boolean).pop()}.png`}
                alt={p.name}
              />
              <p>{p.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="button-container">
        <button className="control-btn prev-btn" onClick={() => setPokemonId(Math.max(1, pokemonId - 1))}>
          ◀ PRÉCÉDENT
        </button>
        <button className="control-btn random-btn" onClick={randomPokemon}>
          🎲 ALÉATOIRE
        </button>
        <button className="control-btn shiny-btn" onClick={() => setShiny(!shiny)}>
          {shiny ? "✨ SHINY" : "⭐ NORMAL"}
        </button>
        <button className="control-btn battle-btn" onClick={() => setBattleMode(!battleMode)}>
          ⚔️ {battleMode ? "CALME" : "COMBAT"}
        </button>
        <button className="control-btn next-btn" onClick={() => setPokemonId(Math.min(151, pokemonId + 1))}>
          SUIVANT ▶
        </button>
      </div>
    </div>
  );
};

export default MonComposant;
