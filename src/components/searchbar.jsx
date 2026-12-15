import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { imgUrl, searchMulti } from '../lib/tmdb'
import { originState } from '../lib/navigation'

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const term = query.trim()
    if (!term) return

    const controller = new AbortController()
    const timeout = setTimeout(async () => {
      const found = await searchMulti(term, controller.signal)
      if (controller.signal.aborted) return
      setResults(found
        .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
        .slice(0, 8))
      setSearching(false)
    }, 350)

    return () => {
      controller.abort()
      clearTimeout(timeout)
    }
  }, [query])

  const handleSelect = (item) => {
    if (!item) return
    setSelected(item)
    navigate(
      item.media_type === 'movie' ? `/streamingmovie/${item.id}` : `/watchtv/${item.id}`,
      { state: originState(location.pathname) },
    )
  }

  const getLabel = (item) => item?.title ?? item?.name ?? ''

  return (
    <Combobox value={selected} onChange={handleSelect}>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <MagnifyingGlassIcon className="size-4 text-[var(--muted)]" />
        </div>
        <ComboboxInput
          aria-label="Search movies, series and anime"
          className={clsx(
            'w-full py-2 pr-10 pl-10 text-sm text-[var(--text)]',
            'focus:outline-none'
          )}
          displayValue={getLabel}
          onChange={(event) => {
            const value = event.target.value
            setQuery(value)
            setResults([])
            setSearching(value.trim() !== '')
          }}
          placeholder="Search"
        />
        <ComboboxButton aria-label="Open search suggestions" className="group absolute inset-y-0 right-0 px-3 max-[379px]:hidden">
          <ChevronDownIcon className="size-4 fill-current text-[var(--muted)] group-data-[hover]:text-[var(--text)]" />
        </ComboboxButton>
      </div>

      <ComboboxOptions
        anchor="bottom start"
        transition
        className={clsx(
          'catalog-search-listbox w-[var(--input-width)] p-1.5 [--anchor-gap:6px] empty:invisible origin-top',
          'transition duration-150 ease-out data-[closed]:scale-[.97] data-[closed]:-translate-y-1 data-[closed]:opacity-0 z-50'
        )}
      >
        {results.length === 0 && query.trim() !== '' && (
          <div className="px-3 py-2 text-sm catalog-muted" role="status">
            {searching ? 'Searching…' : `No results for “${query.trim()}”`}
          </div>
        )}
        {results.map((item) => (
          <ComboboxOption
            key={`${item.media_type}-${item.id}`}
            value={item}
            className="catalog-search-option group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 select-none"
          >
            <img
              src={imgUrl(item.poster_path, 'w92')}
              alt=""
              width="32"
              height="48"
              className="w-8 h-12 object-cover rounded-md"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm text-[var(--text)] truncate">{getLabel(item)}</div>
              <div className="text-xs catalog-muted">
                {item.media_type === 'movie' ? 'Movie' : 'Series'}
                {(item.release_date ?? item.first_air_date)?.slice(0, 4) ? ` · ${(item.release_date ?? item.first_air_date).slice(0, 4)}` : ''}
              </div>
            </div>
            <CheckIcon className="hidden size-4 fill-[var(--accent)] group-data-[selected]:block shrink-0" />
          </ComboboxOption>
        ))}
      </ComboboxOptions>
    </Combobox>
  )
}
