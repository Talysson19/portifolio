import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, CheckCircle2 } from "lucide-react"

const projects = [
  {
    title: "QuadraSync",
    category: "SaaS em Produção",
    description:
      "Plataforma completa de software como serviço (SaaS) focada na automação e gestão operacional de quadras e complexos esportivos.",
    features: [
      "Agendamento de reservas automatizado e dinâmico",
      "Dashboard financeiro com fluxo de caixa integrado",
      "Processamento e split de pagamentos online na plataforma",
      "Arquitetura escalável multi-tenant (dados isolados)",
      "UX fluida projetada para o uso mobile rápido"
    ],
    technologies: ["Laravel", "PHP", "React", "Tailwind CSS", "Supabase", "MySQL", "REST API", "Docker"],
  },
  {
    title: "Quizizz Igreja",
    category: "SaaS Multi-tenant",
    description:
      "Sistema de gamificação desenvolvido para modernizar o aprendizado e engajamento de jovens em paróquias e grupos juvenis.",
    features: [
      "Arquitetura SaaS multi-tenant para atender múltiplas igrejas",
      "Gamificação com quizzes temáticos e rankings dinâmicos",
      "Painel administrativo para controle e cadastro de conteúdo",
      "Geração automática de certificados de participação",
      "Estrutura backend otimizada para respostas em tempo real"
    ],
    technologies: ["React", "TypeScript", "PHP", "Laravel", "MySQL", "REST API", "Tailwind CSS"],
  },
  {
    title: "OradorIA",
    category: "Inteligência Artificial",
    description:
      "Aplicação inteligente voltada para o aprimoramento de oratória, utilizando modelos de linguagem natural para fornecer feedback instantâneo.",
    features: [
      "Integração nativa com a API do Google Gemini",
      "Análise semântica e comportamental do discurso inserido",
      "Sugestões de melhoria em tempo real (ritmo, vícios de linguagem)",
      "Interface responsiva e dinâmica para simulações rápidas"
    ],
    technologies: ["React", "TypeScript", "Node.js", "Google Gemini API", "Tailwind CSS"],
  },
  {
    title: "Gestão de Demandas Públicas (TCC)",
    category: "Engenharia & Impacto Social",
    description:
      "Sistema moderno desenvolvido como projeto de TCC voltado a aproximar a população da administração municipal e prefeituras.",
    features: [
      "Canal digital direto para o cidadão reportar demandas e solicitações",
      "Tramitação de processos e controle de status interno para servidores",
      "Geração de relatórios de eficiência e gargalos de atendimento",
      "Rastreamento de chamados via protocolo público"
    ],
    technologies: ["React", "Laravel", "MySQL", "REST API", "Tailwind CSS"],
  },
  {
    title: "JujuArt",
    category: "E-commerce & Custom System",
    description:
      "Sistema de vendas e gestão customizado para um negócio de papelaria personalizada e encadernação artística.",
    features: [
      "Catálogo dinâmico com fotos e variações de produtos personalizados",
      "Carrinho de compras e fluxo de pedidos sob medida",
      "Interface administrativa para controle de estoque e status de produção",
      "UX limpo facilitando a conversão de clientes"
    ],
    technologies: ["React", "Node.js", "MySQL", "Tailwind CSS"],
  },
  {
    title: "Partiu",
    category: "Mobilidade Urbana",
    description:
      "Plataforma MVP de caronas compartilhadas inspirada em soluções líderes de mercado, focada na segurança e praticidade do usuário.",
    features: [
      "Algoritmo para cruzamento de rotas de motoristas e passageiros",
      "Sistema interno de bate-papo e acerto de detalhes",
      "Cadastro seguro de motoristas e passageiros com moderação",
      "Painel de avaliações recíprocas após cada trajeto"
    ],
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
  },
]

export function ProjectsSection() {
  return (
    <section id="projetos" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* Cabeçalho */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">Projetos em Destaque</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto text-pretty">
              Sistemas reais estruturados de ponta a ponta, demonstrando capacidade técnica de arquitetura, integração e usabilidade.
            </p>
            <div className="h-1 w-12 bg-primary rounded-full mx-auto" />
          </div>

          {/* Grid de Projetos */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-card/45 border-border/60 hover:border-primary/45 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm">
                <div>
                  {/* Categoria / Label superior */}
                  <div className="px-6 pt-6 flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {project.category}
                    </span>
                    <Code2 className="h-4 w-4 text-muted-foreground/50" />
                  </div>

                  <CardHeader className="pb-4">
                    <CardTitle className="text-2xl font-bold text-foreground">{project.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed mt-1">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Diferenciais em bullet points */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wide text-muted-foreground/90">Diferenciais do Sistema:</h4>
                      <ul className="space-y-1.5">
                        {project.features.map((feat, fIndex) => (
                          <li key={fIndex} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/80 leading-snug">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </div>

                <div className="p-6 border-t border-border/40 mt-auto bg-muted/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-[10px] font-semibold py-0.5 px-2 bg-secondary/80 border border-border/60">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
