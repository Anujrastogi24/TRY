'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <nav className="bg-gray-900 text-white p-4 shadow-lg">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-red-600 mb-4 md:mb-0">
          MOVIEFLIX
        </Link>
        <form onSubmit={handleSearch} className="flex w-full md:w-1/2">
          <input
            type="text"
            name="q"
            placeholder="Search for a movie..."
            className="w-full p-2 rounded-l bg-gray-800 border border-gray-700 focus:outline-none focus:border-red-600 text-white"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="bg-red-600 px-4 py-2 rounded-r hover:bg-red-700 transition"
          >
            Search
          </button>
        </form>
        <div className="hidden md:flex space-x-6 mt-4 md:mt-0">
          <Link href="/" className="hover:text-red-500">Home</Link>
          <Link href="/movies" className="hover:text-red-500">Movies</Link>
        </div>
      </div>
    </nav>
  );
}
