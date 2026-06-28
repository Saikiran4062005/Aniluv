import { useQuery } from "@tanstack/react-query";
import { getAnimeByGenre, convertJikanToAnime } from "@/lib/jikanApi";
import { AnimeCard } from "./AnimeCard";
import { AnimeGridSkeleton } from "./AnimeCardSkeleton";
import { FadeInUp, StaggerContainer, StaggerItem } from "./MotionWrapper";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface GenreAnimeSectionProps {
  genreId: number;
  genreName: string;
  emoji: string;
}

export function GenreAnimeSection({ genreId, genreName, emoji }: GenreAnimeSectionProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["genre-anime", genreId],
    queryFn: async () => {
      const response = await getAnimeByGenre(genreId, 1, 15);
      return response.data.map(convertJikanToAnime);
    },
    staleTime: 1000 * 60 * 30,
  });

  if (error) return null;

  return (
    <section className="py-8">
      <FadeInUp>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            {emoji} Top {genreName}
          </h2>
          <Link
            to={`/genre/${genreId}/${genreName.toLowerCase()}`}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            See More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </FadeInUp>

      {isLoading && <AnimeGridSkeleton count={6} />}

      {data && data.length > 0 && (
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {data.slice(0, 15).map((anime) => (
            <StaggerItem key={anime.id}>
              <AnimeCard anime={anime} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </section>
  );
}
