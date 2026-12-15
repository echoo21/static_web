const CATALOGUE_PATHS = new Set(["/", "/movie", "/drama", "/anime"])

/** React Router state that lets a detail page return to the page it was opened from. */
export function originState(pathname) {
  return CATALOGUE_PATHS.has(pathname) ? { from: pathname } : undefined
}

/** Where the detail page's “Back to catalogue” link should go. */
export function resolveBackPath(from, isMovie, genres) {
  if (CATALOGUE_PATHS.has(from)) return from
  if (isMovie) return "/movie"
  return genres?.some((genre) => genre.id === 16) ? "/anime" : "/drama"
}
