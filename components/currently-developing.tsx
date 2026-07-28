import { Play, Sparkles, BookOpen } from "lucide-react"

export function CurrentlyDeveloping() {
  const activeProjects = [
    {
      title: "QuadraSync",
      status: "Em Produção",
      statusColor: "bg-green-500",
      icon: Play,
      description: "Sistema SaaS completo para gestão de quadras esportivas. Automatiza reservas, controla fluxos financeiros e processa pagamentos online integrados, servindo clientes reais.",
    },
    {
      title: "Sistemas & SaaS",
      status: "Desenvolvimento Ativo",
      statusColor: "bg-blue-500",
      icon: Sparkles,
      description: "Atuando como desenvolvedor independente no planejamento e codificação de novas soluções web corporativas e na evolução de plataformas de software comerciais.",
    },
    {
      title: "Gestão Municipal (TCC)",
      status: "Em Desenvolvimento",
      statusColor: "bg-amber-500",
      icon: BookOpen,
      description: "Trabalho de conclusão de curso focado no impacto social: um sistema robusto para prefeituras que otimiza, rastreia e moderniza a gestão de demandas públicas da população.",
    },
  ]

  return (
    <section id="atividades" className="py-24 bg-background border-b border-border/40 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* Cabeçalho */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">Atualmente Desenvolvendo</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto text-pretty">
              Acompanhe os projetos ativos e iniciativas tecnológicas que lidero no momento.
            </p>
            <div className="h-1 w-12 bg-primary rounded-full mx-auto" />
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {activeProjects.map((project, i) => {
              const IconComponent = project.icon
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl border border-border/60 bg-card/45 relative flex flex-col justify-between hover:border-primary/30 transition-all duration-300"
                >
                  <div className="space-y-4">
                    {/* Status Badge */}
                    <div className="flex justify-between items-center">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary text-foreground border border-border">
                        <span className={`w-1.5 h-1.5 rounded-full ${project.statusColor} animate-pulse`} />
                        {project.status}
                      </span>
                    </div>

                    {/* Conteúdo */}
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-foreground">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
