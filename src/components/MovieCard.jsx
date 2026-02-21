import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const id = movie._id || movie.id;
  const poster = movie.poster || movie.image || movie.poster_path
    ? (movie.poster || movie.image || `https://image.tmdb.org/t/p/w500${movie.poster_path}`)
    : "/assets/sample-movie.svg";

  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
      <div className="relative">
        <img src={poster} alt={movie.title} className="w-full h-44 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 text-white">
          <h3 className="text-lg font-bold leading-tight">{movie.title}</h3>
          {movie.genre && <div className="text-xs text-gray-200">{movie.genre}</div>}
        </div>
        <div className="absolute top-3 right-3 bg-yellow-300 text-black px-2 py-1 rounded font-semibold text-sm">{movie.averageRating ?? 'N/A'}</div>
      </div>

      <div className="p-4">
        <p className="text-sm text-gray-600 h-14 overflow-hidden">{movie.synopsis || movie.overview || ''}</p>
        <div className="mt-4 flex items-center justify-between">
          <Link to={`/movie/${id}`} className="text-indigo-600 hover:underline">Details</Link>
          <button className="btn">Add</button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;