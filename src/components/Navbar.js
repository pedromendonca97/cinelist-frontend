"use client"

import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import { useFavorites } from "@/contexts/FavoritesContext"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Film, Heart, User, LogOut, Search, X, Menu } from "lucide-react"

export default function Navbar() {
  const { isAuthenticated, loading, logout, user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") || ""

  const [search, setSearch] = useState(initialSearch)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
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
    }, 500)

    return () => clearTimeout(timeout)
  }, [search, router])

  if (loading) return null

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/movies"
          className="flex items-center gap-2 text-primary font-bold text-xl hover:opacity-80 transition-opacity"
        >
          <Film className="w-6 h-6" />
          <span className="hidden sm:inline gradient-text">Cinelist</span>
        </Link>

        {/* Search Bar - Desktop */}
        <div className={`hidden md:flex relative flex-1 max-w-md transition-all duration-300 ${isSearchFocused ? 'max-w-lg' : ''}`}>
          <div className={`relative w-full transition-all duration-300 ${isSearchFocused ? 'scale-[1.02]' : ''}`}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Buscar filmes..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-muted/50 border border-border text-sm 
                focus:outline-none focus:border-primary focus:bg-muted focus:ring-2 focus:ring-primary/20 
                transition-all duration-300 placeholder:text-muted-foreground"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground 
                  hover:text-foreground transition-colors p-1 rounded-full hover:bg-border"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {isAuthenticated && (
            <Link
              href="/favorites"
              className="relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
            >
              <Heart className="w-4 h-4" />
              <span>Favoritos</span>
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center 
                  text-[10px] font-bold bg-primary text-primary-foreground rounded-full animate-pulse-glow">
                  {favoritesCount}
                </span>
              )}
            </Link>
          )}

          {isAuthenticated && (
            <Link
              href="/profile"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
            >
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 
                flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <span className="max-w-[100px] truncate">{user?.name}</span>
            </Link>
          )}

          {!isAuthenticated ? (
            <Link
              href="/login"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
                bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200
                shadow-lg shadow-primary/25"
            >
              Entrar
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar filmes..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-muted/50 border border-border text-sm 
              focus:border-primary focus:bg-muted focus:ring-2 focus:ring-primary/20 
              transition-all duration-300 placeholder:text-muted-foreground"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground 
                hover:text-foreground transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass border-b border-border animate-fade-in">
          <nav className="flex flex-col p-4 gap-2">
            {isAuthenticated && (
              <>
                <Link
                  href="/favorites"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl
                    text-foreground hover:bg-muted transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-primary" />
                    <span>Favoritos</span>
                  </div>
                  {favoritesCount > 0 && (
                    <span className="px-2.5 py-0.5 text-xs font-bold bg-primary text-primary-foreground rounded-full">
                      {favoritesCount}
                    </span>
                  )}
                </Link>

                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl
                    text-foreground hover:bg-muted transition-all duration-200"
                >
                  <User className="w-5 h-5 text-primary" />
                  <span>{user?.name}</span>
                </Link>

                <button
                  onClick={() => {
                    handleLogout()
                    setIsMobileMenuOpen(false)
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl
                    text-destructive hover:bg-destructive/10 transition-all duration-200"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sair</span>
                </button>
              </>
            )}

            {!isAuthenticated && (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl
                  bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200"
              >
                Entrar
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
