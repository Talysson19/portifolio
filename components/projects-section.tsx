import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Code2, CheckCircle2, ExternalLink, UserRound } from "lucide-react"
import Image from "next/image"

type Project = {
  title: string
  category: string
  status?: string
  description: string
  role: string
  features: string[]
  technologies: string[]
  // Opcionais: o botão e o print só aparecem no card quando preenchidos.
  link?: string // ex.: "https://meuprojeto.com"
  image?: string // ex.: "/projetos/quadrasync.png" (arquivo em public/projetos)
}

const projects: Project[] = [
  {
    title: "Sistema de Conferência de Estoque",
    category: "Operação & Estoque",
    status: "Em uso",
    description:
      "Várias pessoas conferem o estoque ao mesmo tempo pelo celular, com sincronização em tempo real. Mais de 1.100 peças na primeira conferência real.",
    role: "Desenvolvedor Full Stack",
    features: [
      "Conferência simultânea por várias pessoas, pelo celular",
      "Sincronização em tempo real",
      "Modo offline",
      "Relatórios em Excel",
    ],
    technologies: ["React", "TypeScript", "Vite", "Supabase (Postgres, Auth, Realtime, Edge Functions)", "Docker"],
  },
  {
    title: "QuadraSync",
    category: "Gestão Esportiva",
    status: "Pré-lançamento",
    description: "Sistema de reservas e gestão de quadras esportivas.",
    role: "Definição do escopo do MVP e dos planos de assinatura, e desenvolvimento full stack",
    features: [
      "Agenda com bloqueio de conflitos",
      "Pagamentos parciais (Pix, dinheiro, cartão)",
      "Painel financeiro",
    ],
    technologies: ["Laravel", "Blade", "Tailwind CSS", "Alpine.js", "MySQL"],
  },
  {
    title: "Controle de Estoque — Padaria Relíquia",
    category: "Estágio",
    status: "Em uso",
    description:
      "Sistema de controle de estoque por lote e validade, entregue em 5 etapas com testes automatizados.",
    role: "Planejamento e entrega em 5 etapas (estágio)",
    features: [
      "Controle por lote e validade",
      "Baixa pelo lote que vence primeiro",
      "Alertas e lista de compras",
      "Relatórios",
    ],
    technologies: ["Laravel", "Blade", "Tailwind CSS", "Alpine.js", "MySQL", "PHPUnit"],
  },
  {
    title: "JujuArt",
    category: "Catálogo & Gestão",
    status: "Publicado",
    description: "Catálogo online e painel de gestão para papelaria artesanal.",
    role: "Desenvolvedor Full Stack",
    features: [
      "Catálogo online de produtos",
      "Painel de gestão com Kanban de produção",
      "Integração com WhatsApp",
    ],
    technologies: ["Laravel (API REST, Sanctum, Repository Pattern)", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "PARTIU",
    category: "Mobilidade",
    status: "Em desenvolvimento",
    description: "Plataforma de caronas com foco em segurança no pagamento e na conversa entre usuários.",
    role: "Desenvolvedor Full Stack",
    features: [
      "Pagamento em garantia",
      "Trilha de auditoria",
      "Proteção contra fraude no chat",
    ],
    technologies: ["Python (FastAPI)", "MongoDB", "React", "Tailwind CSS"],
  },
  {
    title: "Quizizz Igreja",
    category: "SaaS multi-tenant",
    description:
      "Sistema de gamificação desenvolvido para modernizar o aprendizado e engajamento de jovens em paróquias e grupos juvenis.",
    role: "Desenvolvedor Full Stack",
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
    role: "Desenvolvedor Full Stack",
    features: [
      "Integração nativa com a API do Google Gemini",
      "Análise semântica e comportamental do discurso inserido",
      "Sugestões de melhoria em tempo real (ritmo, vícios de linguagem)",
      "Interface responsiva e dinâmica para simulações rápidas"
    ],
    technologies: ["React", "TypeScript", "Node.js", "Google Gemini API", "Tailwind CSS"],
  },
  {
    title: "Conecta Cidade (TCC)",
    category: "Engajamento Cívico",
    status: "TCC aprovado",
    description: "Aplicativo de engajamento cívico e zeladoria urbana.",
    role: "Desenvolvedor Full Stack (TCC)",
    features: [
      "Trabalho de conclusão de curso aprovado (UNIFENAS)",
      "Apresentado no VIII Congresso de Computação",
    ],
    technologies: ["React", "Laravel", "MySQL", "REST API", "Tailwind CSS"],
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
                  {/* Print do projeto */}
                  {project.image && (
                    <div className="relative aspect-video -mt-6 mb-6 border-b border-border/40 bg-muted/20">
                      <Image src={project.image} alt={`Tela do projeto ${project.title}`} fill className="object-cover object-top" />
                    </div>
                  )}

                  {/* Categoria / Label superior */}
                  <div className="px-6 pt-6 flex justify-between items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {project.category}
                    </span>
                    {project.status ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap bg-secondary text-foreground border border-border">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {project.status}
                      </span>
                    ) : (
                      <Code2 className="h-4 w-4 text-muted-foreground/50" />
                    )}
                  </div>

                  <CardHeader className="pb-4">
                    <CardTitle className="text-2xl font-bold text-foreground">{project.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed mt-1">
                      {project.description}
                    </CardDescription>
                    <p className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground pt-1">
                      <UserRound className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-foreground">Minha função:</strong> {project.role}
                      </span>
                    </p>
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
                      <Badge key={techIndex} variant="secondary" className="text-[10px] font-semibold py-0.5 px-2 whitespace-normal bg-secondary/80 border border-border/60">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  {project.link && (
                    <Button variant="outline" size="sm" className="mt-4" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Ver projeto
                      </a>
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
