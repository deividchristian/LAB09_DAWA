import axios from 'axios';
import MovieGallery from './components/MovieGallery';

interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

async function getTrendingMovies(): Promise<Movie[]> {
  const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
  try {
    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=${apiKey}&s=marvel`
    );
    return response.data.Search || [];
  } catch (error) {
    return [];
  }
}

export default async function Home() {
  const trendingMovies = await getTrendingMovies();

  return (
    <main className="min-h-screen bg-[#0B1014] text-white font-sans pb-16 selection:bg-blue-500 selection:text-white">
      {/* Cabecera monumental restaurada */}
      <header className="pt-16 pb-12 px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600">
            Catálogo Cinematic
          </span>
        </h1>
        <p className="text-slate-400 text-xl font-medium max-w-2xl mx-auto">
          Descubre las mejores películas y series en un solo lugar
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MovieGallery initialMovies={trendingMovies} />
      </div>
    </main>
  );
}