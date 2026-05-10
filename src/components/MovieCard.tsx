import Link from 'next/link';

interface MovieCardProps {
  id: string;
  title: string;
  thumbnail: string;
  genres: string;
}

export default function MovieCard({ id, title, thumbnail, genres }: MovieCardProps) {
  return (
    <Link href={`/movie/${id}`} className="group">
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-md transition-transform duration-300 group-hover:scale-105">
        <div className="relative h-72 w-full">
          <img
            src={thumbnail}
            alt={title}
            className="object-cover h-full w-full"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg truncate">{title}</h3>
          <p className="text-gray-400 text-sm truncate">{genres}</p>
        </div>
      </div>
    </Link>
  );
}
