'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

interface Pokemon {
  name: string;
  sprites: {
    front_default: string;
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

export default function PokemonCSR() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const randomId = Math.floor(Math.random() * 150) + 1;
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        setPokemon(response.data);
      } catch (err) {
        console.error("Error cargando el Pokémon:", err);
        setError("Hubo un problema de conexión con la PokeAPI.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchPokemon();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-8 font-sans selection:bg-yellow-400">
      <div className="max-w-2xl mx-auto mt-10">
        <div className="bg-yellow-400 text-center py-4 px-6 rounded-t-2xl border-4 border-black shadow-lg">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">🎮 Pokémon CSR</h1>
          <p className="text-sm font-bold text-gray-800 mt-1 uppercase tracking-wider">Client-Side Rendering</p>
        </div>
        
        <div className="bg-white rounded-b-2xl shadow-2xl p-8 border-4 border-black border-t-0 flex flex-col items-center min-h-[400px] justify-center">
          
          {loading ? (
            <div className="text-center py-12 flex flex-col items-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-red-500 mb-4"></div>
              <p className="text-gray-600 font-bold animate-pulse">Buscando en la hierba alta...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500 font-bold">
              <p>❌ {error}</p>
            </div>
          ) : pokemon ? (
            <div className="text-center transform transition-transform hover:scale-105 duration-300">
              {pokemon.sprites.front_default ? (
                <img 
                  src={pokemon.sprites.front_default} 
                  alt={pokemon.name}
                  className="w-56 h-56 mx-auto drop-shadow-xl"
                />
              ) : (
                <div className="w-56 h-56 mx-auto flex items-center justify-center text-gray-400">Sin Imagen</div>
              )}
              <h2 className="text-gray-800 text-5xl font-black capitalize mt-2 drop-shadow-sm">{pokemon.name}</h2>
              <div className="flex gap-3 justify-center mt-6">
                {pokemon.types.map((type) => (
                  <span 
                    key={type.type.name}
                    className="px-6 py-2 bg-blue-500 text-white rounded-full font-bold uppercase tracking-wider shadow-md border-2 border-blue-700"
                  >
                    {type.type.name}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          
          <div className="mt-12 w-full p-4 bg-blue-50 rounded-xl border-2 border-blue-200 shadow-inner">
            <p className="text-sm text-blue-800 font-medium">
              💡 <strong>CSR:</strong> Los datos se cargan en el navegador <em>después</em> de que la página se renderiza.
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}