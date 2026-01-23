"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { register } from "@/services/auth"

export default function RegisterPage() {
  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      await register(name, email, password)
      router.push("/login")
    } catch (err) {
      setError("Erro ao criar conta")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-lg w-full max-w-sm"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Criar conta</h1>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full mb-3 p-3 rounded bg-zinc-800 text-white"
          required
        />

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
          {loading ? "Criando..." : "Cadastrar"}
        </button>

        <div className="mt-4 text-center text-sm text-zinc-400">
          Já tem conta?{" "}
          <a
            href="/login"
            className="text-red-500 hover:text-red-400 font-medium"
          >
            Entrar
          </a>
        </div>

      </form>
    </div>
  )
}
