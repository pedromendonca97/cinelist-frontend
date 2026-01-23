"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { getFavorites } from "@/services/favorites"
import { useAuth } from "./AuthContext"

const FavoritesContext = createContext({})

export function FavoritesProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  async function loadFavorites() {
    if (!isAuthenticated) {
      setFavorites([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const data = await getFavorites()
      setFavorites(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFavorites()
  }, [isAuthenticated])

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesCount: favorites.length,
        reloadFavorites: loadFavorites,
        loading
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}
