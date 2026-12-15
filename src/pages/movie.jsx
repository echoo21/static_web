import CatalogPage from "../components/catalogue"
import { PopularMovies, TopRatedMovies, UpcomingMovies } from "../axios/movies"

const shelves = [
  { title: "Popular movies", feed: PopularMovies, mediaType: "movie" },
  { title: "Top rated", feed: TopRatedMovies, mediaType: "movie" },
  { title: "Upcoming", feed: UpcomingMovies, mediaType: "movie" },
]

function Movie() {
  return (
    <CatalogPage
      title="Movies"
      description="Popular releases, highest rated, and what's coming next."
      shelves={shelves}
    />
  )
}

export default Movie
