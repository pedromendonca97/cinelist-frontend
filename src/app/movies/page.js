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

  // 🔐 Proteção
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  // 🎭 Carrega lista de gêneros (uma vez)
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

  // ✅ Se mudou busca ou gêneros, reseta lista/página
  const selectedGenresParam = useMemo(() => {
    return selectedGenres.length ? selectedGenres.join(",") : ""
  }, [selectedGenres])

  useEffect(() => {
    // reset quando mudar query ou gêneros
    setMovies([])
    setPage(1)
    setHasMore(true)
  }, [searchQuery, selectedGenresParam])

  // 🎬 Carrega filmes (popular | search | discover)
  useEffect(() => {
    if (!isAuthenticated) return
    if (!hasMore) return

    async function loadMovies() {
      setLoading(true)

      try {
        let data

        // Regra simples (por enquanto):
        // - se tem search -> usa /search
        // - senão se tem gêneros -> usa /discover
        // - senão -> populares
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

  // ♾️ Infinite scroll (último card)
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
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Filtrar por gênero</h2>

        <div className="flex flex-wrap gap-4">
          {genres.map(genre => (
            <label
              key={genre.id}
              className="flex items-center gap-2 text-sm cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedGenres.includes(genre.id)}
                onChange={() => {
                  setSelectedGenres(prev =>
                    prev.includes(genre.id)
                      ? prev.filter(g => g !== genre.id)
                      : [...prev, genre.id]
                  )
                }}
              />
              {genre.name}
            </label>
          ))}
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
