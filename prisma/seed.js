const { PrismaClient } = require('@prisma/client');

async function main() {
  const prisma = new PrismaClient();

  const movies = [
    {
      title: 'Inception',
      description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      genres: 'Action, Sci-Fi, Adventure',
      thumbnail: 'https://image.tmdb.org/t/p/w500/oSR999M96I79S969S96I79S969S.jpg',
      trailer_link: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
      embed_link: 'https://vidsrc.me/embed/movie?imdb=tt1133985',
      imdb_id: 'tt1133985',
      tmdb_id: '27205',
    },
    {
      title: 'The Matrix',
      description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
      genres: 'Action, Sci-Fi',
      thumbnail: 'https://image.tmdb.org/t/p/w500/f89U3Y9L7oUrptmYpS3v91o91o.jpg',
      trailer_link: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
      embed_link: 'https://vidsrc.me/embed/movie?imdb=tt0133093',
      imdb_id: 'tt0133093',
      tmdb_id: '603',
    },
  ];

  for (const movie of movies) {
    await prisma.movie.upsert({
      where: { tmdb_id: movie.tmdb_id },
      update: {},
      create: movie,
    });
  }
  console.log('Seed data created');
  await prisma.$disconnect();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
