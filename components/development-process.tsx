import { Search, Map, Layers, Code2, ShieldCheck, Send, RefreshCw } from "lucide-react"

export function DevelopmentProcess() {
  const steps = [
    {
      num: "01",
      title: "Descoberta",
      icon: Search,
      description: "Alinhamento estratégico do produto. Entendimento das regras de negócio, do perfil dos usuários e definição do escopo do MVP.",
    },
    {
      num: "02",
      title: "Planejamento",
      icon: Map,
      description: "Estruturação de requisitos técnicos, modelagem de processos e criação de um backlog priorizado para entregas rápidas.",
    },
    {
      num: "03",
      title: "Arquitetura",
      icon: Layers,
      description: "Modelagem do banco de dados relacional e definição da arquitetura das APIs. Foco em performance, segurança e escalabilidade.",
    },
    {
      num: "04",
      title: "Desenvolvimento",
      icon: Code2,
      description: "Codificação limpa e modular usando Laravel no backend e React no frontend. Implementação de integrações de IA e serviços externos.",
    },
    {
      num: "05",
      title: "Testes",
      icon: ShieldCheck,
      description: "Garantia de qualidade por meio de testes funcionais e validação das regras críticas de negócio para evitar regressões.",
    },
    {
      num: "06",
      title: "Deploy",
      icon: Send,
      description: "Publicação ágil e automatizada do sistema em ambiente de nuvem estável, utilizando Docker para garantir consistência.",
    },
    {
      num: "07",
      title: "Evolução",
      icon: RefreshCw,
      description: "Monitoramento de métricas, coleta de feedback e otimização contínua para acompanhar o crescimento da operação.",
    },
  ]

  return (
    <section className="py-24 bg-background border-b border-border/40 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* Cabeçalho */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">Como Desenvolvo</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto text-pretty">
              Um processo estruturado de engenharia de software focado em reduzir riscos e acelerar o lançamento de produtos digitais estáveis.
            </p>
            <div className="h-1 w-12 bg-primary rounded-full mx-auto" />
          </div>

          {/* Grid de Etapas */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => {
              const IconComponent = step.icon
              return (
                <div
                  key={i}
                  className={`p-6 rounded-2xl border border-border/60 bg-card/45 relative flex flex-col justify-between hover:border-primary/40 hover:bg-card transition-all duration-300 group ${
                    i === 6 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="space-y-4">
                    {/* Linha superior com Ícone e Número */}
                    <div className="flex justify-between items-center">
                      <div className="p-2.5 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-2xl font-black text-muted-foreground/20 group-hover:text-primary/15 transition-colors duration-300 select-none">
                        {step.num}
                      </span>
                    </div>

                    {/* Título e Descrição */}
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {step.description}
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
