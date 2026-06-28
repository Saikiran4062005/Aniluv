import { AnimeCard } from "./AnimeCard";
import { Anime } from "@/data/animeData";

interface AnimeGridProps {
  animes: Anime[];
  title?: string;
  showAll?: boolean;
  allLink?: string;
}

export function AnimeGrid({ animes, title, showAll = false, allLink = "/anime" }: AnimeGridProps) {
  return (
    <section className="py-8">
      {title && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            {title}
          </h2>
          {showAll && (
            <a
              href={allLink}
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              View All →
            </a>
          )}
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {animes.map((anime, index) => (
          <div
            key={anime.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <AnimeCard anime={anime} />
          </div>
        ))}
      </div>
    </section>
  );
}
