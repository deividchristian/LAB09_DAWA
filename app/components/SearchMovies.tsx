'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieImage from './MovieImage'; 

interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Poster: string;
}

interface MovieDetails extends Movie {
  Plot: string;
  Genre: string;
  Director: string;
  Actors: string;
  Runtime: string;
  imdbRating: string;
}

export default function SearchMovies() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (query.trim().length < 3) {
      setResults([]);
      return;
    }

    const fetchSearchResults = async () => {
      setLoading(true);
      try {
        const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
        const response = await axios.get(
          `https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`
        );
        
        if (response.data.Search) {
          setResults(response.data.Search);
        } else {
          setResults([]);
        }
      } catch (error) {
        console.error("Error en búsqueda:", error);
      }
      setLoading(false);
    };

    const delayDebounceFn = setTimeout(() => {
      fetchSearchResults();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const fetchMovieDetails = async (id: string) => {
    setIsModalOpen(true);
    setLoadingDetails(true);
    try {
      const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`
      );
      setSelectedMovie(response.data);
    } catch (error) {
      console.error("Error detalles:", error);
    }
    setLoadingDetails(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMovie(null), 300);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      
      <div className="relative">
        <input
          type="text"
          placeholder="Buscar películas, series o documentales..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-slate-800 text-white text-lg rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700 shadow-xl transition-all"
        />
        <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {loading && <p className="text-blue-400 mt-4 text-center animate-pulse font-medium">Buscando en la base de datos...</p>}

      {results.length > 0 && (
        <div className="mt-6 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl">
          <h3 className="text-slate-400 text-sm font-bold uppercase mb-4 tracking-wider">Resultados ({results.length})</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {results.slice(0, 4).map((movie) => (
              <div 
                key={movie.imdbID} 
                onClick={() => fetchMovieDetails(movie.imdbID)}
                className="cursor-pointer group flex flex-col gap-2"
              >
                <div className="aspect-[2/3] w-full bg-slate-800 rounded-lg overflow-hidden border border-slate-700 group-hover:border-blue-500 transition-colors">
                  <MovieImage 
                    posterUrl={movie.Poster} 
                    title={movie.Title} 
                    className="group-hover:opacity-80 transition-opacity" 
                  />
                </div>
                <h4 className="text-slate-200 text-sm font-semibold truncate group-hover:text-blue-400 transition-colors" title={movie.Title}>{movie.Title}</h4>
                <p className="text-slate-500 text-xs">{movie.Year}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={closeModal}></div>

          <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
            <button 
              onClick={closeModal}
              className="absolute top-3 right-3 z-10 w-10 h-10 bg-black/50 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            {loadingDetails ? (
               <div className="w-full h-64 md:h-96 flex flex-col items-center justify-center">
                 <div className="w-12 h-12 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                 <p className="text-slate-400 font-medium">Cargando detalles...</p>
               </div>
            ) : selectedMovie ? (
              <>
                <div className="w-full md:w-1/3 bg-slate-950 shrink-0">
                  <MovieImage 
                    posterUrl={selectedMovie.Poster} 
                    title={selectedMovie.Title} 
                    className="aspect-[2/3] md:aspect-auto" 
                  />
                </div>
                
                <div className="w-full md:w-2/3 p-6 md:p-8 overflow-y-auto">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                    {selectedMovie.Title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
                    <span className="text-blue-400 font-bold text-base">{selectedMovie.Year}</span>
                    <span className="px-2 py-1 bg-slate-800 text-slate-300 rounded font-medium border border-slate-700">{selectedMovie.Runtime}</span>
                    <span className="flex items-center gap-1 text-yellow-500 font-bold bg-yellow-500/10 px-2 py-1 rounded">
                      ⭐ {selectedMovie.imdbRating}
                    </span>
                  </div>
                  <div className="mb-8">
                    <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Sinopsis</h3>
                    <p className="text-slate-300 text-base leading-relaxed">{selectedMovie.Plot}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                      <span className="block text-slate-500 text-xs uppercase font-bold mb-1">Director</span>
                      <span className="text-slate-200">{selectedMovie.Director}</span>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                      <span className="block text-slate-500 text-xs uppercase font-bold mb-1">Géneros</span>
                      <span className="text-slate-200">{selectedMovie.Genre}</span>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 sm:col-span-2">
                      <span className="block text-slate-500 text-xs uppercase font-bold mb-1">Reparto Principal</span>
                      <span className="text-slate-200">{selectedMovie.Actors}</span>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}