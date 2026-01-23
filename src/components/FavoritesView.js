"use client"

import Link from "next/link"
import { useFavorites } from "@/contexts/FavoritesContext"
import { removeFavorites } from "@/services/favorites"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function FavoritesPage() {
  const { favorites, loading, reloadFavorites } = useFavorites()
  const { isAuthenticated, loading: authLoading } = useAuth()
  const router = useRouter()

  // 🔐 Proteção de rota
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  if (authLoading || loading) {
    return <p className="p-6">Carregando...</p>
  }

  async function handleRemove(movieId) {
    await removeFavorites(movieId)
    reloadFavorites()
  }

  return (
    <div className="p-6 pt-20">
      {/* 🔙 BOTÃO SEMPRE VISÍVEL */}
      <button
        onClick={() => router.push("/movies")}
        className="mb-4 flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition"
      >
        ← Voltar para o catálogo
      </button>

      <h1 className="text-2xl font-bold mb-6">Meus favoritos</h1>

      {/* 🟡 ESTADO VAZIO */}
      {!favorites.length ? (
        <p className="text-zinc-400">
          Você ainda não favoritou nenhum filme.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favorites.map(movie => (
            <div
              key={movie.movie_id}
              className="relative bg-zinc-900 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => handleRemove(movie.movie_id)}
                className="absolute top-2 right-2 z-10 p-1 rounded-full bg-red-600"
              >
                ❤️
              </button>

              <Link href={`/movies/${movie.movie_id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.movie_title}
                />

                <div className="p-2">
                  <h2 className="text-sm font-semibold">
                    {movie.movie_title}
                  </h2>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
