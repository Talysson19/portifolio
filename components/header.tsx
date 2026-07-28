"use client"

import { useState, useEffect } from "react"
import { Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button
            onClick={() => scrollToSection("inicio")}
            className="text-lg sm:text-xl font-bold text-foreground hover:text-primary transition-colors"
          >
            Talysson Moura
          </button>

          <nav className="flex items-center gap-2 sm:gap-6">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-2 sm:px-3 py-2"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-2 sm:px-3 py-2"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-2 sm:px-3 py-2"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("projetos")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-2 sm:px-3 py-2"
            >
              Projetos
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-2 sm:px-3 py-2"
            >
              Contato
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="ml-2 text-muted-foreground hover:text-foreground"
              onClick={toggleTheme}
              aria-label="Alternar tema"
            >
              {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
