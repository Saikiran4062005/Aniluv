import { useState } from "react";
import { Trophy } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { AnimeCard } from "@/components/AnimeCard";
import { AnimeGridSkeleton } from "@/components/AnimeCardSkeleton";
import { getTopAnime, convertJikanToAnime } from "@/lib/jikanApi";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const TopRatedPage = () => {
  const [page, setPage] = useState(1);
  const [allAnime, setAllAnime] = useState<ReturnType<typeof convertJikanToAnime>[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["top-rated", page],
    queryFn: async () => {
      const response = await getTopAnime("bypopularity", page, 25);
      const converted = response.data.map(convertJikanToAnime);
      if (page === 1) {
        setAllAnime(converted);
      } else {
        setAllAnime(prev => [...prev, ...converted]);
      }
      return { items: converted, hasMore: response.pagination.has_next_page };
    },
    staleTime: 1000 * 60 * 30,
  });

  return (
    <MainLayout>
      <section className="py-12 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-400 mb-6">
            <Trophy className="w-5 h-5" />
            <span className="font-medium">Hall of Fame</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Top Rated <span className="text-gradient">Anime</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The highest-rated anime series from MyAnimeList. Only the best of the best make it to this list.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {isLoading && page === 1 && <AnimeGridSkeleton count={12} />}

        {allAnime.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {allAnime.map((anime, index) => (
              <div
                key={`${anime.id}-${index}`}
                className="animate-fade-in-up"
                style={{ animationDelay: `${(index % 25) * 30}ms` }}
              >
                <AnimeCard anime={anime} />
              </div>
            ))}
          </div>
        )}

        {data?.hasMore && (
          <div className="text-center pt-8">
            <Button
              onClick={() => setPage(p => p + 1)}
              disabled={isLoading}
              className="btn-neon-secondary"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Loading...
                </>
              ) : (
                "Load More"
              )}
            </Button>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default TopRatedPage;
