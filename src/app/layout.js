import "./globals.css"

import { Inter } from "next/font/google"
import { Toaster } from "sonner"

import ClientLayout from "@/components/ClientLayout"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Cinelist - Seu catálogo de filmes",
  description: "Descubra, explore e salve seus filmes favoritos",
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body className="min-h-screen">
        <ClientLayout>
          {children}

          <Toaster
            richColors
            position="top-center"
            duration={2000}
            theme="dark"
          />
        </ClientLayout>
      </body>
    </html>
  )
}
