import React, { useState, useEffect } from "react";

const PokemonBattle = () => {
  const [playerPokemon, setPlayerPokemon] = useState(null);
  const [opponentPokemon, setOpponentPokemon] = useState(null);
  const [playerHp, setPlayerHp] = useState(100);
  const [opponentHp, setOpponentHp] = useState(100);
  const [battleLog, setBattleLog] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);

  useEffect(() => {
    startBattle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPokemon = async (id) => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();
      return {
        name: data.name,
        sprite: data.sprites.front_default,
        moves: data.moves.slice(0, 4).map(m => m.move.name)
      };
    } catch (error) {
      console.error("Erreur fetch pokemon:", error);
      return null;
    }
  };

  const startBattle = async () => {
    const playerId = Math.floor(Math.random() * 151) + 1;
    const opponentId = Math.floor(Math.random() * 151) + 1;

    const player = await fetchPokemon(playerId);
    const opponent = await fetchPokemon(opponentId);

    if (player && opponent) {
      setPlayerPokemon(player);
      setOpponentPokemon(opponent);
      setPlayerHp(100);
      setOpponentHp(100);
      setBattleLog([`${player.name} VS ${opponent.name} !`]);
      setGameOver(false);
      setIsPlayerTurn(true);
    }
  };

  const opponentAttack = () => {
    const damage = Math.floor(Math.random() * 30) + 10;
    setPlayerHp(prev => {
      const newPlayerHp = Math.max(0, prev - damage);
      
      if (newPlayerHp === 0) {
        setBattleLog(prevLog => [...prevLog, `${opponentPokemon.name} utilise une attaque ! -${damage} HP`, `💀 DÉFAITE ! ${playerPokemon.name} est K.O. !`]);
        setGameOver(true);
      } else {
        const move = opponentPokemon.moves[Math.floor(Math.random() * opponentPokemon.moves.length)];
        setBattleLog(prevLog => [...prevLog, `${opponentPokemon.name} utilise ${move} ! -${damage} HP`]);
        setIsPlayerTurn(true);
      }
      
      return newPlayerHp;
    });
  };

  const playerAttack = () => {
    if (!isPlayerTurn || gameOver) return;

    const damage = Math.floor(Math.random() * 30) + 10;
    setOpponentHp(prev => {
      const newOpponentHp = Math.max(0, prev - damage);
      
      const move = playerPokemon.moves[Math.floor(Math.random() * playerPokemon.moves.length)];
      
      if (newOpponentHp === 0) {
        setBattleLog(prevLog => [...prevLog, `${playerPokemon.name} utilise ${move} ! -${damage} HP`, `🎉 VICTOIRE ! ${opponentPokemon.name} est K.O. !`]);
        setGameOver(true);
      } else {
        setBattleLog(prevLog => [...prevLog, `${playerPokemon.name} utilise ${move} ! -${damage} HP`]);
        setIsPlayerTurn(false);
        setTimeout(opponentAttack, 1500);
      }
      
      return newOpponentHp;
    });
  };

  if (!playerPokemon || !opponentPokemon) {
    return (
      <div className="loading-container">
        <div className="pokeball-loader"></div>
        <p>Chargement du combat...</p>
      </div>
    );
  }

  return (
    <div className="battle-container">
      <h1 className="battle-title">⚔️ COMBAT POKÉMON ⚔️</h1>

      <div className="battle-arena">
        <div className="pokemon-fighter player-side">
          <img src={playerPokemon.sprite} alt={playerPokemon.name} className="battle-sprite" />
          <h3>{playerPokemon.name.toUpperCase()}</h3>
          <div className="hp-bar-container">
            <div className="hp-bar player-hp" style={{ width: `${playerHp}%` }}>
              {playerHp} HP
            </div>
          </div>
        </div>

        <div className="vs-divider">VS</div>

        <div className="pokemon-fighter opponent-side">
          <img src={opponentPokemon.sprite} alt={opponentPokemon.name} className="battle-sprite" />
          <h3>{opponentPokemon.name.toUpperCase()}</h3>
          <div className="hp-bar-container">
            <div className="hp-bar opponent-hp" style={{ width: `${opponentHp}%` }}>
              {opponentHp} HP
            </div>
          </div>
        </div>
      </div>

      <div className="battle-log">
        {battleLog.map((log, index) => (
          <p key={index} className="log-entry">{log}</p>
        ))}
      </div>

      <div className="battle-controls">
        <button 
          className="attack-btn" 
          onClick={playerAttack}
          disabled={!isPlayerTurn || gameOver}
        >
          ⚡ ATTAQUER
        </button>
        <button className="restart-btn" onClick={startBattle}>
          🔄 NOUVEAU COMBAT
        </button>
      </div>
    </div>
  );
};

export default PokemonBattle;
