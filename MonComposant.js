import React, { useState } from 'react';

const crazyPokedex = [
  {
    name: "Ponyta",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/77.png",
    type: "Feu",
    description: "Sauter par-dessus la tour Eiffel quand elle s’ennuie, pour muscler ses mollets[web:16]."
  },
  {
    name: "Magcargo",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/219.png",
    type: "Feu",
    description: "Son corps est plus chaud que le soleil, mais en vrai, il préfère la raclette[web:16]."
  },
  {
    name: "Gardevoir",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/282.png",
    type: "Psy",
    description: "Peut créer un mini trou noir pour protéger son dresseur, mais oublie souvent où elle les met[web:16]."
  },
  {
    name: "Geodude",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/74.png",
    type: "Roche",
    description: "Utilisé comme boule de neige dans les Alpes. Ne pas confondre avec Bouledeneige[web:16]."
  },
  {
    name: "Spoink",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/325.png",
    type: "Psy",
    description: "Doit rebondir sans arrêt, sinon son cœur s’arrête. Mais il a le droit à une pause pour le goûter[web:16]."
  },
];

const MonComposant = () => {
  const [index, setIndex] = useState(0);
  const { name, image, type, description } = crazyPokedex[index];

  return (
    <div className="pokedex-zinzin">
      <h1>Pokédex Zinzin</h1>
      <div>
        <img src={image} alt={name} />
        <h2>{name}</h2>
        <p>Type : {type}</p>
        <p>{description}</p>
      </div>
      <button onClick={() => setIndex((index + 1) % crazyPokedex.length)}>
        Suivant
      </button>
    </div>
  );
};

export default MonComposant;
