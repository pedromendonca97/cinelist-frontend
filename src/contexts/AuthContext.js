"use client"

import { api } from "@/services/api"
import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext({})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`

      api
        .get("/me")
        .then(response => {
          setUser(response.data)
        })
        .catch(() => {
          // eslint-disable-next-line react-hooks/immutability
          logout()
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [])

  function login(userData, token) {
    localStorage.setItem("token", token)
    api.defaults.headers.common.Authorization = `Bearer ${token}`
    setUser(userData)
  }

  function logout() {
    localStorage.removeItem("token")
    delete api.defaults.headers.common.Authorization
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated: !!user,
        loading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
