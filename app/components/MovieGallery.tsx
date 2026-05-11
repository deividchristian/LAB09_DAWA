'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieImage from './MovieImage';

interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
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

export default function MovieGallery({ initialMovies }: { initialMovies: Movie[] }) {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (query.trim().length < 3) {
      setSearchResults([]);
      return;
    }

    const fetchSearch = async () => {
      setLoadingSearch(true);
      try {
        const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
        const response = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
        setSearchResults(response.data.Search || []);
      } catch (error) {
        console.error(error);
      }
      setLoadingSearch(false);
    };

    const timer = setTimeout(fetchSearch, 500);
    return () => clearTimeout(timer);
  }, [query]);

  const openDetails = async (id: string) => {
    setIsModalOpen(true);
    setLoadingDetails(true);
    try {
      const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
      const response = await axios.get(`https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`);
      setSelectedMovie(response.data);
    } catch (error) {
      console.error(error);
    }
    setLoadingDetails(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMovie(null), 300);
  };

  return (
    <div className="w-full">
      {/* Buscador Premium */}
      <div className="relative group max-w-3xl mx-auto mb-16">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center w-full h-16 rounded-2xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
          <div className="grid place-items-center h-full w-16 text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar películas, series o documentales (CSR)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-full bg-transparent text-white text-lg pr-6 focus:outline-none placeholder-slate-500"
          />
        </div>
      </div>

      {/* Resultados de Búsqueda */}
      {query.trim().length >= 3 && (
        <section className="mb-20 bg-slate-900/50 p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-8 w-1.5 bg-purple-500 rounded-full"></div>
            <h2 className="text-2xl font-bold">Resultados de búsqueda</h2>
          </div>
          
          {loadingSearch ? (
             <div className="flex justify-center py-12">
               <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500"></div>
             </div>
          ) : searchResults.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {searchResults.slice(0, 5).map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} onClick={() => openDetails(movie.imdbID)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 font-medium">No se encontraron coincidencias.</div>
          )}
        </section>
      )}

      {/* Galería SSR */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="h-8 w-1.5 bg-blue-500 rounded-full"></div>
          <h2 className="text-2xl font-bold">Tendencias Actuales (SSR)</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {initialMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} onClick={() => openDetails(movie.imdbID)} />
          ))}
        </div>
      </section>

      {/* MODAL PROFESIONAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
            <button onClick={closeModal} className="absolute top-3 right-3 z-10 w-10 h-10 bg-black/50 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors">✕</button>

            {loadingDetails ? (
               <div className="w-full h-64 md:h-96 flex flex-col items-center justify-center">
                 <div className="w-12 h-12 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                 <p className="text-slate-400 font-medium">Cargando detalles...</p>
               </div>
            ) : selectedMovie ? (
              <>
                <div className="w-full md:w-1/3 bg-slate-950 shrink-0 h-64 md:h-auto">
                  <MovieImage posterUrl={selectedMovie.Poster} title={selectedMovie.Title} />
                </div>
                
                <div className="w-full md:w-2/3 p-6 md:p-8 overflow-y-auto">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">{selectedMovie.Title}</h2>
                  <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
                    <span className="text-blue-400 font-bold text-base">{selectedMovie.Year}</span>
                    <span className="px-2 py-1 bg-slate-800 text-slate-300 rounded font-medium border border-slate-700">{selectedMovie.Runtime}</span>
                    <span className="flex items-center gap-1 text-yellow-500 font-bold bg-yellow-500/10 px-2 py-1 rounded">⭐ {selectedMovie.imdbRating}</span>
                  </div>
                  
                  <div className="mb-8">
                    <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Sinopsis</h3>
                    <p className="text-slate-300 text-base leading-relaxed">{selectedMovie.Plot}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50"><span className="block text-slate-500 text-xs uppercase font-bold mb-1">Director</span><span className="text-slate-200">{selectedMovie.Director}</span></div>
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50"><span className="block text-slate-500 text-xs uppercase font-bold mb-1">Géneros</span><span className="text-slate-200">{selectedMovie.Genre}</span></div>
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 sm:col-span-2"><span className="block text-slate-500 text-xs uppercase font-bold mb-1">Reparto Principal</span><span className="text-slate-200">{selectedMovie.Actors}</span></div>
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

// Sub-componente de tarjeta estilizada
function MovieCard({ movie, onClick }: { movie: Movie, onClick: () => void }) {
  return (
    <article onClick={onClick} className="group relative bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-800 hover:border-slate-600 hover:shadow-2xl hover:shadow-blue-500/20 cursor-pointer transition-all duration-300 flex flex-col">
      <div className="aspect-[2/3] w-full overflow-hidden relative bg-slate-800">
        <MovieImage posterUrl={movie.Poster} title={movie.Title} className="group-hover:scale-110 transition-transform duration-500 ease-in-out" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-4 z-10 flex-1 flex flex-col justify-between">
        <h3 className="font-bold text-slate-200 truncate group-hover:text-blue-400 transition-colors" title={movie.Title}>{movie.Title}</h3>
        <div className="flex justify-between items-center text-xs text-slate-500 mt-2">
          <span className="font-semibold text-blue-400">{movie.Year}</span>
          <span className="uppercase px-1.5 py-0.5 bg-slate-800 rounded">{movie.Type}</span>
        </div>
      </div>
    </article>
  );
}