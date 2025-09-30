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
              Sou um estudante de Ciência da Computação (6º período) com um forte perfil técnico e paixão por transformar dados em insights e ideias em soluções de software. 

Tenho experiência acadêmica em linguagens como C, C++, C#, Java e JavaScript, além de conhecimento em tecnologias web (HTML, CSS, React) e bancos de dados (SQL Server, MySQL e Neo4j). 
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Minhas habilidades se estendem à Análise de Dados e Business Intelligence (BI), com domínio de ferramentas como Power BI, Excel Avançado, SQL e Python básico. 


Possuo um perfil proativo, com experiência em projetos acadêmicos, e valorizo o trabalho em equipe e a comunicação eficaz. Meu objetivo é aplicar meu conhecimento para desenvolver soluções eficientes e gerar insights estratégicos, especialmente nos mercados financeiro e tecnológico.
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Formação</h3>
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
                      <p className="text-sm text-muted-foreground">2023 - Cursando (6º período)</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Formação sólida em algoritmos e estruturas de dados. Possuo conhecimento em programação orientada a
                    objetos (POO) e experiência em backend, frontend, banco de dados e introdução à inteligência
                    artificial.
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
                      <CardTitle className="text-xl mb-2">Desenvolvedor Front-End</CardTitle>
                      <p className="text-sm text-muted-foreground">OneBitCode</p>
                      <p className="text-sm text-muted-foreground">2023</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Especialização em tecnologias web modernas e melhores práticas de desenvolvimento.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Habilidades Técnicas</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <Code2 className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Desenvolvimento Web</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    React, Next.js, TypeScript, Node.js, HTML, CSS e tecnologias modernas para criar aplicações robustas
                    e escaláveis.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <Database className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Banco de Dados</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Experiência com bancos relacionais e não relacionais como SQL Server, MySQL e Neo4j para
                    armazenamento eficiente.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Análise de Dados</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Modelagem e Limpeza de Dados, Python (Pandas, NumPy) e SQL para análise e manipulação de grandes
                    volumes de dados.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <LineChart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Ferramentas de BI</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Power BI, Tableau e Google Looker Studio para criação de dashboards interativos e visualização de
                    dados.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Metodologias Ágeis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Experiência com Scrum e Kanban para trabalho em equipe e gestão de projetos em ambientes dinâmicos.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-3">
                    <TestTube className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Testes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Criação de testes unitários e testes de integração para garantir qualidade e confiabilidade do
                    código.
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
