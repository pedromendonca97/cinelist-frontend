"use client"

import { getPopularMovies } from "@/services/movies"
import { useEffect, useState } from "react"

export default function MoviesPage() {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadMovies() {
      setLoading(true)

      const data = await getPopularMovies(page)
      setMovies(data.movies ?? [])

      setLoading(false)
    }

    loadMovies()
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Filmes populares</h1>

      {loading && <p>Carregando...</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map(movie => (
          <div
            key={movie.id}
            className="bg-zinc-900 rounded-lg overflow-hidden"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />

            <div className="p-2">
              <h2 className="text-sm font-semibold">{movie.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
