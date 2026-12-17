"use client"

import { ArrowRight, Briefcase, GraduationCap, Rocket, Brain, Laptop, Cloud } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { site } from "@/lib/site"

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const indicators = [
    {
      icon: GraduationCap,
      title: "Acadêmico",
      description: "Bacharel em Ciência da Computação — UNIFENAS (2026)",
    },
    {
      icon: Briefcase,
      title: "Produto",
      description: "9 meses como Analista de Processos (Product Owner) em empresa do setor financeiro",
    },
    {
      icon: Rocket,
      title: "Produção",
      description: "Sistemas em uso real: conferência de estoque em fábrica e controle de estoque em padaria",
    },
    {
      icon: Brain,
      title: "Inteligência Artificial",
      description: "Experiência com OpenAI API, Google Gemini API e Claude API",
    },
    {
      icon: Laptop,
      title: "Independente",
      description: "Desenvolvimento autônomo de sistemas",
    },
    {
      icon: Cloud,
      title: "Nuvem",
      description: "Estudando AWS (Cloud Practitioner)",
    },
  ]

  return (
    <section id="inicio" className="min-h-screen flex flex-col justify-center pt-28 pb-16 relative overflow-hidden">
      {/* Elementos visuais de background para ar premium */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 mb-16">
            <div className="flex-shrink-0 relative group">
              {/* Efeito de brilho ao redor da foto */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-indigo-500 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-border/80 bg-background">
                <Image
                  src="https://scjmnsuidsjcnerccxhe.supabase.co/storage/v1/object/public/images/public/w88c7ii8o7.png"
                  alt="Foto de Talysson Moura, Product Owner e Desenvolvedor Full Stack"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  {site.role}
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground">
                  Talysson Moura
                </h1>
                <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                  Uno visão de produto e desenvolvimento para criar sistemas que resolvem problemas reais de negócio.
                </p>
              </div>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-balance">
                Bacharel em Ciência da Computação e co-founder da <strong>Rage Tech Lab</strong>. Desenvolvo sistemas web com <strong>Laravel</strong>, <strong>React</strong>, <strong>TypeScript</strong> e <strong>Python</strong>, unindo produto e tecnologia.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center md:justify-start pt-2">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium shadow-lg shadow-primary/20"
                  onClick={() => scrollToSection("projetos")}
                >
                  Conhecer Projetos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-secondary/80 hover:bg-secondary border border-border"
                  onClick={() => scrollToSection("contato")}
                >
                  Falar Comigo
                </Button>

                {/* Remoção de botões corporativos externos */}
              </div>
            </div>
          </div>

          {/* Indicadores de Credibilidade */}
          <div className="pt-10 border-t border-border/50">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80 mb-6 text-center md:text-left">
              Credenciais e Indicadores de Confiança
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {indicators.map((ind, i) => {
                const IconComponent = ind.icon
                return (
                  <div
                    key={i}
                    className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300 flex flex-col space-y-3"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg w-fit text-primary">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-foreground">{ind.title}</h3>
                      <p className="text-[11px] leading-snug text-muted-foreground">{ind.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}