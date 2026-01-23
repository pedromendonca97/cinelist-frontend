"use client"

import "./globals.css"

import Navbar from "@/components/Navbar"
import { AuthProvider } from "@/contexts/AuthContext"
import { FavoritesProvider } from "@/contexts/FavoritesContext"
import { usePathname } from "next/navigation"

export default function RootLayout({ children }) {
  const pathname = usePathname()

  const hideNavbar = ["/login", "/register"].includes(pathname)

  return (
    <html lang="pt-BR">
      <body>
        <AuthProvider>
          <FavoritesProvider>

            {!hideNavbar && <Navbar />}

            <main className={!hideNavbar ? "pt-20" : ""}>
              {children}
            </main>

          </FavoritesProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
