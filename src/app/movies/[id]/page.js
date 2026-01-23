"use client"

import { useAuth } from "@/contexts/AuthContext"
import { useFavorites } from "@/contexts/FavoritesContext"
import { addFavorite, getFavorites, removeFavorites } from "@/services/favorites"
import { getMovieById } from "@/services/movies"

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

  const trailer = movie?.videos?.results?.find(
    video => video.site === "YouTube" && video.type === "Trailer"
  )

  // 🔐 Proteção de rota
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  // 🎬 Carregar filme + favoritos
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
      alert(err?.response?.data?.message || "Erro ao atualizar favorito")
    }
  }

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
          className="w-75 rounded-lg"
          alt={movie.title}
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>

          <div className="flex gap-2 flex-wrap mt-2">
            {movie.genres.map(genre => (
              <span
                key={genre.id}
                className="text-xs bg-zinc-800 px-2 py-1 rounded"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <div className="flex gap-4 text-sm text-zinc-400 mt-4">
            <span>⏱ {movie.runtime} min</span>
            <span>📅 {movie.release_date}</span>
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
          </div>

          <p className="text-zinc-300 mt-4 mb-6">{movie.overview}</p>

          <button
            onClick={handleFavorite}
            className={`px-4 py-2 rounded flex items-center gap-2 transition
              ${isFavorite
                ? "bg-red-600 hover:bg-red-700"
                : "bg-zinc-700 hover:bg-zinc-600"}
            `}
          >
            ❤️ {isFavorite
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"}
          </button>

          {/* 🎭 Elenco (logo abaixo do botão) */}
          {movie.credits?.cast?.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-3 text-sm font-semibold text-zinc-300">
                Elenco principal
              </h2>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {movie.credits.cast.slice(0, 6).map(actor => (
                  <div
                    key={actor.id}
                    className="min-w-[90px] text-center"
                  >
                    {actor.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                        alt={actor.name}
                        className="w-[90px] h-[120px] object-cover rounded-md mb-1"
                      />
                    ) : (
                      <div className="w-[90px] h-[120px] bg-zinc-800 rounded-md mb-1" />
                    )}

                    <p className="text-xs font-medium leading-tight">
                      {actor.name}
                    </p>

                    <p className="text-[11px] text-zinc-400 leading-tight">
                      {actor.character}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 🎞 Trailer */}
      {trailer && (
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Trailer</h2>

          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="Trailer"
              className="absolute top-0 left-0 w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  )
}
