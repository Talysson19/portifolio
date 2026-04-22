import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2 } from "lucide-react"

const softwareProjects = [
  {
    title: "Site de Fórmula 1",
    description:
      "Aplicação web completa para acompanhar estatísticas da Fórmula 1, com dados em tempo real de corridas, pilotos e construtores. Interface moderna e responsiva.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
  },
  {
    title: "Sistema de Amigo Oculto",
    description:
      "Aplicação web para sorteio e gerenciamento de amigo oculto, com cadastro, sorteio automático, envio de convites e regras personalizáveis.",
    technologies: ["PHP", "Postgres", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Website Institucional",
    description:
      "Website responsivo com foco em apresentação institucional e conteúdo, desenvolvido com boas práticas de acessibilidade.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Sistema de Gerenciamento de Tarefas",
    description:
      "Aplicação para organização pessoal com funcionalidades completas de CRUD para tarefas, filtros e categorização.",
    technologies: ["React", "TypeScript", "PHP", "Laravel", "MySQL"],
  },
  {
    title: "Atualização layout modulo simpático oratória para unifenas",
    description:
      "Aplicação do modulo de oratória do curso de direito da unifenas",
    technologies: ["React", "TypeScript", "Node.js", "API do gemini"],
  },
  {
    title: "Sistema de Quizz para igreja",
    description:
      "Este projeto é uma API robusta desenvolvida em Laravel 11, focada em gerenciar o aprendizado de jovens em paróquias através de quizzes, ranking e certificação automatizada.",
    technologies: ["React", "TypeScript", "PHP", "Laravel", "MySQL"],
  },
]

export function ProjectsSection() {
  return (
    <section id="projetos" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">Meus Projetos</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            Uma seleção dos meus trabalhos em desenvolvimento de software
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
                        <Badge key={techIndex} variant="secondary">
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
