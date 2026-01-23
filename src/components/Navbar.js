"use client"

import Link from "next/link"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { useFavorites } from "@/contexts/FavoritesContext"


export default function Navbar() {
  const [search, setSearch] = useState("")
  const { isAuthenticated, loading, logout } = useAuth()

  const router = useRouter()

  const { favoritesCount } = useFavorites()

  function handleLogout() {
    logout()
    router.push("/login")
  }

  // evita o bug visual de mostrar "Entrar" antes do /me responder
  if (loading) return null

  return (
    <header className="fixed top-0 w-full bg-zinc-950 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <Link href="/" className="text-red-500 text-xl font-bold">
          Cinelist
        </Link>

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") {
              router.push(`/movies?search=${search}`)
            }
          }}
          placeholder="Buscar filmes..."
          className="w-64 px-3 py-2 rounded bg-zinc-800 text-sm outline-none focus:ring-2 focus:ring-red-500"
        />

        <nav className="flex gap-4 text-sm items-center">

          {isAuthenticated && (
            <Link href="/favorites">
              Favoritos
              {favoritesCount > 0 && (
                <span className="ml-1 text-xs bg-red-500 px-2 rounded-full">
                  {favoritesCount}
                </span>
              )}
            </Link>
          )}

          {isAuthenticated && (
            <Link href="/profile">Perfil</Link>
          )}

          {!isAuthenticated ? (
            <Link href="/login">Entrar</Link>
          ) : (
            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-red-500 transition"
            >
              Sair
            </button>
          )}
        </nav>

      </div>
    </header>
  )
}
