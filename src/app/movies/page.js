"use client"

import { useEffect, useMemo, useRef, useState, useCallback } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import { useAuth } from "@/contexts/AuthContext"
import { useFavorites } from "@/contexts/FavoritesContext"

import { addFavorite, removeFavorites } from "@/services/favorites"
import {
  getPopularMovies,
  searchMovies,
  getGenres,
  discoverMovies
} from "@/services/movies"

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
      <div className="flex justify-center items-center h-screen">
        <span>Carregando...</span>
      </div>
    )
  }

  if (!isAuthenticated) return null

  return (
    <div className="p-6">
      {/* 🎯 Filtro por gênero */}
      <div className="mt-6 mb-5">
        <h2 className="text-sm font-semibold mb-3 text-zinc-300">
          Filtrar por gênero
        </h2>

        <div className="flex flex-wrap gap-3">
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
            px-3 py-1.5 rounded-full text-sm transition
            border
            ${selected
                    ? "bg-red-600 border-red-600 text-white"
                    : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                  }
          `}
              >
                {genre.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* 🎬 Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map((movie, index) => {
          const favorite = isMovieFavorite(movie.id)
          const isLast = index === movies.length - 1

          return (
            <div
              key={movie.id}
              ref={isLast ? lastMovieRef : null}
              className="relative bg-zinc-900 rounded-lg overflow-hidden"
            >
              <button
                onClick={e => toggleFavorite(movie, e)}
                className={`absolute top-2 right-2 z-10 p-1 rounded-full ${favorite ? "bg-red-600" : "bg-zinc-800"
                  }`}
                title={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
              >
                ❤️
              </button>

              <Link href={`/movies/${movie.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />

                <div className="p-2">
                  <h2 className="text-sm font-semibold">{movie.title}</h2>
                </div>
              </Link>
            </div>
          )
        })}
      </div>

      {/* estados */}
      {!loading && movies.length === 0 && (
        <p className="mt-8 text-zinc-400">Nenhum filme encontrado.</p>
      )}

      {loading && (
        <p className="mt-6 text-center text-zinc-400">Carregando...</p>
      )}
    </div>
  )
}
