
import React from 'react';
const PokemonList = () => {
 const pokemons = [
 { name: 'Pikachu', type: 'Électrique' },
 { name: 'Bulbizarre', type: 'Plante' },
 { name: 'Salamèche', type: 'Feu' },
 { name: 'Carapuce', type: 'Eau' }
 ];
 return (
 <div>
 <h2>Liste des Pokémon</h2>
 <ul>
 {pokemons.map((pokemon, index) => (
 <li key={index}>{pokemon.name} - Type : {pokemon.type}</li>
 ))}
 </ul>
 </div>
 );
};
export default PokemonList;
