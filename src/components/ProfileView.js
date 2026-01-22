"use client"

import { useState } from "react"

export default function ProfileView() {
  // dados fake por enquanto (depois vem do backend)
  const [name, setName] = useState("Pedro Mendonça")
  const [email, setEmail] = useState("pedro@email.com")

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  function handleSaveProfile(e) {
    e.preventDefault()
    alert("Perfil salvo (fake). Depois conectamos no backend.")
  }

  function handleChangePassword(e) {
    e.preventDefault()

    if (newPassword !== confirmPassword) {
      alert("As senhas não conferem.")
      return
    }

    alert("Senha alterada (fake). Depois conectamos no backend.")
  }

  function handleLogout() {
    alert("Logout (fake). Depois vamos limpar token e redirecionar.")
  }

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="flex items-start justify-between gap-6 mb-8">
        <div>
          <h1 className="text-2xl font-semibold">Meu perfil</h1>
          <p className="text-zinc-400 text-sm mt-1">
            Atualize seus dados e gerencie sua conta.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 transition text-sm"
        >
          Sair
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Card: Dados do perfil */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
          <h2 className="text-lg font-medium mb-4">Dados do perfil</h2>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <Field label="Nome">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded bg-zinc-800 outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Seu nome"
              />
            </Field>

            <Field label="Email">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded bg-zinc-800 outline-none focus:ring-2 focus:ring-red-500"
                placeholder="seu@email.com"
              />
            </Field>

            <button className="w-full bg-red-500 hover:bg-red-600 transition py-2 rounded font-medium">
              Salvar alterações
            </button>
          </form>
        </section>

        {/* Card: Trocar senha */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
          <h2 className="text-lg font-medium mb-4">Segurança</h2>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <Field label="Senha atual">
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2 rounded bg-zinc-800 outline-none focus:ring-2 focus:ring-red-500"
                placeholder="••••••••"
              />
            </Field>

            <Field label="Nova senha">
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 rounded bg-zinc-800 outline-none focus:ring-2 focus:ring-red-500"
                placeholder="••••••••"
              />
            </Field>

            <Field label="Confirmar nova senha">
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 rounded bg-zinc-800 outline-none focus:ring-2 focus:ring-red-500"
                placeholder="••••••••"
              />
            </Field>

            <button className="w-full bg-zinc-800 hover:bg-zinc-700 transition py-2 rounded font-medium">
              Alterar senha
            </button>

            <p className="text-xs text-zinc-500">
              Depois vamos integrar isso no backend com bcrypt + JWT.
            </p>
          </form>
        </section>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-zinc-400">{label}</label>
      {children}
    </div>
  )
}
