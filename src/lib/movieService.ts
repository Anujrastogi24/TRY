import prisma from './prisma';

export interface MovieData {
  title: string;
  description: string;
  genres: string;
  thumbnail: string;
  trailer_link?: string;
  embed_link?: string;
  imdb_id?: string;
  tmdb_id?: string;
}

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export async function searchLocalMovies(query: string) {
  return await prisma.movie.findMany({
    where: {
      OR: [
        { title: { contains: query } },
        { description: { contains: query } },
      ],
    },
  });
}

export async function getMovieById(id: string) {
  return await prisma.movie.findUnique({
    where: { id },
  });
}

export async function getRecommendations(movieId: string) {
  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) return [];

  const genres = movie.genres.split(',').map(g => g.trim());

  return await prisma.movie.findMany({
    where: {
      id: { not: movieId },
      OR: genres.map(genre => ({
        genres: { contains: genre }
      }))
    },
    take: 6,
  });
}

export async function fetchAndSaveFromTMDb(query: string) {
  if (!TMDB_API_KEY) {
    console.warn('TMDB_API_KEY is not set. Using mock data for search.');
    return await createMockMovie(query);
  }

  try {
    const searchRes = await fetch(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`);
    const searchData = await searchRes.json();

    if (searchData.results && searchData.results.length > 0) {
      const tmdbMovie = searchData.results[0];

      // Fetch extra details for trailer and imdb_id
      const detailsRes = await fetch(`${TMDB_BASE_URL}/movie/${tmdbMovie.id}?api_key=${TMDB_API_KEY}&append_to_response=videos`);
      const details = await detailsRes.json();

      const trailer = details.videos?.results?.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube');
      const trailerLink = trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : '';

      const movieData: MovieData = {
        title: details.title,
        description: details.overview,
        genres: details.genres.map((g: any) => g.name).join(', '),
        thumbnail: `https://image.tmdb.org/t/p/w500${details.poster_path}`,
        trailer_link: trailerLink,
        embed_link: `https://vidsrc.me/embed/movie?imdb=${details.imdb_id}`,
        imdb_id: details.imdb_id,
        tmdb_id: details.id.toString(),
      };

      const existing = await prisma.movie.findUnique({ where: { tmdb_id: movieData.tmdb_id } });
      if (existing) return existing;

      return await prisma.movie.create({
        data: movieData,
      });
    }
  } catch (error) {
    console.error('Error fetching from TMDb:', error);
  }

  return null;
}

async function createMockMovie(query: string) {
  const mockMovie = {
    title: query,
    description: `This is a mock description for ${query}. In a real app, this would be fetched from TMDb/IMDb.`,
    genres: 'Action, Adventure',
    thumbnail: 'https://via.placeholder.com/500x750?text=' + encodeURIComponent(query),
    trailer_link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    embed_link: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tmdb_id: 'mock-' + Math.random().toString(36).substr(2, 9),
  };

  return await prisma.movie.create({
    data: mockMovie,
  });
}
