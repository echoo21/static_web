import { lazy, Suspense } from "react"
import { HashRouter, Routes, Route, useLocation } from "react-router-dom"
import Navbar from "./components/navbar"

// Lazy-load every page — they become separate chunks loaded on demand
const Home = lazy(() => import("./pages/home"))
const Movie = lazy(() => import("./pages/movie"))
const Drama = lazy(() => import("./pages/drama"))
const Anime = lazy(() => import("./pages/anime"))
const StreamingPage = lazy(() => import("./pages/streaming"))

// Shared fallback for all lazy routes
function PageFallback() {
  return (
    <main className="catalog-shell min-h-screen flex items-center justify-center">
      <p className="catalog-muted text-sm" role="status">Loading page…</p>
    </main>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <div key={location.pathname} className="motion-page">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/movie" element={<Movie />} />
        <Route path="/drama" element={<Drama />} />
        <Route path="/anime" element={<Anime />} />
        <Route path="/streamingmovie/:id" element={<StreamingPage />} />
        <Route path="/watchtv/:id" element={<StreamingPage />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <Navbar />
      <Suspense fallback={<PageFallback />}>
        <AnimatedRoutes />
      </Suspense>
    </HashRouter>
  )
}

export default App
