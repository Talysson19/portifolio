import { NextResponse } from "next/server"

export async function GET() {
  const cvContent = `TALYSSON MOURA
Desenvolvedor de Software | Product Owner

CONTATO
Email: mouratalysson3@gmail.com
Telefone: +55 (35) 98822-4017
Localização: Alfenas - MG
LinkedIn: linkedin.com/in/talysson-moura
GitHub: github.com/Talysson19

RESUMO PROFISSIONAL
Estudante de Ciência da Computação (7º período) com foco em desenvolvimento de software e experiência como Product Owner em instituição financeira. Atuo na definição de requisitos, priorização de backlog e alinhamento entre áreas, com forte entendimento do negócio. Possuo experiência em desenvolvimento web, backend com PHP e Node.js, e bancos de dados relacionais (Postgres, SQL Server, MySQL).

FORMAÇÃO ACADÊMICA
Bacharelado em Ciência da Computação - UNIFENAS - Alfenas/MG
(7º período - Início: Jan/2022 - Cursando)

Ensino Médio Completo - Escola Estadual Doutor Emílio Silveira - Alfenas/MG

CURSOS E CAPACITAÇÃO
• Desenvolvedor Front-End - OneBitCode (2024)
• Curso de Backend em C# - em andamento
• Cursos e treinamentos em PHP e PostgreSQL - em andamento
• Capacitação em práticas de produto e Kanban; uso de Azure DevOps para gestão e pipelines

HABILIDADES TÉCNICAS

Programação:
• PHP, Java, C#, C++, C, JavaScript, TypeScript
• React, Next.js, Node.js
• HTML, CSS, Tailwind CSS

Banco de Dados e Backend:
• Postgres, SQL Server, MySQL, Neo4j
• Modelagem de dados, otimização de consultas e integração entre serviços

Ferramentas e Metodologias:
• Azure DevOps, Git, GitHub
• Scrum, Kanban, atuação como Product Owner
• Testes Unitários e de Integração

Soft Skills:
• Comunicação, Organização, Liderança, Trabalho em equipe

EXPERIÊNCIA PROFISSIONAL
Product Owner — Instituição Financeira
• Atuação na definição de roadmap e priorização de funcionalidades.
• Alinhamento entre times técnicos e áreas de negócio, coleta de requisitos e acompanhamento de entregas.
• Uso de Kanban e Azure DevOps para planejamento, acompanhamento de backlog e pipelines de CI/CD.

PROJETOS DESTACADOS

Desenvolvimento de Software:
• Sistema de Amigo Oculto - Aplicação para sorteio e gerenciamento de amigo oculto (PHP, Postgres, JavaScript)
• Website F1 - Plataforma informativa sobre Fórmula 1
• Website Whale - Site institucional responsivo
• Sistema de Gerenciamento de Tarefas - Aplicação web completa
• Sistema de Controle de Vacinas - Sistema de gestão de saúde

Outros projetos e experimentos: diversos trabalhos acadêmicos e pessoais focados em desenvolvimento de software, integrações e automação.

DESTAQUES PESSOAIS
Sou proativo e estou em constante busca por aprimoramento técnico e de produto. Tenho experiência prática em projetos de desenvolvimento e atuação em produtos voltados ao setor financeiro, com foco em entregar valor ao negócio por meio de software bem projetado e processos eficientes.
`

  return new NextResponse(cvContent, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="CV-TalyssonMoura.txt"',
    },
  })
}
