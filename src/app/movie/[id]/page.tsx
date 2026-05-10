import Navbar from '@/components/Navbar';
import MovieCard from '@/components/MovieCard';
import { getMovieById, getRecommendations } from '@/lib/movieService';
import { notFound } from 'next/navigation';

export default async function MovieDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const movie = await getMovieById(resolvedParams.id);

  if (!movie) {
    notFound();
  }

  const recommendations = await getRecommendations(movie.id);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-3/4">
            <div className="aspect-video w-full bg-gray-800 rounded-lg overflow-hidden relative">
              {movie.embed_link ? (
                <iframe
                  src={movie.embed_link}
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  title={movie.title}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-xl">Video player not available</p>
                </div>
              )}
            </div>
            <h1 className="text-3xl font-bold mt-6">{movie.title}</h1>
            <p className="text-red-500 font-semibold mt-2">{movie.genres}</p>
            <p className="text-gray-300 mt-4 leading-relaxed">{movie.description}</p>

            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-4">Trailer</h2>
              {movie.trailer_link ? (
                 <a
                  href={movie.trailer_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-red-600 px-6 py-2 rounded-full font-bold hover:bg-red-700 transition"
                 >
                  Watch Trailer on YouTube
                 </a>
              ) : (
                <p className="text-gray-500">No trailer available</p>
              )}
            </div>
          </div>

          <div className="lg:w-1/4">
             <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                <img src={movie.thumbnail} alt={movie.title} className="w-full rounded mb-4" />
                <div className="space-y-4">
                    <div>
                        <span className="text-gray-500 block text-sm uppercase">IMDb ID</span>
                        <span className="font-mono">{movie.imdb_id || 'N/A'}</span>
                    </div>
                    <div>
                        <span className="text-gray-500 block text-sm uppercase">TMDB ID</span>
                        <span className="font-mono">{movie.tmdb_id || 'N/A'}</span>
                    </div>
                </div>
             </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
          {recommendations.length === 0 ? (
            <p className="text-gray-500">No recommendations available.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {recommendations.map((rec) => (
                <MovieCard
                  key={rec.id}
                  id={rec.id}
                  title={rec.title}
                  thumbnail={rec.thumbnail}
                  genres={rec.genres}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
