import { memo } from "react"
import { Link, useLocation } from "react-router-dom"
import { StarIcon } from "@heroicons/react/20/solid"
import { imgUrl } from "../lib/tmdb"
import { originState } from "../lib/navigation"

function TitleCard({ item, mediaType }) {
  const location = useLocation()
  const isMovie = mediaType === "movie"
  const title = isMovie ? item.title : item.name
  const date = isMovie ? item.release_date : item.first_air_date
  const to = `${isMovie ? "/streamingmovie" : "/watchtv"}/${item.id}`

  return (
    <Link to={to} state={originState(location.pathname)} className="catalog-card block text-[var(--text)]">
      <div className="catalog-card-inner">
        <div className="catalog-poster-frame">
          <img
            src={imgUrl(item.poster_path, "w342")}
            alt={title}
            width="342"
            height="513"
            loading="lazy"
            decoding="async"
            className="catalog-poster"
          />
        </div>
        <div className="catalog-card-meta pt-2.5">
          <h3 className="text-[13px] font-semibold truncate">{title}</h3>
          <p className="catalog-muted text-xs mt-1 tabular-nums">
            {date?.slice(0, 4)}{item.vote_average > 0 && <span> · <StarIcon className="catalog-star" aria-hidden="true" /> {item.vote_average.toFixed(1)}</span>}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default memo(TitleCard)
