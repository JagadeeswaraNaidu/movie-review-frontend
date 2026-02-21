import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getMovieDetails,
  getMovieRecommendations,
  IMAGE_BASE
} from "../api/tmdb";

function TMDBDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
        setCast((data.credits?.cast || []).slice(0, 8));

        const recs = await getMovieRecommendations(id);
        setRecommendations((recs.results || []).slice(0, 8));
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [id]);

  if (!movie) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">

      {/* Hero Section */}
      <div
        className="relative rounded-xl overflow-hidden mb-12"
        style={{
          backgroundImage: `url(${IMAGE_BASE}${movie.backdrop_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "450px"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center px-10">
          <div>
            <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
            <p className="max-w-2xl text-gray-300">{movie.overview}</p>
            <div className="mt-4 text-yellow-400 font-semibold">
              ⭐ {movie.vote_average}
            </div>
          </div>
        </div>
      </div>

      {/* Cast */}
      <h2 className="text-2xl font-semibold mb-6">Top Cast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6 mb-12">
        {cast.map((actor) => (
          <div key={actor.id} className="text-center">
            {actor.profile_path && (
              <img
                src={`${IMAGE_BASE}${actor.profile_path}`}
                alt={actor.name}
                className="w-full h-40 object-cover rounded-lg mb-2"
              />
            )}
            <p className="text-sm font-semibold">{actor.name}</p>
            <p className="text-xs text-gray-400">
              {actor.character}
            </p>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <h2 className="text-2xl font-semibold mb-6">
        Recommended Movies
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {recommendations.map((rec) => (
          <Link key={rec.id} to={`/tmdb/${rec.id}`}>
            <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition">
              {rec.poster_path && (
                <img
                  src={`${IMAGE_BASE}${rec.poster_path}`}
                  alt={rec.title}
                  className="w-full h-64 object-cover"
                />
              )}
              <div className="p-3">
                <p className="font-semibold text-sm truncate">
                  {rec.title}
                </p>
                <p className="text-yellow-400 text-xs">
                  ⭐ {rec.vote_average?.toFixed(1)}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default TMDBDetails;