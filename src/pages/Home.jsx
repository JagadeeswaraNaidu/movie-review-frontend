import { useEffect, useState } from "react";
import { getPopular, IMAGE_BASE } from "../api/tmdb";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [randomMovies, setRandomMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await getPopular(1);
        const results = data.results || [];

        setMovies(results);

        // Random 8 movies for bottom section
        const shuffled = [...results].sort(() => 0.5 - Math.random());
        setRandomMovies(shuffled.slice(0, 8));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  // Auto change hero every 5 seconds
  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setFeaturedIndex((prev) =>
        prev === movies.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  if (loading) {
    return (
      <div className="text-center mt-20 text-white text-lg">
        Loading movies...
      </div>
    );
  }

  const featuredMovie = movies[featuredIndex];

  return (
    <div className="bg-black text-white min-h-screen">

      {/* HERO SECTION */}
      <AnimatePresence mode="wait">
        <motion.div
          key={featuredMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="relative h-[500px] flex items-center"
          style={{
            backgroundImage: `url(${IMAGE_BASE}${featuredMovie.backdrop_path})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-70"></div>

          <div className="relative z-10 px-10 max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">
              {featuredMovie.title}
            </h1>
            <p className="text-gray-300 mb-4 line-clamp-3">
              {featuredMovie.overview}
            </p>

            <div className="flex items-center gap-6">
              <span className="text-yellow-400 font-semibold text-lg">
                ⭐ {featuredMovie.vote_average}
              </span>

              <Link
                to={`/tmdb/${featuredMovie.id}`}
                className="bg-red-600 px-6 py-2 rounded-lg hover:bg-red-700 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* TOP POPULAR SECTION */}
      <div className="px-6 py-12">
        <h2 className="text-3xl font-bold mb-8">
          🔥 Popular Movies
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {movies.slice(0, 8).map((movie) => (
            <Link key={movie.id} to={`/tmdb/${movie.id}`}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={`${IMAGE_BASE}${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-72 object-cover"
                />
                <div className="p-3">
                  <h3 className="text-sm font-semibold truncate">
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
      </div>

      {/* RANDOM SECTION */}
      <div className="px-6 pb-16">
        <h2 className="text-3xl font-bold mb-8">
          🎬 You May Also Like
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {randomMovies.map((movie) => (
            <Link key={movie.id} to={`/tmdb/${movie.id}`}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={`${IMAGE_BASE}${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-72 object-cover"
                />
                <div className="p-3">
                  <h3 className="text-sm font-semibold truncate">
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
      </div>
    </div>
  );
}

export default Home;