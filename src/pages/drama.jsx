import CatalogPage from "../components/catalogue"
import { AiringTodayDramas, OnTheAirDramas, PopularDramas, TopRatedDramas } from "../axios/dramas"

const shelves = [
  { title: "Airing today", feed: AiringTodayDramas, mediaType: "tv" },
  { title: "On the air", feed: OnTheAirDramas, mediaType: "tv" },
  { title: "Popular drama", feed: PopularDramas, mediaType: "tv" },
  { title: "Top rated drama", feed: TopRatedDramas, mediaType: "tv" },
]

function Drama() {
  return (
    <CatalogPage
      title="Drama & film"
      description="Series on the air, popular stories, and highly rated drama."
      shelves={shelves}
    />
  )
}

export default Drama
