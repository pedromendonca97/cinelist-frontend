"use client"
import { useState } from "react"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="bg-zinc-800 p-8 rounded-lg w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold text-center">Entrar</h1>

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full px-3 py-2 rounded bg-zinc-700"
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full px-3 py-2 rounded bg-zinc-700"
        />

        <button className="w-full bg-red-500 py-2 rounded font-medium">
          Entrar
        </button>
      </form>
    </div>
  )
}
