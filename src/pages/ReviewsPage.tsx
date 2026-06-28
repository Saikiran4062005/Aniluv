import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";
import { ReviewCard } from "@/components/ReviewCard";
import { animeData, reviewsData } from "@/data/animeData";

const ReviewsPage = () => {
  // Get all reviews with anime info
  const reviewsWithAnime = reviewsData.map((review) => {
    const anime = animeData.find((a) => a.id === review.animeId);
    return { ...review, anime };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <MainLayout>
      {/* Hero */}
      <section className="py-12 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              User <span className="text-gradient">Reviews</span>
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Read what our community has to say about their favorite anime series. 
            Discover new shows through authentic user experiences and recommendations.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {reviewsWithAnime.map((review, index) => (
            <div
              key={review.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Link to={`/anime/${review.animeId}`} className="block group">
                <div className="flex gap-4 mb-4">
                  <img
                    src={review.anime?.image}
                    alt={review.anime?.title}
                    className="w-20 h-28 object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                      {review.anime?.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {review.anime?.genres.slice(0, 2).map((genre) => (
                        <span key={genre} className="text-xs text-primary/80">
                          {genre}
                        </span>
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {review.anime?.year} • {review.anime?.episodes} eps
                    </div>
                  </div>
                </div>
              </Link>
              <ReviewCard review={review} />
            </div>
          ))}
        </div>

        {reviewsWithAnime.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">💬</div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-2">
              No reviews yet
            </h3>
            <p className="text-muted-foreground mb-4">
              Be the first to share your thoughts on your favorite anime!
            </p>
            <Link to="/anime" className="btn-neon">
              Browse Anime
            </Link>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ReviewsPage;
