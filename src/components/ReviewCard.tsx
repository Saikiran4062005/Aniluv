import { Star } from "lucide-react";
import { Review } from "@/data/animeData";

interface ReviewCardProps {
  review: Review;
  showAnimeTitle?: boolean;
  animeTitle?: string;
}

export function ReviewCard({ review, showAnimeTitle = false, animeTitle }: ReviewCardProps) {
  return (
    <div className="glass rounded-xl p-6 transition-all duration-300 hover:neon-glow">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <img
          src={review.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.author}`}
          alt={review.author}
          className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
        />

        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <h4 className="font-semibold text-foreground">{review.author}</h4>
              {showAnimeTitle && animeTitle && (
                <p className="text-sm text-muted-foreground">
                  reviewed <span className="text-primary">{animeTitle}</span>
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="rating-badge">
                <Star className="w-3 h-3" />
                {review.rating}/10
              </span>
            </div>
          </div>

          {/* Review Text */}
          <p className="text-foreground/80 mb-3 leading-relaxed">
            {review.text}
          </p>

          {/* Date */}
          <span className="text-sm text-muted-foreground">
            {new Date(review.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
