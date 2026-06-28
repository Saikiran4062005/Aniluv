import { motion } from "framer-motion";
import { MainLayout } from "@/layouts/MainLayout";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { TrendingAnimeSection } from "@/components/TrendingAnimeSection";
import { GenreAnimeSection } from "@/components/GenreAnimeSection";
import { RandomAnimeButton } from "@/components/RandomAnimeButton";
import { FadeInUp } from "@/components/MotionWrapper";
import { animeData } from "@/data/animeData";

const GENRES = [
  { id: 1, name: "Action", emoji: "⚔️" },
  { id: 22, name: "Romance", emoji: "💕" },
  { id: 10, name: "Fantasy", emoji: "🧙" },
  { id: 14, name: "Horror", emoji: "👻" },
  { id: 4, name: "Comedy", emoji: "😂" },
  { id: 8, name: "Drama", emoji: "🎭" },
  { id: 24, name: "Sci-Fi", emoji: "🚀" },
  { id: 36, name: "Slice of Life", emoji: "🌸" },
  { id: 7, name: "Mystery", emoji: "🔍" },
  { id: 2, name: "Adventure", emoji: "🗺️" },
];

const Index = () => {
  const featuredAnime = animeData.slice(0, 5);

  return (
    <MainLayout>
      <RandomAnimeButton />

      <section className="relative">
        <FeaturedCarousel animes={featuredAnime} />
      </section>

      <div className="container mx-auto px-4">
        <TrendingAnimeSection />

        {GENRES.map((genre) => (
          <GenreAnimeSection
            key={genre.id}
            genreId={genre.id}
            genreName={genre.name}
            emoji={genre.emoji}
          />
        ))}
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero mt-12">
        <div className="container mx-auto px-4 text-center">
          <FadeInUp>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Discover Your Next Favorite Anime
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Join thousands of anime enthusiasts and explore our comprehensive database of anime series, 
              complete with ratings, reviews, and detailed information.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="/anime"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="btn-neon"
              >
                Browse All Anime
              </motion.a>
              <motion.a
                href="/top-rated"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="btn-neon-secondary"
              >
                View Top Rated
              </motion.a>
            </div>
          </FadeInUp>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;
