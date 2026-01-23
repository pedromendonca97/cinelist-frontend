"use client"

import Link from "next/link"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { useFavorites } from "@/contexts/FavoritesContext"


export default function Navbar() {
  const { isAuthenticated, loading, logout } = useAuth()

  const router = useRouter()

  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") || ""

  const [search, setSearch] = useState(initialSearch)

  const { favoritesCount } = useFavorites()

  function handleLogout() {
    logout()
    router.push("/login")
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (search) {
        router.push(`/movies?search=${search}`)
      } else {
        router.push("/movies")
      }
    }, 500) // 500ms debounce

    return () => clearTimeout(timeout)
  }, [search, router])

  if (loading) return null

  return (
    <header className="fixed top-0 w-full bg-zinc-950 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <Link href="/" className="text-red-500 text-xl font-bold">
          Cinelist
        </Link>

        <div className="relative">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar filmes..."
            className="w-64 px-3 py-2 pr-8 rounded bg-zinc-800 text-sm outline-none focus:ring-2 focus:ring-red-500"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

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
