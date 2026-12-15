import { useFetchState } from "../hooks/useFetch"
import ScrollSection from "./ScrollSection"
import TitleCard from "./titlecard"

export function Shelf({ title, data, mediaType, loading = false, error = false, skipId, limit = 20 }) {
  const items = data.filter((item) => item.id !== skipId).slice(0, limit)

  return (
    <ScrollSection title={title} loading={loading} error={error}>
      {items.map((item) => (
        <div key={item.id} className="shelf-slot">
          <TitleCard item={item} mediaType={mediaType} />
        </div>
      ))}
    </ScrollSection>
  )
}

function FeedShelf({ feed, ...props }) {
  const { data, status } = useFetchState(feed)
  return <Shelf {...props} data={data} loading={status === "loading"} error={status === "error"} />
}

export default function CatalogPage({ title, description, shelves }) {
  return (
    <main className="catalog-shell min-h-screen">
      <div className="page-shell page-gutter pt-8 pb-16">
        <header className="page-header">
          <h1 className="catalog-title">{title}</h1>
          <p className="catalog-muted mt-3">{description}</p>
        </header>
        {shelves.map((shelf) => (
          <FeedShelf key={shelf.title} {...shelf} />
        ))}
      </div>
    </main>
  )
}
