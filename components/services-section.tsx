import { Laptop, LineChart, Lightbulb } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      title: "Desenvolvimento de Sistemas",
      icon: Laptop,
      description: "Desenho e codificação de sistemas corporativos customizados, APIs REST eficientes e painéis administrativos integrados a bancos de dados relacionais robustos.",
      details: [
        "Aplicações web modernas",
        "APIs e integrações seguras",
        "Modelagem relacional otimizada",
      ],
    },
    {
      title: "Desenvolvimento SaaS",
      icon: LineChart,
      description: "Engenharia completa de plataformas de assinatura e produtos de software como serviço (SaaS), cobrindo arquitetura multi-tenant, cobranças recorrentes e dashboards analíticos.",
      details: [
        "Arquiteturas multi-tenant",
        "Integração com gateways de pagamento",
        "Painéis de indicadores em tempo real",
      ],
    },
    {
      title: "Consultoria Tecnológica",
      icon: Lightbulb,
      description: "Apoio estratégico para a definição da stack tecnológica de novos projetos, modelagem arquitetural inicial, viabilidade de produto (MVP) e boas práticas de engenharia.",
      details: [
        "Definição de stack ideal",
        "Modelagem e refinamento de MVP",
        "Otimização de processos ágeis",
      ],
    },
  ]

  return (
    <section id="servicos" className="py-24 bg-muted/20 border-b border-border/40 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* Cabeçalho */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">Como Posso Ajudar</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto text-pretty">
              Soluções técnicas focadas em viabilizar produtos digitais e otimizar processos comerciais para empresas e startups.
            </p>
            <div className="h-1 w-12 bg-primary rounded-full mx-auto" />
          </div>

          {/* Cards de Serviços */}
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const IconComponent = service.icon
              return (
                <div
                  key={i}
                  className="p-8 rounded-2xl border border-border/70 bg-card/65 hover:border-primary/40 hover:bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary w-fit">
                      <IconComponent className="h-6 w-6" />
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-foreground">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/40 space-y-2">
                    {service.details.map((detail, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>{detail}</span>
                      </div>
                    ))}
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
