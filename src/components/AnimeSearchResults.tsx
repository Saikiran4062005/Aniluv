import { Anime } from "@/data/animeData";
import { AnimeCard } from "./AnimeCard";
import { Button } from "@/components/ui/button";
import { Loader2, Search, AlertCircle } from "lucide-react";

interface AnimeSearchResultsProps {
  results: Anime[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  totalItems: number;
  onLoadMore: () => void;
  searchQuery: string;
}

export function AnimeSearchResults({
  results,
  isLoading,
  error,
  hasMore,
  totalItems,
  onLoadMore,
  searchQuery,
}: AnimeSearchResultsProps) {
  if (error) {
    return (
      <div className="glass rounded-xl p-8 text-center">
        <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
        <h3 className="text-xl font-display font-semibold text-foreground mb-2">
          Search Error
        </h3>
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (!searchQuery) {
    return null;
  }

  if (isLoading && results.length === 0) {
    return (
      <div className="glass rounded-xl p-12 text-center">
        <Loader2 className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
        <p className="text-muted-foreground">Searching anime database...</p>
      </div>
    );
  }

  if (results.length === 0 && !isLoading) {
    return (
      <div className="glass rounded-xl p-8 text-center">
        <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-display font-semibold text-foreground mb-2">
          No Results Found
        </h3>
        <p className="text-muted-foreground">
          No anime found for "{searchQuery}". Try a different search term.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-display font-semibold text-foreground">
          🔍 Search Results for "{searchQuery}"
        </h2>
        <span className="text-sm text-muted-foreground">
          {totalItems.toLocaleString()} anime found
        </span>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {results.map((anime) => (
          <AnimeCard key={`search-${anime.id}`} anime={anime} />
        ))}
      </div>

      {/* Load More */}
      {hasMore && (
        <div className="text-center pt-6">
          <Button
            onClick={onLoadMore}
            disabled={isLoading}
            className="btn-neon-secondary"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Loading...
              </>
            ) : (
              "Load More Results"
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
