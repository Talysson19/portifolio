"use client"

import { useState, useEffect } from "react"
import { Sun, Moon, Menu, X } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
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
        isScrolled || isMenuOpen ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button
            onClick={() => {
              scrollToSection("inicio")
              setIsMenuOpen(false)
            }}
            className="text-lg sm:text-xl font-bold text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            Talysson Moura
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("projetos")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              Projetos
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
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

          {/* Mobile Actions Container */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
              onClick={toggleTheme}
              aria-label="Alternar tema"
            >
              {mounted && (theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
            </Button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-muted-foreground hover:text-foreground focus:outline-none"
              aria-label="Menu principal"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Menu Lateral) */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden backdrop-blur-xs"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 z-50 w-full sm:max-w-xs bg-background/95 backdrop-blur-md border-l border-border px-6 py-6 shadow-xl transition-all duration-300 md:hidden transform flex flex-col ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-border/40">
          <span className="text-lg font-bold text-foreground">Talysson Moura</span>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-muted-foreground hover:text-foreground"
            aria-label="Fechar menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-4 py-8">
          {[
            { id: "inicio", label: "Início" },
            { id: "sobre", label: "Sobre" },
            { id: "servicos", label: "Serviços" },
            { id: "projetos", label: "Projetos" },
            { id: "contato", label: "Contato" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollToSection(item.id)
                setIsMenuOpen(false)
              }}
              className="text-left text-lg font-medium text-muted-foreground hover:text-foreground transition-colors py-3 border-b border-border/20"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
