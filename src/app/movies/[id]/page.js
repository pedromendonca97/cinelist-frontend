"use client"

import { useAuth } from "@/contexts/AuthContext"
import { useFavorites } from "@/contexts/FavoritesContext"
import { addFavorite, getFavorites, removeFavorites } from "@/services/favorites"
import { getMovieById } from "@/services/movies"

import {
  ArrowLeft,
  Calendar,
  Clock,
  Film,
  Heart,
  Loader2,
  Play,
  Star,
  User
} from "lucide-react"
import Link from "next/link"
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
  const [showTrailer, setShowTrailer] = useState(false)

  const trailer = movie?.videos?.results?.find(
    video => video.site === "YouTube" && video.type === "Trailer"
  )

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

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
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <span className="text-muted-foreground">Carregando...</span>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <Film className="w-16 h-16 text-muted-foreground" />
        <p className="text-xl text-foreground">Filme não encontrado</p>
        <Link
          href="/movies"
          className="text-primary hover:text-primary/80 transition-colors"
        >
          Voltar para o catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Background */}
      {movie.backdrop_path && (
        <div className="absolute top-0 left-0 right-0 h-[500px] overflow-hidden -z-10">
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12">
        {/* Back Button */}
        <button
          onClick={() => router.push("/movies")}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-xl
            text-muted-foreground hover:text-foreground hover:bg-muted/50 
            transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para o catálogo</span>
        </button>

        {/* Movie Content */}
        <div className="flex flex-col lg:flex-row gap-8 animate-fade-in">
          {/* Poster */}
          <div className="flex-shrink-0 mx-auto lg:mx-0">
            <div className="relative w-[280px] sm:w-[300px] aspect-[2/3] rounded-2xl overflow-hidden 
              shadow-2xl shadow-black/40 border border-border">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  className="w-full h-full object-cover"
                  alt={movie.title}
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <Film className="w-16 h-16 text-muted-foreground" />
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              {movie.title}
            </h1>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres?.map(genre => (
                <span
                  key={genre.id}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium
                    bg-primary/10 text-primary border border-primary/20"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6 text-sm">
              <div className="flex items-center gap-2 text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-semibold text-foreground">
                  {movie.vote_average?.toFixed(1)}
                </span>
              </div>

              {movie.runtime && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{movie.runtime} min</span>
                </div>
              )}

              {movie.release_date && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
              )}
            </div>

            {/* Overview */}
            <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
              {movie.overview}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleFavorite}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                  transition-all duration-200 active:scale-[0.98] cursor-pointer
                  ${isFavorite
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-card border border-border text-foreground hover:border-primary/50"
                  }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
              </button>

              {trailer && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                    bg-card border border-border text-foreground hover:border-primary/50
                    transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <Play className="w-5 h-5" />
                  Ver Trailer
                </button>
              )}
            </div>

            {/* Cast */}
            {movie.credits?.cast?.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-semibold text-foreground mb-3">
                  Elenco principal
                </h2>

                <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
                  {movie.credits.cast.slice(0, 6).map(actor => (
                    <div
                      key={actor.id}
                      className="flex-shrink-0 w-[70px] text-center group"
                    >
                      <div className="relative w-[56px] h-[56px] mx-auto rounded-full overflow-hidden 
                        mb-1.5 border-2 border-border group-hover:border-primary/50 transition-colors">
                        {actor.profile_path ? (
                          <img
                            src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                            alt={actor.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-muted flex items-center justify-center">
                            <User className="w-5 h-5 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs font-medium text-foreground line-clamp-1">
                        {actor.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground line-clamp-1">
                        {actor.character}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Trailer Section */}
        {trailer && showTrailer && (
          <div className="mt-12 animate-fade-in">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Play className="w-5 h-5 text-primary" />
              Trailer
            </h2>

            <div className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-2xl">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title="Trailer"
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Inline Trailer (always visible alternative) */}
        {trailer && !showTrailer && (
          <div className="mt-12">
            <button
              onClick={() => setShowTrailer(true)}
              className="w-full max-w-2xl mx-auto block relative aspect-video rounded-2xl overflow-hidden 
                border border-border bg-card group cursor-pointer"
            >
              <img
                src={`https://img.youtube.com/vi/${trailer.key}/maxresdefault.jpg`}
                alt="Trailer thumbnail"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center
                  shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-primary-foreground fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-white font-semibold">
                Assistir Trailer
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
