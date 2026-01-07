import { GraduationCap, Code2, Database, BarChart3, LineChart, Users, TestTube } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Sobre Mim</h2>

          <div className="space-y-6 mb-16">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Sou estudante de Ciência da Computação (7º período) com foco em desenvolvimento de software.
              Tenho experiência em desenvolvimento full-stack, integração com bancos de dados e atuação como
              Product Owner em uma instituição financeira, o que me trouxe forte entendimento de negócio,
              priorização de backlog e comunicação com stakeholders.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Tecnologias e ferramentas: PHP, Node.js, JavaScript, TypeScript, React, Next.js. Bancos de dados:
              Postgres, SQL Server e MySQL. DevOps: Azure DevOps (pipelines e gestão de backlog). Metodologias:
              Kanban e práticas ágeis.
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Formação & Experiência</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Ciência da Computação</CardTitle>
                      <p className="text-sm text-muted-foreground">UNIFENAS - Alfenas, MG</p>
                      <p className="text-sm text-muted-foreground">2023 - Cursando (7º período)</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Formação em algoritmos, estrutura de dados e engenharia de software. Experiência em projetos
                    acadêmicos e aplicações web.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Code2 className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Product Owner (Financeiro)</CardTitle>
                      <p className="text-sm text-muted-foreground">Experiência prática</p>
                      <p className="text-sm text-muted-foreground">Priorização, refinamento e alinhamento de times</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Atuação integrando visão de negócio e entregas técnicas, com foco em valor ao usuário e evolução
                    incremental do produto.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Habilidades Técnicas</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <Code2 className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Desenvolvimento Web</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    React, Next.js, TypeScript, Node.js, HTML e CSS para construção de interfaces e aplicações
                    escaláveis.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <Database className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Banco de Dados</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Projetos com Postgres, modelagem relacional e otimização de consultas para aplicações reais.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Back-end</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Desenvolvimento backend com PHP e Node.js, APIs REST, autenticação e integrações com bancos
                    relacionais.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <LineChart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">DevOps & Ferramentas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Azure DevOps para CI/CD e gestão de backlog; experiência com Kanban e práticas ágeis.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Produto & Metodologias</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Experiência como Product Owner, priorização de backlog, refinamento de histórias e alinhamento
                    com stakeholders.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <TestTube className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Qualidade & Testes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Testes unitários e de integração para manter a qualidade do código e reduzir regressões.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}