"use client"

import { useAuth } from "@/contexts/AuthContext"
import { login as loginRequest } from "@/services/auth"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function LoginPage() {
  const router = useRouter()
  const { login, isAuthenticated, isLoading  } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const data = await loginRequest(email, password)

      // 🔥 ESSA LINHA RESOLVE O BUG
      login(data.user, data.token)

      router.push("/movies")
    } catch (err) {
      setError("Email ou senha inválidos")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push("/movies")
    }
  }, [isLoading, isAuthenticated, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-lg w-full max-w-sm"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-3 p-3 rounded bg-zinc-800 text-white"
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-4 p-3 rounded bg-zinc-800 text-white"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-600 hover:bg-red-700 transition p-3 rounded font-semibold"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
        
        <div className="mt-4 text-center text-sm text-zinc-400">
          Ainda não tem conta?{" "}
          <a
            href="/register"
            className="text-red-500 hover:text-red-400 font-medium"
          >
            Criar conta
          </a>
        </div>

      </form>
    </div>
  )
}
