import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import { fetchDramaDetail, fetchMovieDetail, imgUrl } from "../lib/tmdb"
import { resolveBackPath } from "../lib/navigation"

const SOURCES = [
  {
    label: "Server 1",
    movie: (id) => `https://1embed.cc/embed/movie/${id}`,
    tv: (id, season, episode) => `https://1embed.cc/embed/tv/${id}/${season}/${episode}`,
  },
  {
    label: "Server 2",
    movie: (id) => `https://vidsrc.to/embed/movie/${id}`,
    tv: (id, season, episode) => `https://vidsrc.to/embed/tv/${id}/${season}/${episode}`,
  },
  {
    label: "Server 3",
    movie: (id) => `https://www.vidking.net/embed/movie/${id}`,
    tv: (id, season, episode) => `https://www.vidking.net/embed/tv/${id}/${season}/${episode}`,
  },
]

const choiceClass = (active) => `choice-pop choice-focus min-w-11 px-4 py-2 text-sm rounded-full border transition-[background-color,border-color,color,transform] duration-200 ease-out ${active
  ? "bg-white/20 border-white/35 text-white font-semibold"
  : "bg-white/6 border-white/12 text-[var(--muted)] hover:text-[var(--text)] hover:border-white/25"
}`

function StreamingPage() {
  const { id } = useParams()
  const location = useLocation()
  const isMovie = location.pathname.includes("streamingmovie")
  const [loaded, setLoaded] = useState({ id: null, isMovie: null, data: null, error: false })
  const { data, error: detailError } = loaded
  const currentLoaded = loaded.id === id && loaded.isMovie === isMovie
  const [activeSource, setActiveSource] = useState(0)
  const [season, setSeason] = useState(1)
  const [episode, setEpisode] = useState(1)

  useEffect(() => {
    let cancelled = false
    const fetchDetail = isMovie ? fetchMovieDetail : fetchDramaDetail
    fetchDetail(id).then((result) => {
      if (cancelled) return
      setLoaded({ id, isMovie, data: result ?? null, error: !result })
    }).catch(() => {
      if (!cancelled) setLoaded({ id, isMovie, data: null, error: true })
    })

    return () => { cancelled = true }
  }, [id, isMovie])

  const seasons = isMovie ? [] : (data?.seasons?.filter((item) => item.season_number > 0) ?? [])
  const activeSeason = seasons.find((item) => item.season_number === season)
  const episodeCount = activeSeason?.episode_count ?? 1
  const title = isMovie ? data?.title : data?.name
  const year = (isMovie ? data?.release_date : data?.first_air_date)?.slice(0, 4)

  if (!currentLoaded || !data) {
    return (
      <main className="catalog-shell min-h-[70vh] flex items-center justify-center px-6">
        {currentLoaded && detailError ? (
          <div className="text-center">
            <h1 className="text-xl font-semibold">This title couldn't be loaded.</h1>
            <p className="catalog-muted mt-2">Return to the catalogue and try another title.</p>
            <Link to="/" className="catalog-button-primary mt-5 text-sm">Back to discover</Link>
          </div>
        ) : <p className="catalog-muted text-sm" role="status">Loading title details…</p>}
      </main>
    )
  }

  const runtime = data.runtime > 0 ? `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m` : null
  const facts = [
    { label: "Year", value: year },
    { label: "Rating", value: data.vote_average > 0 ? `${data.vote_average.toFixed(1)} / 10` : null },
    isMovie
      ? { label: "Runtime", value: runtime }
      : { label: "Seasons", value: data.number_of_seasons },
    isMovie
      ? { label: "Status", value: data.status }
      : { label: "Episodes", value: data.number_of_episodes },
  ]
  const backPath = resolveBackPath(location.state?.from, isMovie, data.genres)
  const activeSourceItem = SOURCES[activeSource]
  const playerSrc = isMovie ? activeSourceItem.movie(id) : activeSourceItem.tv(id, season, episode)

  return (
    <main className="catalog-shell relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[560px]">
        <img src={imgUrl(data.backdrop_path || data.poster_path, "w1280")} alt="" width="1280" height="720" className="detail-backdrop h-full w-full object-cover object-top opacity-45" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,11,.55)_0%,rgba(7,8,11,.35)_45%,var(--bg)_100%)]" />
      </div>
      <div className="page-gutter relative mx-auto max-w-[1280px] py-8 sm:py-10">
        <Link to={backPath} className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-white/15 px-4 py-2 text-sm text-[var(--text)] backdrop-blur-md hover:bg-white/14 transition-colors"><ArrowLeftIcon className="w-4 h-4" aria-hidden="true" /> Back to catalogue</Link>
        <div className="grid lg:grid-cols-[230px_minmax(0,1fr)] gap-7 lg:gap-9 mt-6">
          <aside className="hidden lg:block">
            <img src={imgUrl(data.poster_path, "w342")} alt={title} width="342" height="513" className="w-full max-w-[220px] object-cover rounded-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,.55)]" />
          </aside>
          <div className="min-w-0">
            <header className="detail-panel glass-panel grid sm:grid-cols-[112px_minmax(0,1fr)] lg:grid-cols-1 gap-5 rounded-3xl p-5 sm:p-7">
              <img src={imgUrl(data.poster_path, "w342")} alt={title} width="342" height="513" className="w-28 rounded-xl border border-white/15 lg:hidden object-cover" />
              <div>
                <h1 className="catalog-title text-3xl sm:text-5xl">{title}</h1>
                {data.tagline && <p className="catalog-muted italic mt-2">{data.tagline}</p>}
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-sm">
                  {data.genres?.map((genre) => <span key={genre.id} className="catalog-muted">{genre.name}</span>)}
                </div>
                <div className="flex flex-wrap gap-6 mt-5">
                  {facts.filter((fact) => fact.value).map((fact) => (
                    <div key={fact.label}>
                      <div className="font-semibold tabular-nums text-[var(--text)]">{fact.value}</div>
                      <div className="catalog-muted text-[11px] uppercase tracking-[.1em]">{fact.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </header>

            {data.overview && (
              <section className="py-6 border-b border-[var(--line)]">
                <p className="max-w-[68ch] leading-7">{data.overview}</p>
              </section>
            )}

            {!isMovie && seasons.length > 0 && (
              <section className="py-5 border-b border-[var(--line)]">
                <h2 className="text-sm font-semibold mb-3">Season</h2>
                <div className="flex flex-wrap gap-2">
                  {seasons.map((item) => (
                    <button key={item.season_number} type="button" aria-pressed={season === item.season_number} onClick={() => { setSeason(item.season_number); setEpisode(1) }} className={choiceClass(season === item.season_number)}>
                      {item.season_number}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {!isMovie && (
              <section className="py-5 border-b border-[var(--line)]">
                <h2 className="text-sm font-semibold mb-3">Episode</h2>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: episodeCount }, (_, index) => index + 1).map((item) => (
                    <button key={item} type="button" aria-pressed={episode === item} onClick={() => setEpisode(item)} className={choiceClass(episode === item)}>
                      {item}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section className="py-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                <h2 className="text-lg font-semibold">Watch</h2>
                <div className="flex items-center gap-2" aria-label="Playback source">
                  {SOURCES.map((source, index) => (
                    <button key={source.label} type="button" aria-pressed={activeSource === index} onClick={() => setActiveSource(index)} className={choiceClass(activeSource === index)}>
                      {source.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="catalog-muted text-sm mb-3">If a source doesn't load, choose another.</p>
              <div className="player-ring glass-panel rounded-3xl p-2">
                <iframe
                  key={`${activeSource}-${season}-${episode}`}
                  src={playerSrc}
                  title={`${title}${isMovie ? "" : ` · Season ${season}, episode ${episode}`}`}
                  className="w-full aspect-video rounded-2xl border border-white/10 bg-black"
                  allowFullScreen
                  allow="autoplay; encrypted-media"
                  loading="lazy"
                />
              </div>
            </section>

            {data.production_companies?.length > 0 && (
              <section className="pt-5 border-t border-[var(--line)]">
                <h2 className="text-xs uppercase tracking-[.14em] catalog-muted mb-3">Production</h2>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {data.production_companies.map((company) => <span key={company.id}>{company.name}</span>)}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default StreamingPage
