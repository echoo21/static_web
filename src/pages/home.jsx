import { Link } from "react-router-dom"
import { ArrowRightIcon } from "@heroicons/react/24/outline"
import { StarIcon } from "@heroicons/react/20/solid"
import { useFetchState } from "../hooks/useFetch"
import { PopularMovies, TopRatedMovies, UpcomingMovies } from "../axios/movies"
import { PopularDramas, TopRatedDramas } from "../axios/dramas"
import { PopularAnime, TopRatedAnime } from "../axios/animes"
import { Shelf } from "../components/catalogue"
import { imgUrl } from "../lib/tmdb"

function Home() {
  const popularMovies = useFetchState(PopularMovies)
  const topRatedMovies = useFetchState(TopRatedMovies)
  const upcomingMovies = useFetchState(UpcomingMovies)
  const popularDrama = useFetchState(PopularDramas)
  const topRatedDrama = useFetchState(TopRatedDramas)
  const popularAnime = useFetchState(PopularAnime)
  const topRatedAnime = useFetchState(TopRatedAnime)
  const featuredMovie = popularMovies.data[0]

  const sections = [
    { title: "Popular movies", feed: popularMovies, mediaType: "movie", skipId: featuredMovie?.id },
    { title: "Top rated", feed: topRatedMovies, mediaType: "movie" },
    { title: "Upcoming", feed: upcomingMovies, mediaType: "movie" },
    { title: "Popular drama", feed: popularDrama, mediaType: "tv" },
    { title: "Popular anime", feed: popularAnime, mediaType: "tv" },
    { title: "Top rated anime", feed: topRatedAnime, mediaType: "tv" },
    { title: "Top rated drama", feed: topRatedDrama, mediaType: "tv" },
  ]

  return (
    <main className="catalog-shell relative isolate min-h-screen">
      {featuredMovie ? (
        <section className="home-feature" aria-labelledby="featured-title">
          <div className="home-feature-art">
            <img
              src={imgUrl(featuredMovie.backdrop_path || featuredMovie.poster_path, "w1280")}
              alt={`${featuredMovie.title} artwork`}
              width="1280"
              height="720"
              fetchPriority="high"
              className={`${featuredMovie.backdrop_path ? "home-feature-backdrop" : "home-feature-poster"} hero-backdrop-settle`}
            />
          </div>
          <div className="home-feature-inner">
            <div className="home-feature-copy">
              <h1 id="featured-title" className="catalog-title motion-rise" style={{ "--i": 0 }}>{featuredMovie.title.replace(/ - /g, "\u00A0- ")}</h1>
              <p className="home-feature-meta motion-rise tabular-nums" style={{ "--i": 1 }}>
                <span>{featuredMovie.release_date?.slice(0, 4)}</span>
                {featuredMovie.vote_average > 0 && (
                  <span className="inline-flex items-center gap-1.5"><StarIcon className="catalog-star" aria-hidden="true" /> {featuredMovie.vote_average.toFixed(1)} / 10</span>
                )}
              </p>
              {featuredMovie.overview && <p className="home-feature-overview motion-rise" style={{ "--i": 2 }}>{featuredMovie.overview}</p>}
              <div className="home-feature-actions motion-rise" style={{ "--i": 3 }}>
                <Link to={`/streamingmovie/${featuredMovie.id}`} state={{ from: "/" }} className="catalog-button-primary motion-sheen">
                  View title <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : popularMovies.status !== "ready" ? (
        <section className="home-feature home-feature-loading" aria-busy={popularMovies.status === "loading"} role={popularMovies.status === "error" ? "status" : undefined}>
          <div className="home-feature-inner">
            <div className="home-feature-copy">
              <h1 className="sr-only">CineVault — discover movies, series and anime</h1>
              <div className="home-feature-skeleton mx-auto h-12 w-3/4 sm:h-16" />
              <div className="home-feature-skeleton mx-auto mt-5 h-4 w-36 rounded-full" />
              <div className="home-feature-skeleton mx-auto mt-6 h-3 w-full max-w-md" />
              <div className="home-feature-skeleton mx-auto mt-2 h-3 w-5/6 max-w-md" />
              {popularMovies.status === "error" && (
                <p className="mt-6 text-sm text-white/70">Featured movie couldn&apos;t load. Refresh the page to try again.</p>
              )}
            </div>
          </div>
        </section>
      ) : (
        <div className="page-shell page-gutter pt-10">
          <h1 className="catalog-title text-3xl sm:text-4xl">Browse CineVault.</h1>
        </div>
      )}

      <div className="page-shell page-gutter pt-9 pb-16">
        {sections.map((section) => (
          <Shelf
            key={section.title}
            title={section.title}
            data={section.feed.data}
            mediaType={section.mediaType}
            loading={section.feed.status === "loading"}
            error={section.feed.status === "error"}
            skipId={section.skipId}
          />
        ))}
      </div>
    </main>
  )
}

export default Home
