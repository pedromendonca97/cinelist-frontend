"use client"

import { useEffect, useMemo, useRef, useState, useCallback } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense } from "react"

import { useAuth } from "@/contexts/AuthContext"
import { useFavorites } from "@/contexts/FavoritesContext"

import { addFavorite, removeFavorites } from "@/services/favorites"
import {
  getPopularMovies,
  searchMovies,
  getGenres,
  discoverMovies
} from "@/services/movies"

import { Heart, Star, Loader2, Film, Sparkles } from "lucide-react"
import Loading from "./loading"

export default function MoviesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const searchQuery = (searchParams.get("search") || "").trim()

  const { isAuthenticated, loading: authLoading } = useAuth()
  const { favorites, reloadFavorites } = useFavorites()

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)

  const [genres, setGenres] = useState([])
  const [selectedGenres, setSelectedGenres] = useState([])

  const observer = useRef(null)

  function isMovieFavorite(movieId) {
    return favorites.some(fav => Number(fav.movie_id) === Number(movieId))
  }

  async function toggleFavorite(movie, event) {
    event.stopPropagation()
    event.preventDefault()

    const favorite = isMovieFavorite(movie.id)

    if (favorite) {
      await removeFavorites(movie.id)
    } else {
      await addFavorite(movie)
    }

    reloadFavorites()
  }

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  useEffect(() => {
    if (!isAuthenticated) return

    async function loadGenres() {
      try {
        const data = await getGenres()
        setGenres(Array.isArray(data) ? data : [])
      } catch {
        setGenres([])
      }
    }

    loadGenres()
  }, [isAuthenticated])

  const selectedGenresParam = useMemo(() => {
    return selectedGenres.length ? selectedGenres.join(",") : ""
  }, [selectedGenres])

  useEffect(() => {
    setMovies([])
    setPage(1)
    setHasMore(true)
  }, [searchQuery, selectedGenresParam])

  useEffect(() => {
    if (!isAuthenticated) return
    if (!hasMore) return

    async function loadMovies() {
      setLoading(true)

      try {
        let data

        if (searchQuery) {
          data = await searchMovies(searchQuery, page)
        } else if (selectedGenresParam) {
          data = await discoverMovies(selectedGenresParam, page)
        } else {
          data = await getPopularMovies(page)
        }

        const newMovies = data?.movies ?? []
        const totalPages = data?.totalPages ?? 1

        setMovies(prev => (page === 1 ? newMovies : [...prev, ...newMovies]))
        setHasMore(page < totalPages)
      } finally {
        setLoading(false)
      }
    }

    loadMovies()
  }, [isAuthenticated, page, searchQuery, selectedGenresParam, hasMore])

  const lastMovieRef = useCallback(
    node => {
      if (loading) return
      if (observer.current) observer.current.disconnect()

      observer.current = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && hasMore) {
          setPage(prev => prev + 1)
        }
      })

      if (node) observer.current.observe(node)
    },
    [loading, hasMore]
  )

  if (authLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <span className="text-muted-foreground">Carregando...</span>
      </div>
    )
  }

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-primary/10 via-background to-background pt-8 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              {searchQuery ? `Resultados para "${searchQuery}"` : "Filmes Populares"}
            </h1>
          </div>
          <p className="text-muted-foreground">
            {searchQuery
              ? "Encontre o filme perfeito para você"
              : "Descubra os filmes mais populares do momento"}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        {/* Genre Filter */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Filtrar por genero
            </h2>
            {selectedGenres.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedGenres([])}
                className="text-xs text-primary hover:text-primary/80 transition-colors cursor-pointer"
              >
                Limpar filtros ({selectedGenres.length})
              </button>
            )}
          </div>

          <div className="relative">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:justify-center">
              {genres.map(genre => {
                const selected = selectedGenres.includes(genre.id)

                return (
                  <button
                    key={genre.id}
                    type="button"
                    onClick={() =>
                      setSelectedGenres(prev =>
                        prev.includes(genre.id)
                          ? prev.filter(g => g !== genre.id)
                          : [...prev, genre.id]
                      )
                    }
                    className={`
                      flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer
                      ${selected
                        ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30 scale-105"
                        : "bg-card/50 border border-border text-muted-foreground hover:text-foreground hover:bg-card hover:border-primary/40 hover:scale-105"
                      }
                    `}
                  >
                    {genre.name}
                  </button>
                )
              })}
            </div>

            {/* Fade edges on mobile */}
            <div className="absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none sm:hidden" />
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {movies.map((movie, index) => {
            const favorite = isMovieFavorite(movie.id)
            const isLast = index === movies.length - 1

            return (
              <div
                key={`${movie.id}-${index}`}
                ref={isLast ? lastMovieRef : null}
                className="group relative animate-fade-in"
                style={{ animationDelay: `${(index % 10) * 50}ms` }}
              >
                <Link href={`/movies/${movie.id}`} className="block">
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-card border border-border
                    card-hover group-hover:border-primary/30">
                    {/* Movie Poster */}
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                        <Film className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Rating Badge */}
                    {movie.vote_average > 0 && (
                      <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-lg
                        bg-black/60 backdrop-blur-sm text-xs font-semibold text-white">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        {movie.vote_average.toFixed(1)}
                      </div>
                    )}

                    {/* Favorite Button */}
                    <button
                      onClick={e => toggleFavorite(movie, e)}
                      className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200
                        ${favorite
                          ? "bg-primary text-primary-foreground animate-pulse-glow"
                          : "bg-black/60 backdrop-blur-sm text-white hover:bg-primary hover:text-primary-foreground"
                        }`}
                      title={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                    >
                      <Heart className={`w-4 h-4 ${favorite ? "fill-current" : ""}`} />
                    </button>

                    {/* Title Overlay (visible on hover) */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full 
                      group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-sm font-semibold text-white line-clamp-2">
                        {movie.title}
                      </h3>
                    </div>
                  </div>
                </Link>

                {/* Title (visible on mobile) */}
                <div className="mt-2 px-1 sm:hidden">
                  <h3 className="text-sm font-medium text-foreground line-clamp-1">
                    {movie.title}
                  </h3>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {!loading && movies.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <Film className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Nenhum filme encontrado
            </h3>
            <p className="text-muted-foreground max-w-md">
              Tente buscar por outro termo ou remover os filtros aplicados
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12 gap-3">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
            <span className="text-muted-foreground">Carregando mais filmes...</span>
          </div>
        )}
      </div>
    </div>
  )
}
