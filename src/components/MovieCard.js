"use client"

import { useState } from "react"
import Link from "next/link"

export default function MovieCard({
  movieId = 1,
  title = "Nome do filme",
  defaultFavorite = false
}) {
  const [isFavorite, setIsFavorite] = useState(defaultFavorite)

  function toggleFavorite(e) {
    e.preventDefault() // 🚨 impede navegar ao clicar no coração
    e.stopPropagation()

    setIsFavorite(prev => !prev)

    // FUTURO:
    // if (isFavorite) removeFavorite(movieId)
    // else addFavorite(movieId)
  }

  return (
    <Link
      href={`/movie/${movieId}`}
      className="group relative block"
    >
      {/* Botão de favorito */}
      <button
        onClick={toggleFavorite}
        className={`
          absolute top-2 right-2 z-10
          px-2 py-1 rounded-full text-sm
          transition
          ${isFavorite
            ? "bg-red-500 text-white"
            : "bg-zinc-900/80 text-zinc-300 hover:bg-red-500 hover:text-white"
          }
        `}
        title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      >
        ❤️
      </button>

      <div className="bg-zinc-800 rounded-lg overflow-hidden">
        <div className="h-60 bg-zinc-700 group-hover:opacity-80 transition" />

        <div className="p-3">
          <h2 className="text-sm font-medium truncate">
            {title}
          </h2>
        </div>
      </div>
    </Link>
  )
}
