import Navbar from '@/components/Navbar';
import prisma from '@/lib/prisma';
import MovieCard from '@/components/MovieCard';

export default async function Home() {
  const movies = await prisma.movie.findMany({
    take: 12,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Recommended Movies</h1>
        {movies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-400">No movies found in database. Search for one to add it!</p>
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
