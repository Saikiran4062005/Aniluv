import { Link } from "react-router-dom";
import { Star, Play, Calendar, Tv } from "lucide-react";
import { motion } from "framer-motion";
import { Anime } from "@/data/animeData";

interface AnimeCardProps {
  anime: Anime;
  featured?: boolean;
}

export function AnimeCard({ anime, featured = false }: AnimeCardProps) {
  if (featured) {
    return (
      <Link
        to={`/anime/${anime.id}`}
        className="group relative block h-[400px] md:h-[500px] rounded-2xl overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={anime.bannerImage || anime.image}
            alt={anime.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl"
          >
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="rating-badge">
                <Star className="w-4 h-4" />
                {anime.imdbRating}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/90 text-secondary-foreground">
                {anime.status}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
              {anime.title}
            </h2>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {anime.year}
              </span>
              <span className="flex items-center gap-1">
                <Tv className="w-4 h-4" />
                {anime.episodes} Episodes
              </span>
              <span>{anime.studio}</span>
            </div>

            {/* Synopsis */}
            <p className="text-foreground/80 line-clamp-2 mb-6 max-w-xl">
              {anime.synopsis}
            </p>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {anime.genres.slice(0, 4).map((genre) => (
                <span key={genre} className="genre-tag">
                  {genre}
                </span>
              ))}
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white text-background shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Play className="w-5 h-5" />
              View Details
            </motion.button>
          </motion.div>
        </div>
      </Link>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Link
        to={`/anime/${anime.id}`}
        className="anime-card group block"
        style={{ transform: "none" }} // Override CSS transform since we're using Framer
      >
        {/* Image Container */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <motion.img
            src={anime.image}
            alt={anime.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Rating Badge */}
          <div className="absolute top-3 right-3">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="rating-badge"
            >
              <Star className="w-3 h-3" />
              {anime.imdbRating}
            </motion.span>
          </div>

          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${
              anime.status === 'Ongoing' 
                ? 'bg-neon-green/90 text-background' 
                : anime.status === 'Completed'
                ? 'bg-secondary/90 text-secondary-foreground'
                : 'bg-neon-yellow/90 text-background'
            }`}>
              {anime.status}
            </span>
          </div>

          {/* Hover Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center neon-glow"
            >
              <Play className="w-6 h-6 text-white ml-1" />
            </motion.div>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-display font-semibold text-foreground line-clamp-1 mb-1 group-hover:text-primary transition-colors">
            {anime.title}
          </h3>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{anime.year}</span>
            <span>{anime.episodes} eps</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {anime.genres.slice(0, 2).map((genre) => (
              <span key={genre} className="text-xs text-primary/80">
                {genre}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
