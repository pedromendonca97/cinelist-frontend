"use client"

import MovieCard from "@/components/MovieCard"

export default function FavoritesView() {
  // fake data por enquanto (depois vem do backend)
  const favoriteMovies = [
    { id: 1, title: "Interestelar" },
    { id: 2, title: "O Senhor dos Anéis" },
    { id: 3, title: "Clube da Luta" },
  ]

  const hasFavorites = favoriteMovies.length > 0

  return (
    <div className="max-w-7xl mx-auto px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Meus favoritos</h1>
        <p className="text-zinc-400 text-sm mt-1">
          Filmes que você marcou como favoritos.
        </p>
      </header>

      {hasFavorites ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {favoriteMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movieId={movie.id}
              title={movie.title}
              defaultFavorite={true}
            />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center mt-24 text-center">
      <div className="h-40 w-28 bg-zinc-800 rounded mb-6" />
      <h2 className="text-lg font-medium mb-2">
        Nenhum favorito ainda
      </h2>
      <p className="text-zinc-400 text-sm max-w-sm">
        Explore o catálogo e marque filmes como favoritos para vê-los aqui.
      </p>
    </div>
  )
}
