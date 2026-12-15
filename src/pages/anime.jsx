import CatalogPage from "../components/catalogue"
import { PopularAnime, TopRatedAnime, NewAnime } from "../axios/animes"

const shelves = [
  { title: "Popular anime", feed: PopularAnime, mediaType: "tv" },
  { title: "Top rated anime", feed: TopRatedAnime, mediaType: "tv" },
  { title: "New & recent", feed: NewAnime, mediaType: "tv" },
]

function Anime() {
  return (
    <CatalogPage
      title="Anime"
      description="Popular series, new arrivals, and highly rated animation."
      shelves={shelves}
    />
  )
}

export default Anime
