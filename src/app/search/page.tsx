import Navbar from '@/components/Navbar';
import MovieCard from '@/components/MovieCard';
import { searchLocalMovies, fetchAndSaveFromTMDb } from '@/lib/movieService';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams.q || '';

  let movies = await searchLocalMovies(query);

  if (movies.length === 0 && query) {
    const newMovie = await fetchAndSaveFromTMDb(query);
    if (newMovie) {
      movies = [newMovie];
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">
          Search Results for "{query}"
        </h1>
        {movies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-400">No movies found for "{query}".</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                thumbnail={movie.thumbnail}
                genres={movie.genres}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
