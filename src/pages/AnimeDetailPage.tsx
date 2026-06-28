import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Star, Calendar, Tv, Building, Play, ChevronLeft, ExternalLink, Loader2, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";
import { ReviewCard } from "@/components/ReviewCard";
import { AnimeCard } from "@/components/AnimeCard";
import { animeData, reviewsData, Anime } from "@/data/animeData";
import { getAnimeById, getAnimeCharacters, getAnimeReviews, getAnimeEpisodes, convertJikanToAnime } from "@/lib/jikanApi";

interface Episode {
  mal_id: number;
  title: string;
  title_japanese: string | null;
  aired: string | null;
  filler: boolean;
  recap: boolean;
}

interface SeasonEntry {
  mal_id: number;
  name: string;
  type: string;
  relation: string;
}

const WATCH_PLATFORMS = [
  { name: "Crunchyroll", url: "https://www.crunchyroll.com/search?q=", color: "from-orange-500 to-orange-600" },
  { name: "Funimation", url: "https://www.funimation.com/search/?q=", color: "from-purple-500 to-purple-600" },
  { name: "Netflix", url: "https://www.netflix.com/search?q=", color: "from-red-600 to-red-700" },
  { name: "Hulu", url: "https://www.hulu.com/search?q=", color: "from-green-500 to-green-600" },
];

const AnimeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [anime, setAnime] = useState<Anime | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiReviews, setApiReviews] = useState<Array<{ id: string; animeId: string; username: string; avatar: string; rating: number; content: string; date: string }>>([]);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [episodePage, setEpisodePage] = useState(1);
  const [hasMoreEpisodes, setHasMoreEpisodes] = useState(false);
  const [loadingMoreEpisodes, setLoadingMoreEpisodes] = useState(false);
  const [showAllEpisodes, setShowAllEpisodes] = useState(false);

  // Seasons state
  const [seasons, setSeasons] = useState<SeasonEntry[]>([]);
  const [activeSeasonId, setActiveSeasonId] = useState<number | null>(null);
  const [seasonEpisodes, setSeasonEpisodes] = useState<Record<number, Episode[]>>({});
  const [loadingSeasonEpisodes, setLoadingSeasonEpisodes] = useState(false);
  const [seasonEpisodePage, setSeasonEpisodePage] = useState<Record<number, number>>({});
  const [seasonHasMore, setSeasonHasMore] = useState<Record<number, boolean>>({});

  const localAnime = animeData.find((a) => a.id === id);
  const animeReviews = reviewsData.filter((r) => r.animeId === id);

  useEffect(() => {
    async function fetchAnime() {
      if (localAnime) {
        setAnime(localAnime);
        setIsLoading(false);
        return;
      }

      const numericId = parseInt(id || "0");
      if (!numericId) {
        setError("Invalid anime ID");
        setIsLoading(false);
        return;
      }

      const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

      try {
        const animeResponse = await getAnimeById(numericId);
        const converted = convertJikanToAnime(animeResponse.data);
        setAnime(converted);
        setIsLoading(false);

        // Extract seasons from relations (sequels, prequels, side stories)
        const relations = animeResponse.data.relations || [];
        const seasonRelations: SeasonEntry[] = [];
        const seasonTypes = ["Sequel", "Prequel", "Side Story", "Alternative Version", "Other"];
        
        for (const rel of relations) {
          if (seasonTypes.includes(rel.relation)) {
            for (const entry of rel.entry) {
              if (entry.type === "anime") {
                seasonRelations.push({
                  mal_id: entry.mal_id,
                  name: entry.name,
                  type: entry.type,
                  relation: rel.relation,
                });
              }
            }
          }
        }
        setSeasons(seasonRelations);

        // Load secondary data with delays
        try {
          await delay(400);
          const charactersResponse = await getAnimeCharacters(numericId);
          const characters = charactersResponse.data.slice(0, 6).map(c => ({
            name: c.character.name,
            role: c.role,
            image: c.character.images.jpg.image_url,
          }));
          setAnime(prev => prev ? { ...prev, characters } : prev);
        } catch { /* ignore */ }

        try {
          await delay(400);
          const reviewsResponse = await getAnimeReviews(numericId);
          const reviews = reviewsResponse.data.slice(0, 10).map(r => ({
            id: r.mal_id.toString(),
            animeId: numericId.toString(),
            username: r.user.username,
            avatar: r.user.images.jpg.image_url,
            rating: r.score,
            content: r.review.slice(0, 500) + (r.review.length > 500 ? "..." : ""),
            date: new Date(r.date).toLocaleDateString(),
          }));
          setApiReviews(reviews);
        } catch { /* ignore */ }

        try {
          await delay(400);
          const episodesResponse = await getAnimeEpisodes(numericId);
          setEpisodes(episodesResponse.data);
          setHasMoreEpisodes(episodesResponse.pagination.has_next_page);
        } catch { /* ignore */ }

      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load anime");
        setIsLoading(false);
      }
    }

    // Reset state on id change
    setEpisodes([]);
    setEpisodePage(1);
    setHasMoreEpisodes(false);
    setShowAllEpisodes(false);
    setSeasons([]);
    setActiveSeasonId(null);
    setSeasonEpisodes({});
    setSeasonEpisodePage({});
    setSeasonHasMore({});
    setApiReviews([]);
    setIsLoading(true);
    setError(null);

    fetchAnime();
  }, [id]);

  const loadMoreEpisodes = async () => {
    const numericId = parseInt(id || "0");
    if (!numericId || loadingMoreEpisodes) return;

    setLoadingMoreEpisodes(true);
    try {
      const nextPage = episodePage + 1;
      const response = await getAnimeEpisodes(numericId, nextPage);
      setEpisodes(prev => [...prev, ...response.data]);
      setEpisodePage(nextPage);
      setHasMoreEpisodes(response.pagination.has_next_page);
    } catch (err) {
      console.error("Failed to load more episodes", err);
    } finally {
      setLoadingMoreEpisodes(false);
    }
  };

  // Load episodes for a season
  const loadSeasonEpisodes = async (seasonId: number) => {
    if (seasonEpisodes[seasonId]) {
      setActiveSeasonId(seasonId);
      return;
    }

    setActiveSeasonId(seasonId);
    setLoadingSeasonEpisodes(true);
    try {
      const response = await getAnimeEpisodes(seasonId);
      setSeasonEpisodes(prev => ({ ...prev, [seasonId]: response.data }));
      setSeasonEpisodePage(prev => ({ ...prev, [seasonId]: 1 }));
      setSeasonHasMore(prev => ({ ...prev, [seasonId]: response.pagination.has_next_page }));
    } catch {
      setSeasonEpisodes(prev => ({ ...prev, [seasonId]: [] }));
    } finally {
      setLoadingSeasonEpisodes(false);
    }
  };

  const loadMoreSeasonEpisodes = async (seasonId: number) => {
    if (loadingSeasonEpisodes) return;
    setLoadingSeasonEpisodes(true);
    try {
      const nextPage = (seasonEpisodePage[seasonId] || 1) + 1;
      const response = await getAnimeEpisodes(seasonId, nextPage);
      setSeasonEpisodes(prev => ({
        ...prev,
        [seasonId]: [...(prev[seasonId] || []), ...response.data],
      }));
      setSeasonEpisodePage(prev => ({ ...prev, [seasonId]: nextPage }));
      setSeasonHasMore(prev => ({ ...prev, [seasonId]: response.pagination.has_next_page }));
    } catch {
      /* ignore */
    } finally {
      setLoadingSeasonEpisodes(false);
    }
  };

  const relatedAnime = animeData
    .filter((a) => a.id !== id && a.genres.some((g) => anime?.genres.includes(g)))
    .slice(0, 4);

  const displayedEpisodes = showAllEpisodes ? episodes : episodes.slice(0, 25);
  const currentNumericId = parseInt(id || "0");

  if (isLoading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-20 text-center">
          <Loader2 className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted-foreground">Loading anime details...</p>
        </div>
      </MainLayout>
    );
  }

  if (error || !anime) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">😢</div>
          <h1 className="text-3xl font-display font-bold text-foreground mb-4">
            Anime Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            {error || "The anime you're looking for doesn't exist in our database."}
          </p>
          <Link to="/anime" className="btn-neon">
            Browse All Anime
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Hero Banner */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={anime.bannerImage || anime.image}
            alt={anime.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
        </div>

        <div className="absolute top-24 left-6 z-10">
          <Link to="/">
            <button className="watch-btn">
              <ChevronLeft className="w-4 h-4 mr-2 inline" />
              Back
            </button>
          </Link>
        </div>

        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-8">
            <div className="flex flex-col md:flex-row gap-6 items-end">
              <div className="hidden md:block w-48 flex-shrink-0 -mb-24 z-10">
                <img
                  src={anime.image}
                  alt={anime.title}
                  className="w-full rounded-xl shadow-2xl border-4 border-background"
                />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="rating-badge">
                    <Star className="w-4 h-4" />
                    {anime.imdbRating}
                  </span>
                  <span className={`px-3 py-1 rounded-md text-sm font-medium ${
                    anime.status === 'Ongoing'
                      ? 'bg-neon-green/90 text-background'
                      : 'bg-secondary/90 text-secondary-foreground'
                  }`}>
                    {anime.status}
                  </span>
                </div>

                <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
                  {anime.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    {anime.year}
                  </span>
                  <span className="flex items-center gap-2">
                    <Tv className="w-4 h-4 text-primary" />
                    {anime.episodes} Episodes
                  </span>
                  <span className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-primary" />
                    {anime.studio}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {anime.genres.map((genre) => (
                    <Link
                      key={genre}
                      to={`/anime?genre=${genre}`}
                      className="genre-tag hover:bg-primary/30 transition-colors"
                    >
                      {genre}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Synopsis */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-xl font-display font-semibold text-foreground mb-4">
                Synopsis
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                {anime.synopsis}
              </p>
            </div>

            {/* Trailer */}
            {anime.trailerUrl && (
              <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Play className="w-5 h-5 text-primary" />
                  Trailer
                </h2>
                <div className="relative aspect-video rounded-lg overflow-hidden">
                  <iframe
                    src={anime.trailerUrl}
                    title={`${anime.title} Trailer`}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Seasons & Episodes Section */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-xl font-display font-semibold text-foreground mb-2 flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
                Seasons & Episodes
              </h2>
              <p className="text-sm text-muted-foreground mb-4">Click an episode to find where to watch it</p>

              {/* Season Tabs */}
              {seasons.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  <button
                    onClick={() => setActiveSeasonId(null)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      activeSeasonId === null
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {anime.title}
                  </button>
                  {seasons.map((season) => (
                    <button
                      key={season.mal_id}
                      onClick={() => loadSeasonEpisodes(season.mal_id)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        activeSeasonId === season.mal_id
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <span className="truncate max-w-[200px] inline-block align-bottom">{season.name}</span>
                      <span className="ml-1.5 text-xs opacity-70">({season.relation})</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Current Season / Main Episodes */}
              {activeSeasonId === null ? (
                <>
                  {episodes.length > 0 ? (
                    <div className="space-y-2">
                      {displayedEpisodes.map((ep) => (
                        <EpisodeItem key={ep.mal_id} episode={ep} animeTitle={anime.title} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-6">No episodes found.</p>
                  )}

                  <div className="flex gap-3 mt-4">
                    {episodes.length > 25 && (
                      <button
                        onClick={() => setShowAllEpisodes(!showAllEpisodes)}
                        className="watch-btn flex items-center gap-2"
                      >
                        {showAllEpisodes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        {showAllEpisodes ? "Show Less" : `Show All ${episodes.length} Episodes`}
                      </button>
                    )}
                    {hasMoreEpisodes && (
                      <button
                        onClick={loadMoreEpisodes}
                        disabled={loadingMoreEpisodes}
                        className="watch-btn flex items-center gap-2"
                      >
                        {loadingMoreEpisodes ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                        Load More Episodes
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* Season info bar */}
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-sm text-muted-foreground">
                      {seasons.find(s => s.mal_id === activeSeasonId)?.name}
                    </span>
                    <button
                      onClick={() => navigate(`/anime/${activeSeasonId}`)}
                      className="text-xs text-primary hover:underline flex items-center gap-1"
                    >
                      View full details <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  {loadingSeasonEpisodes && !seasonEpisodes[activeSeasonId] ? (
                    <div className="flex items-center justify-center py-10">
                      <Loader2 className="w-6 h-6 text-primary animate-spin" />
                      <span className="ml-2 text-muted-foreground text-sm">Loading episodes...</span>
                    </div>
                  ) : (seasonEpisodes[activeSeasonId] || []).length > 0 ? (
                    <div className="space-y-2">
                      {(seasonEpisodes[activeSeasonId] || []).map((ep) => (
                        <EpisodeItem
                          key={ep.mal_id}
                          episode={ep}
                          animeTitle={seasons.find(s => s.mal_id === activeSeasonId)?.name || anime.title}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-6">No episodes found for this season.</p>
                  )}

                  {seasonHasMore[activeSeasonId] && (
                    <div className="mt-4">
                      <button
                        onClick={() => loadMoreSeasonEpisodes(activeSeasonId)}
                        disabled={loadingSeasonEpisodes}
                        className="watch-btn flex items-center gap-2"
                      >
                        {loadingSeasonEpisodes ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                        Load More Episodes
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Characters */}
            {anime.characters && anime.characters.length > 0 && (
              <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">
                  Characters
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {anime.characters.map((character) => (
                    <div
                      key={character.name}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                    >
                      <img
                        src={character.image}
                        alt={character.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                      />
                      <div>
                        <div className="font-medium text-foreground">{character.name}</div>
                        <div className="text-sm text-muted-foreground">{character.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div>
              <h2 className="text-xl font-display font-semibold text-foreground mb-4">
                User Reviews ({(animeReviews.length + apiReviews.length) || 0})
              </h2>
              {animeReviews.length > 0 || apiReviews.length > 0 ? (
                <div className="space-y-4">
                  {animeReviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                  {apiReviews.map((review) => (
                    <div key={review.id} className="glass rounded-xl p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <img src={review.avatar} alt={review.username} className="w-10 h-10 rounded-full object-cover border-2 border-primary/30" />
                        <div>
                          <div className="font-medium text-foreground">{review.username}</div>
                          <div className="text-xs text-muted-foreground">{review.date}</div>
                        </div>
                        <div className="ml-auto flex items-center gap-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="font-semibold">{review.rating}/10</span>
                        </div>
                      </div>
                      <p className="text-foreground/80 text-sm leading-relaxed">{review.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass rounded-xl p-8 text-center">
                  <div className="text-4xl mb-3">💬</div>
                  <p className="text-muted-foreground">
                    No reviews yet. Be the first to share your thoughts!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="glass rounded-xl p-6">
              <h3 className="font-display font-semibold text-foreground mb-4">
                Quick Info
              </h3>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Rating</dt>
                  <dd className="font-semibold text-foreground flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    {anime.imdbRating}/10
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="font-semibold text-foreground">{anime.status}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Episodes</dt>
                  <dd className="font-semibold text-foreground">{anime.episodes}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Year</dt>
                  <dd className="font-semibold text-foreground">{anime.year}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Studio</dt>
                  <dd className="font-semibold text-foreground">{anime.studio}</dd>
                </div>
                {seasons.length > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Seasons</dt>
                    <dd className="font-semibold text-foreground">{seasons.filter(s => s.relation === "Sequel" || s.relation === "Prequel").length + 1}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Watch Platforms */}
            <div className="glass rounded-xl p-6">
              <h3 className="font-display font-semibold text-foreground mb-4">
                Watch On
              </h3>
              <div className="space-y-2">
                {WATCH_PLATFORMS.map((platform) => (
                  <a
                    key={platform.name}
                    href={`${platform.url}${encodeURIComponent(anime.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="watch-btn w-full flex items-center justify-between"
                  >
                    <span>{platform.name}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Related Anime */}
            {relatedAnime.length > 0 && (
              <div>
                <h3 className="font-display font-semibold text-foreground mb-4">
                  You Might Also Like
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {relatedAnime.map((related) => (
                    <AnimeCard key={related.id} anime={related} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

// Episode item with expandable watch links
function EpisodeItem({ episode, animeTitle }: { episode: Episode; animeTitle: string }) {
  const [expanded, setExpanded] = useState(false);
  const searchQuery = `${animeTitle} Episode ${episode.mal_id}`;

  return (
    <div className="rounded-lg border border-border/50 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className={`w-full flex items-center gap-3 p-3 hover:bg-muted/50 transition-colors text-left ${episode.filler ? 'opacity-60' : ''}`}
      >
        <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm flex-shrink-0">
          {episode.mal_id}
        </span>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-foreground text-sm truncate">
            {episode.title || `Episode ${episode.mal_id}`}
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-2">
            {episode.aired && <span>{new Date(episode.aired).toLocaleDateString()}</span>}
            {episode.filler && <span className="text-yellow-500 font-medium">Filler</span>}
            {episode.recap && <span className="text-blue-500 font-medium">Recap</span>}
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>

      {expanded && (
        <div className="p-3 pt-0 border-t border-border/30">
          <p className="text-xs text-muted-foreground mb-2">Watch this episode on:</p>
          <div className="flex flex-wrap gap-2">
            {WATCH_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={`${platform.url}${encodeURIComponent(searchQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="watch-btn text-xs !px-3 !py-2"
              >
                {platform.name}
                <ExternalLink className="w-3 h-3 ml-1 inline" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AnimeDetailPage;
