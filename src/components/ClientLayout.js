"use client"

import Navbar from "@/components/Navbar"
import { AuthProvider } from "@/contexts/AuthContext"
import { FavoritesProvider } from "@/contexts/FavoritesContext"
import { usePathname } from "next/navigation"

export default function ClientLayout({ children }) {
  const pathname = usePathname()

  const hideNavbar = ["/login", "/register"].includes(pathname)

  return (
    <AuthProvider>
      <FavoritesProvider>
        {!hideNavbar && <Navbar />}
        <main className={!hideNavbar ? "pt-16" : ""}>
          {children}
        </main>
      </FavoritesProvider>
    </AuthProvider>
  )
}
