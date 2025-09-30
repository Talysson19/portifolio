import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, BarChart3 } from "lucide-react"

const softwareProjects = [
  {
    title: "Site de Fórmula 1",
    description:
      "Aplicação web completa para acompanhar estatísticas da Fórmula 1, com dados em tempo real de corridas, pilotos e construtores. Interface moderna e responsiva com design profissional.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
  },
  {
    title: "Site de Baleia",
    description:
      "Website informativo sobre conservação marinha e proteção de baleias, com design responsivo e foco na conscientização ambiental. Interface limpa e educativa.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
  },
  {
    title: "Sistema de Gerenciamento de Tarefas",
    description:
      "Aplicação para organização pessoal com funcionalidades completas de CRUD para tarefas. Interface intuitiva com recursos de filtros e categorização.",
    technologies: ["React", "C#", ".NET", "SQL Server"],
  },
  {
    title: "Sistema de Vacinas",
    description:
      "O VacinesNet é um sistema web desenvolvido para gerenciar o histórico de vacinação de usuários. A aplicação permite que a pessoa faça seu cadastro, gerencie as vacinas pendentes, marque-as como tomadas e consulte todo o seu histórico de imunização de forma simples e segura.",
    technologies: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
  },
  {
    title: "Sistema de Hotel",
    description:
      "Projeto acadêmico para gerenciamento de hotel, incluindo reservas, check-in/out e controle de quartos. Construído para demonstrar habilidades em desenvolvimento backend e integração de banco de dados.",
    technologies: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
  },
]

const dataProjects = [
  {
    title: "Análise de Desempenho de Ações e ETFs",
    description:
      "Análise de dados financeiros históricos para identificar tendências, volatilidade e correlações entre diferentes ativos (ações e ETFs). O projeto inclui a criação de dashboards interativos para visualizar o retorno sobre o investimento (ROI), risco e métricas de desempenho.",
    technologies: ["Python", "Pandas", "Matplotlib", "Jupyter Notebook", "SQL"],
  },
  {
    title: "Previsão de Preços de Criptomoedas",
    description:
      "Utilização de modelos de Machine Learning para prever o comportamento de preços de criptomoedas com base em dados de mercado em tempo real. O objetivo é criar um modelo preditivo que auxilie em decisões de investimento.",
    technologies: ["Python", "Scikit-learn", "TensorFlow", "Anaconda", "SQL"],
  },
  {
    title: "Dashboard de Risco de Crédito",
    description:
      "Criação de um painel de Business Intelligence para avaliar o risco de crédito em um portfólio de clientes. O dashboard utiliza dados de transações e histórico de pagamentos para gerar insights sobre a saúde financeira dos clientes e auxiliar na tomada de decisões estratégicas.",
    technologies: ["Power BI", "SQL Server", "Excel Avançado"],
  },
]

export function ProjectsSection() {
  return (
    <section id="projetos" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">Meus Projetos</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            Uma seleção dos meus trabalhos em desenvolvimento de software e análise de dados
          </p>

          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-gray-800 rounded-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">Desenvolvimento de Software</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {softwareProjects.map((project, index) => (
                <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-gray-800 rounded-lg">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">Análise de Dados</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dataProjects.map((project, index) => (
                <Card key={index} className="bg-card border-border hover:border-accent/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}