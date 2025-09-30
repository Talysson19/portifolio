"use client"

import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projetos")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  // A função handleDownloadCV não é mais necessária

  return (
    <section id="inicio" className="min-h-screen flex items-center pt-20 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-shrink-0">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary/20">
                <Image
                  src="https://scjmnsuidsjcnerccxhe.supabase.co/storage/v1/object/public/images/public/w88c7ii8o7.png"
                  alt="Talysson Moura"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-balance">Talysson Moura</h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-2 underline decoration-muted-foreground/30 underline-offset-4">
                Desenvolvedor de Software / Analista de Dados em Investimentos 
              </p>
              <p className="text-sm sm:text-base text-muted-foreground mb-6 flex items-center justify-center md:justify-start gap-2">
                <span className="inline-block w-2 h-2 bg-primary rounded-full"></span>
                Alfenas, MG - Brasil
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
                Transformo ideias em soluções digitais eficientes e insights acionáveis. Especializado em
                desenvolvimento web moderno e análise de dados para criar sistemas que conectam pessoas, tecnologia e
                inteligência de forma intuitiva, gerando valor estratégico e financeiro.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={scrollToProjects}
                >
                  Conheça meu trabalho
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <a href="/CV-TalyssonMoura.pdf" download>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-border hover:bg-secondary bg-transparent"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Baixar CV (PDF)
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}