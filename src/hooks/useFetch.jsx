import { useEffect, useState } from "react"

// Same data contract as before, plus an explicit loading/ready/error status so
// screens can hold a stable, honest layout while TMDB responds.
export function useFetchState(fetchFn) {
  const [state, setState] = useState({ data: [], status: "loading" })

  useEffect(() => {
    let cancelled = false
    fetchFn()
      .then((result) => {
        if (cancelled) return
        setState(result
          ? { data: result.results ?? result, status: "ready" }
          : { data: [], status: "error" })
      })
      .catch(() => {
        if (!cancelled) setState({ data: [], status: "error" })
      })
    return () => { cancelled = true }
  }, [fetchFn])

  return state
}

function useFetch(fetchFn) {
  const { data } = useFetchState(fetchFn)
  return data
}

export default useFetch
