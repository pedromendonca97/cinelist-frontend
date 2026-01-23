"use client"

import { getPopularMovies, searchMovies } from "@/services/movies"
import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter, useSearchParams } from "next/navigation"
import { useFavorites } from "@/contexts/FavoritesContext"
import { addFavorite, removeFavorites } from "@/services/favorites"
import Link from "next/link"

export default function MoviesPage() {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)

  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search")

  const { favorites, reloadFavorites } = useFavorites()
  const { isAuthenticated, loading: authLoading } = useAuth()
  const router = useRouter()

  // 🔁 Resetar página ao mudar busca
  useEffect(() => {
    setPage(1)
  }, [searchQuery])

  function isMovieFavorite(movieId) {
    return favorites.some(
      fav => Number(fav.movie_id) === Number(movieId)
    )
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

  // 🔐 Proteção de rota
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  // 🎬 Carregar filmes (popular ou busca)
  useEffect(() => {
    if (!isAuthenticated) return

    async function loadMovies() {
      setLoading(true)

      try {
        const data = searchQuery
          ? await searchMovies(searchQuery, page)
          : await getPopularMovies(page)

        setMovies(data.movies ?? [])
      } finally {
        setLoading(false)
      }
    }

    loadMovies()
  }, [isAuthenticated, page, searchQuery])

  if (authLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span>Carregando...</span>
      </div>
    )
  }

  if (!isAuthenticated) return null

  function highlight(text, term) {
    if (!term) return text

    const regex = new RegExp(`(${term})`, "gi")

    return text.split(regex).map((part, index) =>
      part.toLowerCase() === term.toLowerCase() ? (
        <span key={index} className="text-red-500">
          {part}
        </span>
      ) : (
        part
      )
    )
  }

  return (
    <div className="p-6 pt-20">

      {/* 🔍 Feedback da busca */}
      {searchQuery && (
        <p className="mb-4 text-sm text-zinc-400">
          Resultados para: <strong>{searchQuery}</strong>
        </p>
      )}

      {/* ⏳ Loading */}
      {loading && <p className="mb-4">Carregando...</p>}

      {/* ❌ Estado vazio */}
      {!loading && !movies.length && (
        <p className="text-zinc-400">
          Nenhum filme encontrado para essa busca.
        </p>
      )}

      {/* 🎬 Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map(movie => {
          const favorite = isMovieFavorite(movie.id)

          return (
            <div
              key={movie.id}
              className="relative bg-zinc-900 rounded-lg overflow-hidden"
            >
              <button
                onClick={e => toggleFavorite(movie, e)}
                className={`absolute top-2 right-2 z-10 p-1 rounded-full
                  ${favorite ? "bg-red-600" : "bg-zinc-800"}
                `}
              >
                ❤️
              </button>

              <Link href={`/movies/${movie.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />

                <div className="p-2">
                  <h2 className="text-sm font-semibold">
                    {highlight(movie.title, searchQuery)}
                  </h2>
                </div>
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
