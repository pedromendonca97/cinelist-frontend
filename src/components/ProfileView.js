"use client"

import { useAuth } from "@/contexts/AuthContext"
import {
  ArrowLeft, Camera, Loader2,
  Lock,
  LogOut,
  Mail,
  Save,
  Shield,
  User
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function ProfileView() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [saving, setSaving] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)

  function handleSaveProfile(e) {
    e.preventDefault()
    setSaving(true)

    setTimeout(() => {
      setSaving(false)
      alert("Perfil salvo com sucesso!")
    }, 1000)
  }

  function handleChangePassword(e) {
    e.preventDefault()

    if (newPassword !== confirmPassword) {
      alert("As senhas não conferem.")
      return
    }

    setSavingPassword(true)

    setTimeout(() => {
      setSavingPassword(false)
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      alert("Senha alterada com sucesso!")
    }, 1000)
  }

  function handleLogout() {
    logout()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="relative bg-gradient-to-b from-primary/10 via-background to-background pt-8 pb-6 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => router.push("/movies")}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-xl
              text-muted-foreground hover:text-foreground hover:bg-muted/50 
              transition-all duration-200 -ml-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o catálogo</span>
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="relative group">
                <div className="w-20 h-20 rounded-2xl bg-primary/20 border-2 border-primary/30 
                  flex items-center justify-center overflow-hidden">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <button className="absolute -bottom-1 -right-1 p-2 rounded-full bg-card border border-border
                  hover:bg-muted transition-colors opacity-0 group-hover:opacity-100 cursor-pointer">
                  <Camera className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Meu Perfil
                </h1>
                <p className="text-muted-foreground">
                  Gerencie suas informações e segurança
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
                text-destructive hover:bg-destructive/10 border border-border hover:border-destructive/30
                transition-all duration-200 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair da conta</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Profile Card */}
          <section className="bg-card border border-border rounded-2xl p-6 shadow-lg animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-card-foreground">
                  Dados do perfil
                </h2>
                <p className="text-sm text-muted-foreground">
                  Atualize suas informações pessoais
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Nome</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground
                      focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300
                      placeholder:text-muted-foreground"
                    placeholder="Seu nome"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground
                      focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300
                      placeholder:text-muted-foreground"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold
                  bg-primary text-primary-foreground hover:bg-primary/90 
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-300 shadow-lg shadow-primary/25
                  active:scale-[0.98] cursor-pointer"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Salvando...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Salvar alterações</span>
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Security Card */}
          <section className="bg-card border border-border rounded-2xl p-6 shadow-lg animate-fade-in"
            style={{ animationDelay: "100ms" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-card-foreground">
                  Segurança
                </h2>
                <p className="text-sm text-muted-foreground">
                  Altere sua senha de acesso
                </p>
              </div>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Senha atual</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground
                      focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300
                      placeholder:text-muted-foreground"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Nova senha</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground
                      focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300
                      placeholder:text-muted-foreground"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Confirmar nova senha</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-input border border-border text-foreground
                      focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300
                      placeholder:text-muted-foreground"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingPassword}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold
                  bg-secondary text-secondary-foreground hover:bg-secondary/80 
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-300 border border-border
                  active:scale-[0.98] cursor-pointer"
              >
                {savingPassword ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Alterando...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    <span>Alterar senha</span>
                  </>
                )}
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}
