import React from "react";
import { IMAGE_BASE } from "../api/tmdb";
import { Link } from "react-router-dom";

function TMDBMovieCard({ movie }) {
  const poster = movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : "/assets/sample-movie.svg";

  return (
    <div className="card">
      <div className="flex gap-3">
        <img src={poster} alt={movie.title} className="w-28 h-40 object-cover rounded" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{movie.title}</h3>
          <p className="text-sm text-gray-500">{movie.release_date}</p>
          <p className="text-sm text-gray-700 mt-2 line-clamp-3">{movie.overview}</p>
          <div className="mt-3">
            <a href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">View on TMDB</a>
            <Link to={`/movie/${movie.id}`} className="ml-3 text-sm text-gray-600">Import to app</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TMDBMovieCard;
