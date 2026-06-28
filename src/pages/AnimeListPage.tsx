import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { AnimeSearchResults } from "@/components/AnimeSearchResults";
import { useAnimeSearch } from "@/hooks/useAnimeSearch";
import { Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const AnimeListPage = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  
  const {
    results: apiResults,
    isLoading: isSearching,
    error: searchError,
    hasMore,
    totalItems,
    search: apiSearch,
    loadMore,
    clearResults,
  } = useAnimeSearch();

  // Debounced API search
  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const timer = setTimeout(() => {
        apiSearch(searchQuery);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      clearResults();
    }
  }, [searchQuery, apiSearch, clearResults]);

  // Update from URL params
  useEffect(() => {
    const search = searchParams.get("search");
    if (search) setSearchQuery(search);
  }, [searchParams]);

  return (
    <MainLayout>
      <section className="py-12 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Anime <span className="text-gradient">Directory</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Search the entire MyAnimeList database for any anime with trailers and detailed information.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="relative mb-8 max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search any anime..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 py-6 text-lg bg-muted/50 border-border focus:border-primary rounded-xl"
          />
        </div>

        {searchQuery.trim().length < 2 ? (
          <div className="glass rounded-xl p-12 text-center">
            <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-display font-semibold text-foreground mb-2">
              Search Any Anime
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Type at least 2 characters to search the entire MyAnimeList database.
              Get poster images, trailers, and detailed information for any anime!
            </p>
          </div>
        ) : (
          <AnimeSearchResults
            results={apiResults}
            isLoading={isSearching}
            error={searchError}
            hasMore={hasMore}
            totalItems={totalItems}
            onLoadMore={loadMore}
            searchQuery={searchQuery}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default AnimeListPage;
