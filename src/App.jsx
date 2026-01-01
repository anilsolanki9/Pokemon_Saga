import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PokeCard from './components/PokeCard';

const BATCH_SIZE = 3;

const App = () => {
  const [pokemons, setPokemons] = useState([]);
  const [nextId, setNextId] = useState(1);

  const fetchBatch = async () => {
    const requests = [];

    for (let i = nextId; i < nextId + BATCH_SIZE; i++) {
      requests.push(fetchPokemon(i));
    }

    const results = await Promise.all(requests);

    setPokemons(prev => [...prev, ...results]);
    setNextId(prev => prev + BATCH_SIZE);
  };

  const fetchPokemon = async id => {
    const pokemonRes = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon = await pokemonRes.data;

    const speciesRes = await axios.get(pokemon.species.url);
    const species = await speciesRes.data;

    const abilities = pokemon.abilities.map(a => a.ability.name);
    const stats = pokemon.stats.reduce((acc, s) => {
      acc[s.stat.name] = s.base_stat;
      return acc;
    }, {});

    const description = species.flavor_text_entries
      .find(e => e.language.name === 'en')
      .flavor_text.replace(/\f|\n/g, ' ');

    return {
      name: pokemon.name,
      pokeImg: pokemon.sprites.other['dream_world'].front_default,
      height: pokemon.height / 10,
      weight: pokemon.weight / 10,
      ability1: abilities[0],
      ability2: abilities[1],
      attack: stats.attack,
      defence: stats.defense,
      speed: stats.speed,
      color: species.color.name,
      description: description,
    };
  };

  useEffect(() => {
    fetchBatch();
  }, []);
  
  return (
    <div className="p-6 min-h-screen flex gap-3 flex-wrap">
      <button
        className="fixed bottom-[1vw] right-[1vw] z-10 w-[8vw] h-[7vh] text-[1.2vw] bg-white rounded-full shadow-md shadow-black active:scale-95 transition-all duration-200 font-bold"
        onClick={fetchBatch}
      >
        Add More
      </button>
      <div className="p-4 h-fit flex gap-5 flex-wrap">
        {pokemons.map((pokemon, idx) => {
          return <PokeCard elem={pokemon} idx={idx} />;
        })}
      </div>
    </div>
  );
};

export default App;
