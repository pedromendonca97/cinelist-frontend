"use client"

import Link from "next/link"
import { useFavorites } from "@/contexts/FavoritesContext"
import { removeFavorites } from "@/services/favorites"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Heart, ArrowLeft, Film, Star, Loader2, Trash2 } from "lucide-react"

export default function FavoritesView() {
  const { favorites, loading, reloadFavorites } = useFavorites()
  const { isAuthenticated, loading: authLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [authLoading, isAuthenticated, router])

  if (authLoading || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <span className="text-muted-foreground">Carregando...</span>
      </div>
    )
  }

  async function handleRemove(movieId) {
    await removeFavorites(movieId)
    reloadFavorites()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="relative bg-gradient-to-b from-primary/10 via-background to-background pt-8 pb-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => router.push("/movies")}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-xl
              text-muted-foreground hover:text-foreground hover:bg-muted/50 
              transition-all duration-200 -ml-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o catálogo</span>
          </button>

          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-6 h-6 text-primary fill-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Meus Favoritos
            </h1>
          </div>
          <p className="text-muted-foreground">
            {favorites.length > 0
              ? `Você tem ${favorites.length} filme${favorites.length > 1 ? 's' : ''} salvo${favorites.length > 1 ? 's' : ''}`
              : "Seus filmes favoritos aparecerão aqui"}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        {/* Empty State */}
        {!favorites.length ? (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Nenhum filme favorito ainda
            </h3>
            <p className="text-muted-foreground max-w-md mb-6">
              Explore nosso catálogo e adicione filmes aos seus favoritos clicando no coração
            </p>
            <Link
              href="/movies"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                bg-primary text-primary-foreground hover:bg-primary/90 
                transition-all duration-200 shadow-lg shadow-primary/25"
            >
              <Film className="w-5 h-5" />
              Explorar filmes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {favorites.map((movie, index) => (
              <div
                key={movie.movie_id}
                className="group relative animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Link href={`/movies/${movie.movie_id}`} className="block">
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-card border border-border
                    card-hover group-hover:border-primary/30">
                    {/* Movie Poster */}
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.movie_title}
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

                    {/* Remove Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handleRemove(movie.movie_id)
                      }}
                      className="absolute top-2 right-2 p-2 rounded-full 
                        bg-primary text-primary-foreground animate-pulse-glow
                        hover:bg-destructive transition-colors duration-200"
                      title="Remover dos favoritos"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>

                    {/* Title Overlay (visible on hover) */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full 
                      group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-sm font-semibold text-white line-clamp-2">
                        {movie.movie_title}
                      </h3>
                    </div>
                  </div>
                </Link>

                {/* Title (visible on mobile) */}
                <div className="mt-2 px-1 sm:hidden">
                  <h3 className="text-sm font-medium text-foreground line-clamp-1">
                    {movie.movie_title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
