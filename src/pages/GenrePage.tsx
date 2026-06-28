import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/layouts/MainLayout";
import { AnimeCard } from "@/components/AnimeCard";
import { AnimeGridSkeleton } from "@/components/AnimeCardSkeleton";
import { getAnimeByGenre, convertJikanToAnime } from "@/lib/jikanApi";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const GenrePage = () => {
  const { genreId, genreName } = useParams<{ genreId: string; genreName: string }>();
  const [page, setPage] = useState(1);
  const [allAnime, setAllAnime] = useState<ReturnType<typeof convertJikanToAnime>[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["genre-page", genreId, page],
    queryFn: async () => {
      const response = await getAnimeByGenre(Number(genreId), page, 25);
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

  const displayName = genreName ? genreName.charAt(0).toUpperCase() + genreName.slice(1) : "Genre";

  return (
    <MainLayout>
      <section className="py-12 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Top <span className="text-gradient">{displayName}</span> Anime
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Browse the highest rated {displayName.toLowerCase()} anime from MyAnimeList.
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

export default GenrePage;
