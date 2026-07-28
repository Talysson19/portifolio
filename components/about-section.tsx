import { GraduationCap, Code2, Briefcase, Building, Rocket, Star, Compass, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function AboutSection() {
  const timelineEvents = [
    {
      year: "2023",
      title: "Ciência da Computação (UNIFENAS)",
      description: "Início da graduação acadêmica, consolidando bases de algoritmos, lógica, estruturas de dados e engenharia de software.",
      icon: GraduationCap,
    },
    {
      year: "2023 - 2024",
      title: "Primeiros Projetos Full Stack",
      description: "Desenvolvimento de sistemas web dinâmicos e APIs REST, aplicando teoria acadêmica em projetos práticos de software.",
      icon: Code2,
    },
    {
      year: "2024",
      title: "Product Owner (Financeiro)",
      description: "Atuação direta em refinamento técnico, priorização de backlog e alinhamento de stakeholders. Desenvolvi forte visão de negócio e mapeamento de fluxos de produto.",
      icon: Briefcase,
    },
    {
      year: "2024",
      title: "Desenvolvimento Independente",
      description: "Início da atuação autônoma desenvolvendo sistemas corporativos customizados sob medida e produtos de software como serviço (SaaS) para clientes.",
      icon: Code2,
    },
    {
      year: "2025",
      title: "Primeiros SaaS Publicados",
      description: "Colocação de produtos reais em produção no mercado (como o QuadraSync), lidando com arquitetura multi-tenant, gateways de pagamento e usuários reais.",
      icon: Rocket,
    },
    {
      year: "Hoje",
      title: "Evolução e Expansão",
      description: "8º período da faculdade (previsão de formatura em Dezembro de 2026), construindo novos produtos digitais e atuando em projetos corporativos de relevância.",
      icon: Compass,
    },
  ]

  const technologies = [
    "Laravel",
    "PHP",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "MySQL",
    "Supabase",
    "Docker",
    "Git",
    "REST API",
    "Tailwind CSS",
    "Google Gemini API",
    "ChatGPT API",
    "Claude",
  ]

  return (
    <section id="sobre" className="py-24 bg-muted/20 border-y border-border/40 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-20">
          
          {/* Título da Seção */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">Sobre Mim</h2>
            <div className="h-1 w-12 bg-primary rounded-full mx-auto" />
          </div>

          {/* História e Filosofia */}
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2 space-y-6">
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
                Minha jornada na tecnologia começou na faculdade de Ciência da Computação, mas foi na prática que descobri a minha paixão: <strong>tirar ideias do papel e transformá-las em softwares eficientes e comerciais</strong>. Não programo apenas por programar; programo para resolver problemas reais que geram valor direto para empresas e usuários finais.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
                Tive a oportunidade de atuar como <strong>Product Owner</strong> no setor financeiro. Essa experiência foi fundamental, pois me ensinou a estruturar requisitos, conversar com clientes e priorizar o que realmente importa antes de encostar em uma linha de código. Hoje, trago essa bagagem estratégica para o desenvolvimento de software Full Stack.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
                Com o desejo de criar soluções comerciais robustas, atuo no desenvolvimento de software de ponta a ponta, projetando sistemas customizados sob medida e escalando produtos SaaS estáveis, sempre unindo engenharia de qualidade a uma sólida visão de produto.
              </p>
            </div>

            {/* Filosofia Profissional */}
            <div className="p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm relative overflow-hidden flex flex-col justify-between h-full min-h-[250px] shadow-sm">
              <div className="absolute top-0 right-0 p-3 text-primary/10">
                <Sparkles className="h-16 w-16" />
              </div>
              <div className="space-y-4 relative z-10">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Minha Filosofia</span>
                <blockquote className="text-sm sm:text-base text-foreground font-medium leading-relaxed italic">
                  &ldquo;Acredito que a tecnologia deve servir ao negócio, e não o contrário. Meu objetivo é projetar e codificar produtos intuitivos, escaláveis e focados em resolver problemas reais.&rdquo;
                </blockquote>
              </div>
              <div className="pt-4 flex items-center gap-2 text-xs text-muted-foreground border-t border-border/40 mt-6">
                <Star className="h-4 w-4 text-primary fill-primary" />
                <span>Engenharia + Visão de Negócio</span>
              </div>
            </div>
          </div>

          {/* Jornada de Evolução (Timeline) */}
          <div className="space-y-10">
            <div className="text-center space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">Jornada de Evolução</h3>
              <p className="text-sm text-muted-foreground">O caminho percorrido até aqui</p>
            </div>

            <div className="relative border-l border-border/80 ml-4 md:ml-32 space-y-12">
              {timelineEvents.map((event, i) => {
                const IconComponent = event.icon
                return (
                  <div key={i} className="relative pl-8 md:pl-12 group">
                    {/* Ano na esquerda em telas maiores */}
                    <div className="hidden md:block absolute right-full mr-12 top-1 text-right whitespace-nowrap">
                      <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20 whitespace-nowrap">
                        {event.year}
                      </span>
                    </div>

                    {/* Ano visível no mobile */}
                    <div className="md:hidden mb-2">
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md border border-primary/20">
                        {event.year}
                      </span>
                    </div>

                    {/* Marcador na linha */}
                    <div className="absolute -left-[17px] top-1 p-1 bg-background border border-border/80 rounded-full text-muted-foreground group-hover:text-primary group-hover:border-primary transition-colors duration-300">
                      <div className="p-1 bg-muted group-hover:bg-primary/10 rounded-full transition-colors duration-300">
                        <IconComponent className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Conteúdo */}
                    <div className="space-y-1.5 max-w-2xl">
                      <h4 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {event.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Habilidades Técnicas */}
          <div className="space-y-8 pt-8 border-t border-border/50">
            <div className="text-center space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">Tecnologias & Ferramentas</h3>
              <p className="text-sm text-muted-foreground">Stack de desenvolvimento e infraestrutura que utilizo na prática</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
              {technologies.map((tech, i) => (
                <Badge
                  key={i}
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium border border-border/60 bg-card/65 hover:border-primary/40 hover:bg-secondary/80 transition-all duration-200 cursor-default"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}