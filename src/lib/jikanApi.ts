// Jikan API v4 - Unofficial MyAnimeList API
// Documentation: https://docs.api.jikan.moe/

const BASE_URL = "https://api.jikan.moe/v4";

export interface JikanAnime {
  mal_id: number;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
    webp: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  trailer: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
  };
  synopsis: string | null;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  status: string;
  episodes: number | null;
  duration: string;
  rating: string;
  year: number | null;
  season: string | null;
  genres: { mal_id: number; name: string }[];
  studios: { mal_id: number; name: string }[];
  source: string;
  type: string;
  relations?: Array<{
    relation: string;
    entry: Array<{ mal_id: number; type: string; name: string; url: string }>;
  }>;
}

export interface JikanSearchResponse {
  data: JikanAnime[];
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
      count: number;
      total: number;
      per_page: number;
    };
  };
}

export interface JikanAnimeFullResponse {
  data: JikanAnime;
}

// Rate limiting helper - Jikan has a 3 requests per second limit
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 350; // ms between requests

async function rateLimitedFetch(url: string): Promise<Response> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  
  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise(resolve => setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest));
  }
  
  lastRequestTime = Date.now();
  return fetch(url);
}

export async function searchAnime(query: string, page = 1, limit = 24): Promise<JikanSearchResponse> {
  const url = `${BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}&sfw=true`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to search anime: ${response.status}`);
  }
  
  return response.json();
}

export async function getAnimeById(id: number): Promise<JikanAnimeFullResponse> {
  const url = `${BASE_URL}/anime/${id}/full`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to get anime: ${response.status}`);
  }
  
  return response.json();
}

export async function getTopAnime(filter: "airing" | "upcoming" | "bypopularity" | "favorite" = "bypopularity", page = 1, limit = 24): Promise<JikanSearchResponse> {
  const url = `${BASE_URL}/top/anime?filter=${filter}&page=${page}&limit=${limit}&sfw=true`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to get top anime: ${response.status}`);
  }
  
  return response.json();
}

export async function getSeasonalAnime(year?: number, season?: string, page = 1, limit = 24): Promise<JikanSearchResponse> {
  const url = year && season 
    ? `${BASE_URL}/seasons/${year}/${season}?page=${page}&limit=${limit}&sfw=true`
    : `${BASE_URL}/seasons/now?page=${page}&limit=${limit}&sfw=true`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to get seasonal anime: ${response.status}`);
  }
  
  return response.json();
}

export async function getAnimeCharacters(id: number): Promise<{ data: Array<{ character: { mal_id: number; name: string; images: { jpg: { image_url: string } } }; role: string }> }> {
  const url = `${BASE_URL}/anime/${id}/characters`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to get characters: ${response.status}`);
  }
  
  return response.json();
}

export async function getAnimeByGenre(genreId: number, page = 1, limit = 15): Promise<JikanSearchResponse> {
  const url = `${BASE_URL}/anime?genres=${genreId}&order_by=score&sort=desc&page=${page}&limit=${limit}&sfw=true&min_score=1`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to get genre anime: ${response.status}`);
  }
  
  return response.json();
}

export async function getAnimeEpisodes(id: number, page = 1): Promise<{ data: Array<{ mal_id: number; title: string; title_japanese: string | null; title_romanji: string | null; aired: string | null; filler: boolean; recap: boolean }>; pagination: { last_visible_page: number; has_next_page: boolean } }> {
  const url = `${BASE_URL}/anime/${id}/episodes?page=${page}`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to get episodes: ${response.status}`);
  }
  
  return response.json();
}

export async function getAnimeReviews(id: number, page = 1): Promise<{ data: Array<{ mal_id: number; type: string; date: string; review: string; score: number; user: { username: string; images: { jpg: { image_url: string } } } }>; pagination: { last_visible_page: number; has_next_page: boolean } }> {
  const url = `${BASE_URL}/anime/${id}/reviews?page=${page}`;
  const response = await rateLimitedFetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to get reviews: ${response.status}`);
  }
  
  return response.json();
}

// Convert Jikan anime to local Anime format
export function convertJikanToAnime(jikan: JikanAnime) {
  return {
    id: jikan.mal_id.toString(),
    title: jikan.title_english || jikan.title,
    image: jikan.images.webp?.large_image_url || jikan.images.jpg.large_image_url || jikan.images.jpg.image_url,
    bannerImage: jikan.images.webp?.large_image_url || jikan.images.jpg.large_image_url,
    synopsis: jikan.synopsis || "No synopsis available.",
    genres: jikan.genres.map(g => g.name),
    imdbRating: jikan.score || 0,
    year: jikan.year || new Date().getFullYear(),
    studio: jikan.studios.map(s => s.name).join(", ") || "Unknown",
    trailerUrl: jikan.trailer.embed_url || undefined,
    episodes: jikan.episodes || 0,
    status: jikan.status === "Currently Airing" ? "Ongoing" as const : 
            jikan.status === "Not yet aired" ? "Upcoming" as const : "Completed" as const,
    popularity: jikan.popularity || 0,
  };
}
