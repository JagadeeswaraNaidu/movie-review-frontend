const TMDB_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

function getKey() {
  return import.meta.env.VITE_TMDB_API_KEY || "";
}

async function request(path, params = {}) {
  const key = getKey();
  const url = new URL(`${TMDB_BASE}${path}`);
  url.searchParams.set("api_key", key);

  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      url.searchParams.set(k, v);
    }
  });

  const res = await fetch(url.href);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.status_message || "TMDB request failed");
  }

  return res.json();
}

export async function searchMovies(query, page = 1) {
  return request(`/search/movie`, { query, page });
}

export async function getPopular(page = 1) {
  return request(`/movie/popular`, { page });
}

export async function getMovieDetails(id) {
  return request(`/movie/${id}`, {
    append_to_response: "credits"
  });
}

export async function getMovieRecommendations(id) {
  return request(`/movie/${id}/recommendations`);
}

export const IMAGE_BASE = IMG_BASE;