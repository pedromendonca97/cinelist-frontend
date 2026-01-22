"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [search, setSearch] = useState("")

  return (
    <header className="fixed top-0 w-full bg-zinc-950 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <Link href="/" className="text-red-500 text-xl font-bold">
          Cinelist
        </Link>

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar filmes..."
          className="w-64 px-3 py-2 rounded bg-zinc-800 text-sm outline-none focus:ring-2 focus:ring-red-500"
        />

        <nav className="flex gap-4 text-sm">


          <Link href="/favorites">
            Favoritos
            <span className="ml-1 text-xs bg-red-500 px-2 rounded-full">
              3
            </span>
          </Link>

          <Link href="/profile">Perfil</Link>
          <Link href="/login">Entrar</Link>
        </nav>

      </div>
    </header>
  )
}
