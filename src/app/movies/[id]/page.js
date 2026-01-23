"use client"

import { useFavorites } from "@/contexts/FavoritesContext"
import { addFavorite, getFavorites, removeFavorites } from "@/services/favorites"
import { getMovieById } from "@/services/movies"
import { useAuth } from "@/contexts/AuthContext"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function MovieDetailsPage() {
  const { id } = useParams()
  const router = useRouter()

  const { isAuthenticated, loading: authLoading } = useAuth()
  const { reloadFavorites } = useFavorites()

  const [movie, setMovie] = useState(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [loading, setLoading] = useState(true)

  // 🔐 Proteção de rota
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  // 🎬 Carregar filme + favoritos (somente se logado)
  useEffect(() => {
    if (!isAuthenticated) return

    async function loadData() {
      try {
        setLoading(true)

        const movieData = await getMovieById(id)
        setMovie(movieData)

        const favorites = await getFavorites()
        const exists = favorites.some(
          fav => Number(fav.movie_id) === Number(movieData.id)
        )

        setIsFavorite(exists)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id, isAuthenticated])

  async function handleFavorite() {
    try {
      if (isFavorite) {
        await removeFavorites(Number(movie.id))
        setIsFavorite(false)
      } else {
        await addFavorite(movie)
        setIsFavorite(true)
      }

      reloadFavorites()
    } catch (err) {
      console.log(err?.response?.data)
      alert(err?.response?.data?.message || "Erro ao atualizar favorito")
    }
  }

  // ⏳ Enquanto valida auth ou carrega dados
  if (authLoading || loading) {
    return <p className="p-6">Carregando...</p>
  }

  if (!movie) {
    return <p className="p-6">Filme não encontrado</p>
  }

  return (
    <div className="p-6 pt-20 max-w-5xl mx-auto">
      <div className="flex gap-6">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          className="w-64 rounded-lg"
          alt={movie.title}
        />

        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>

          <p className="text-zinc-400 mb-4">
            ⭐ {movie.vote_average} • {movie.release_date}
          </p>

          <p className="text-zinc-300 mb-6">{movie.overview}</p>

          <button
            onClick={handleFavorite}
            className={`px-4 py-2 rounded flex items-center gap-2 transition
              ${isFavorite ? "bg-red-600 hover:bg-red-700" : "bg-zinc-700 hover:bg-zinc-600"}
            `}
          >
            ❤️ {isFavorite
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"}
          </button>
        </div>
      </div>
    </div>
  )
}
