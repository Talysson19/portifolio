import { NextResponse } from "next/server"

export async function GET() {
  const cvContent = `TALYSSON MOURA
Desenvolvedor de Software / Analista de Dados

CONTATO
Email: mouratalysson3@gmail.com
Telefone: +55 (35) 98822-4017
Localização: Alfenas - MG
LinkedIn: linkedin.com/in/talysson-moura
GitHub: github.com/Talysson19

RESUMO PROFISSIONAL
Estudante de Ciência da Computação (6º período) com interesse em desenvolvimento
de software e análise de dados. Atualmente em formação e realizando cursos
complementares para se especializar em ambas as áreas. Possuo conhecimento
básico em SQL Server, Power BI, Excel Avançado e Python para análise de dados, além
de experiência acadêmica em linguagens como Java (breve), C#, C++, C e JavaScript.
Possuo projetos acadêmicos feitos e em desenvolvimento, demonstrando aplicação
prática dos conhecimentos. Sou proativo, com facilidade de aprendizado e
comunicação, e busco aplicar meus conhecimentos técnicos para criar soluções
eficientes, gerar insights e apoiar decisões estratégicas em empresas do setor
tecnológico e financeiro.

FORMAÇÃO ACADÊMICA
Bacharelado em Ciência da Computação - UNIFENAS - Alfenas/MG
(6º período - Início: Jan/2022 - Cursando)

Ensino Médio Completo - Escola Estadual Doutor Emílio Silveira - Alfenas/MG

CURSOS E CAPACITAÇÃO
• Desenvolvedor Front-End - OneBitCode (2024)
• Power BI e Excel Avançado para Análise de Dados - em andamento
• SQL para Análise de Dados - em andamento
• Python para Data Analytics (Pandas, NumPy, Matplotlib) - em andamento
• Curso de Análise de Dados - em andamento
• Curso de Backend em C# - em andamento

HABILIDADES TÉCNICAS

Análise de Dados e BI:
• Power BI, Excel Avançado, SQL, Python (Pandas, NumPy, Matplotlib)
• Modelagem de Dados, Limpeza de Dados
• Google Looker Studio, Tableau

Programação:
• Java, C#, C++, C, JavaScript, TypeScript
• React, Next.js, Node.js
• HTML, CSS, Tailwind CSS

Banco de Dados:
• SQL Server, MySQL, Neo4j

Metodologias e Práticas:
• Scrum, Kanban
• Testes Unitários, Testes de Integração
• Git, GitHub

Soft Skills:
• Comunicação, Organização, Liderança, Trabalho em equipe

PROJETOS DESTACADOS

Desenvolvimento de Software:
• Website F1 - Plataforma informativa sobre Fórmula 1
• Website Whale - Site institucional responsivo
• Sistema de Gerenciamento de Tarefas - Aplicação web completa
• Sistema de Controle de Vacinas - Sistema de gestão de saúde
• Sistema de Gerenciamento de Hotel - Plataforma de reservas

Análise de Dados:
• Análise de Performance de Ações e ETFs - Dashboard interativo
• Previsão de Preços de Criptomoedas - Modelo preditivo
• Dashboard de Risco de Crédito - Análise de indicadores financeiros

DESTAQUES PESSOAIS
Sou proativo e estou em constante busca por aprimoramento técnico. Possuo
experiência prática em projetos acadêmicos envolvendo programação e bancos de
dados, com projetos feitos e em desenvolvimento. Atualmente, meu foco é construir
uma carreira em desenvolvimento de software e análise de dados, com interesse
especial nos mercados financeiro e tecnológico.
`

  return new NextResponse(cvContent, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="CV-TalyssonMoura.txt"',
    },
  })
}
