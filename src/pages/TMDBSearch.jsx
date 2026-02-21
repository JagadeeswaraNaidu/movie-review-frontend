import React, { useState, useEffect } from "react";
import { searchMovies, getPopular, IMAGE_BASE } from "../api/tmdb";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function TMDBSearch() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = query
          ? await searchMovies(query, page)
          : await getPopular(page);

        setResults(res.results || []);
        setTotalPages(res.total_pages || 1);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query, page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        🎬 Explore Movies
      </h1>

      <div className="max-w-3xl mx-auto mb-10">
        <form onSubmit={handleSearch}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies..."
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-red-600"
          />
        </form>
      </div>

      {loading && <p className="text-center">Loading...</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {results.map((movie) => (
          <Link key={movie.id} to={`/tmdb/${movie.id}`}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={
                  movie.poster_path
                    ? `${IMAGE_BASE}${movie.poster_path}`
                    : "https://via.placeholder.com/500x750?text=No+Image"
                }
                alt={movie.title}
                className="w-full h-72 object-cover"
              />
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">
                  {movie.title}
                </h3>
                <p className="text-yellow-400 text-xs">
                  ⭐ {movie.vote_average}
                </p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-12 flex justify-center items-center gap-6">
          <button
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
            className={`px-6 py-2 rounded-lg transition ${
              page === 1
                ? "bg-gray-700 cursor-not-allowed"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            ⬅ Prev
          </button>

          <span className="text-gray-400">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className={`px-6 py-2 rounded-lg transition ${
              page === totalPages
                ? "bg-gray-700 cursor-not-allowed"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            Next ➡
          </button>
        </div>
      )}
    </div>
  );
}

export default TMDBSearch;