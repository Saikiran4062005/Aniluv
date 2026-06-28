import { useState, useCallback } from "react";
import { searchAnime, convertJikanToAnime, JikanAnime } from "@/lib/jikanApi";
import { Anime } from "@/data/animeData";

interface UseAnimeSearchResult {
  results: Anime[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  currentPage: number;
  totalItems: number;
  search: (query: string, page?: number) => Promise<void>;
  loadMore: () => Promise<void>;
  clearResults: () => void;
}

export function useAnimeSearch(): UseAnimeSearchResult {
  const [results, setResults] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [currentQuery, setCurrentQuery] = useState("");

  const search = useCallback(async (query: string, page = 1) => {
    if (!query.trim()) {
      setResults([]);
      setHasMore(false);
      setTotalItems(0);
      return;
    }

    setIsLoading(true);
    setError(null);
    setCurrentQuery(query);

    try {
      const response = await searchAnime(query, page);
      const convertedResults = response.data.map(convertJikanToAnime);
      
      if (page === 1) {
        setResults(convertedResults);
      } else {
        setResults(prev => [...prev, ...convertedResults]);
      }
      
      setCurrentPage(page);
      setHasMore(response.pagination.has_next_page);
      setTotalItems(response.pagination.items.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to search anime");
      if (page === 1) {
        setResults([]);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMore = useCallback(async () => {
    if (!hasMore || isLoading || !currentQuery) return;
    await search(currentQuery, currentPage + 1);
  }, [hasMore, isLoading, currentQuery, currentPage, search]);

  const clearResults = useCallback(() => {
    setResults([]);
    setHasMore(false);
    setCurrentPage(1);
    setTotalItems(0);
    setCurrentQuery("");
    setError(null);
  }, []);

  return {
    results,
    isLoading,
    error,
    hasMore,
    currentPage,
    totalItems,
    search,
    loadMore,
    clearResults,
  };
}
