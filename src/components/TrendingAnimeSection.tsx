import { useQuery } from "@tanstack/react-query";
import { getSeasonalAnime, convertJikanToAnime } from "@/lib/jikanApi";
import { AnimeCard } from "./AnimeCard";
import { AnimeGridSkeleton } from "./AnimeCardSkeleton";
import { StaggerContainer, StaggerItem, FadeInUp } from "./MotionWrapper";
import { Link } from "react-router-dom";
import { ArrowRight, Flame, AlertCircle } from "lucide-react";

export function TrendingAnimeSection() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["seasonal-anime"],
    queryFn: async () => {
      const response = await getSeasonalAnime(undefined, undefined, 1, 18);
      return response.data.map(convertJikanToAnime);
    },
    staleTime: 1000 * 60 * 30, // Cache for 30 minutes
  });

  return (
    <section className="py-12">
      <FadeInUp>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-primary">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              🔥 Currently Airing
            </h2>
          </div>
          <Link
            to="/anime"
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </FadeInUp>

      {error && (
        <div className="glass rounded-xl p-8 text-center">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <p className="text-muted-foreground">Failed to load trending anime. Please try again later.</p>
        </div>
      )}

      {isLoading && <AnimeGridSkeleton count={6} />}

      {data && data.length > 0 && (
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {data.map((anime) => (
            <StaggerItem key={anime.id}>
              <AnimeCard anime={anime} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </section>
  );
}
