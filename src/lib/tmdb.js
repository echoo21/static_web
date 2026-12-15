import axios from "axios";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: { Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}` },
  timeout: 10_000,
});

// ---- In-memory response cache ----
const cache = new Map();
const MAX_CACHE = 30;

function cacheKey(config) {
  const params = config.params
    ? Object.keys(config.params)
        .sort()
        .map((key) => `${key}=${config.params[key]}`)
        .join("&")
    : "";
  return `${config.method}:${config.url}${params ? `?${params}` : ""}`;
}

tmdb.interceptors.request.use((config) => {
  const key = cacheKey(config);
  if (config.method === "get" && cache.has(key)) {
    config.adapter = () =>
      Promise.resolve({ data: cache.get(key), status: 200, statusText: "OK", headers: {}, config });
  }
  return config;
});

tmdb.interceptors.response.use((response) => {
  if (response.config.method === "get") {
    cache.set(cacheKey(response.config), response.data);
    if (cache.size > MAX_CACHE) {
      const first = cache.keys().next().value;
      if (first) cache.delete(first);
    }
  }
  return response;
});

export default tmdb;

// ---- Shared fetch helpers ----
function get(endpoint, config) {
  return tmdb
    .get(endpoint, config)
    .then((response) => response.data)
    .catch((err) => {
      if (!axios.isCancel(err)) console.error(`failed to fetch ${endpoint}:`, err);
    });
}

/** Generic paginated list (TMDB returns { results: [...] }) */
export const fetchList = (endpoint) => get(endpoint);

/** Detail endpoints — single object */
export const fetchMovieDetail = (id) => get(`movie/${id}`);
export const fetchDramaDetail = (id) => get(`tv/${id}`);

/** Multi-search across movies and TV */
export const searchMulti = (query, signal) =>
  get("search/multi", { params: { query, include_adult: false }, signal }).then(
    (data) => data?.results ?? [],
  );

/** Build a TMDB image URL */
export function imgUrl(path, size = "w500") {
  if (!path) return "https://placehold.co/500x750?text=No+Image";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
