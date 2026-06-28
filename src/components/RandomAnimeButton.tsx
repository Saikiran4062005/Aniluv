import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle, X, Star, Play, Loader2, Calendar, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { searchAnime, convertJikanToAnime, getTopAnime } from "@/lib/jikanApi";
import { Anime } from "@/data/animeData";
import { PulseGlow } from "./MotionWrapper";

export function RandomAnimeButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [randomAnime, setRandomAnime] = useState<Anime | null>(null);

  const fetchRandomAnime = async () => {
    setIsLoading(true);
    setIsOpen(true);
    
    try {
      // Get a random page from top anime (1-10) and random item from that page
      const randomPage = Math.floor(Math.random() * 10) + 1;
      const response = await getTopAnime("bypopularity", randomPage, 25);
      
      if (response.data.length > 0) {
        const randomIndex = Math.floor(Math.random() * response.data.length);
        const anime = convertJikanToAnime(response.data[randomIndex]);
        setRandomAnime(anime);
      }
    } catch (error) {
      console.error("Failed to fetch random anime:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setRandomAnime(null);
  };

  const handleShuffle = () => {
    fetchRandomAnime();
  };

  return (
    <>
      {/* Floating Random Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <PulseGlow className="rounded-full">
          <Button
            onClick={fetchRandomAnime}
            className="w-14 h-14 rounded-full bg-gradient-primary shadow-lg hover:scale-110 transition-transform"
            size="icon"
          >
            <Shuffle className="w-6 h-6 text-white" />
          </Button>
        </PulseGlow>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
              onClick={handleClose}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-lg"
            >
              <div className="glass-strong rounded-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="text-lg font-display font-bold text-foreground flex items-center gap-2">
                    <Shuffle className="w-5 h-5 text-primary" />
                    Random Discovery
                  </h3>
                  <Button variant="ghost" size="icon" onClick={handleClose}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Content */}
                <div className="p-6">
                  {isLoading && (
                    <div className="flex flex-col items-center justify-center py-12">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Loader2 className="w-12 h-12 text-primary" />
                      </motion.div>
                      <p className="mt-4 text-muted-foreground">Finding your next adventure...</p>
                    </div>
                  )}

                  {!isLoading && randomAnime && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      {/* Anime Card */}
                      <div className="flex gap-4">
                        <img
                          src={randomAnime.image}
                          alt={randomAnime.title}
                          className="w-32 h-48 object-cover rounded-xl"
                        />
                        <div className="flex-1 space-y-2">
                          <h4 className="text-xl font-display font-bold text-foreground line-clamp-2">
                            {randomAnime.title}
                          </h4>
                          
                          <div className="flex items-center gap-2">
                            <span className="rating-badge">
                              <Star className="w-3 h-3" />
                              {randomAnime.imdbRating}
                            </span>
                            <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                              randomAnime.status === 'Ongoing' 
                                ? 'bg-neon-green/90 text-background' 
                                : 'bg-secondary/90 text-secondary-foreground'
                            }`}>
                              {randomAnime.status}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {randomAnime.year}
                            </span>
                            <span className="flex items-center gap-1">
                              <Tv className="w-4 h-4" />
                              {randomAnime.episodes} eps
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {randomAnime.genres.slice(0, 3).map((genre) => (
                              <span key={genre} className="genre-tag text-xs">
                                {genre}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {randomAnime.synopsis}
                      </p>

                      {/* Actions */}
                      <div className="flex gap-3 pt-2">
                        <Link
                          to={`/anime/${randomAnime.id}`}
                          className="flex-1 btn-neon text-center flex items-center justify-center gap-2"
                          onClick={handleClose}
                        >
                          <Play className="w-4 h-4" />
                          View Details
                        </Link>
                        <Button
                          onClick={handleShuffle}
                          variant="outline"
                          className="flex items-center gap-2"
                        >
                          <Shuffle className="w-4 h-4" />
                          Shuffle
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
