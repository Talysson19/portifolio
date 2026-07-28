import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Roboto_Mono } from "next/font/google"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Talysson Moura | Full Stack Developer",
  description: "Desenvolvedor Full Stack especializado na criação de produtos digitais, SaaS e sistemas corporativos sob medida.",
  generator: "v0.app",
  icons: {
    icon: "https://scjmnsuidsjcnerccxhe.supabase.co/storage/v1/object/public/images/public/w88c7ii8o7.png",
    apple: "https://scjmnsuidsjcnerccxhe.supabase.co/storage/v1/object/public/images/public/w88c7ii8o7.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`font-sans ${inter.variable} ${robotoMono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}>{children}</Suspense>
        </ThemeProvider>
      </body>
    </html>
  )
}
