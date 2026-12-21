// Copy for the animated BIAN modeling pipeline (src/components/article/BianFlow.tsx).
// Each card can show a small figure (actor): a person, the AI or the linter. The figure moves while that step works.

export const bianFlow = {
  ariaLabel: "Diagrama animado: o engenheiro descreve a solução, a IA consulta o catálogo da BIAN e sugere domínios, o arquiteto escolhe, a IA gera o modelo, o linter valida e o resultado vai para revisão humana",
  again: "Repetir",
  columns: [
    {
      label: "Quem descreve",
      nodes: [{ id: "engineer", name: "Engenheiro", detail: "escreve o desenho de solução", actor: "person" }],
    },
    {
      label: "Entender",
      nodes: [{ id: "ai", name: "IA", detail: "lê o desenho e sugere domínios", actor: "ai" }],
    },
    {
      label: "Padrão de mercado",
      nodes: [
        { id: "catalog", name: "Catálogo BIAN", detail: "release oficial fixa", db: true },
        { id: "architect", name: "Arquiteto", detail: "escolhe o domínio", actor: "person" },
      ],
    },
    {
      label: "Gerar e validar",
      nodes: [
        { id: "gen", name: "IA gera o modelo", detail: "DBML com as regras", actor: "ai" },
        { id: "linter", name: "Linter", detail: "checa as regras", actor: "check" },
        { id: "pr", name: "Revisão e PR", detail: "olho humano no fim", actor: "person" },
      ],
    },
  ],
  scenarios: [
    { id: "happy", label: "Do desenho ao PR" },
    { id: "stuck", label: "Linter barra 3 vezes" },
  ],
  tags: {
    writing: "escrevendo",
    reading: "lendo",
    options: "3 candidatos",
    choosing: "escolhendo",
    chosen: "escolheu 1 (ADR)",
    fixed: "release fixa",
    generating: "gerando",
    checking: "checando",
    fail: "FAIL: {n}",
    pass: "PASS",
    reviewing: "revisando",
    done: "pronto",
    tries: "tentativa {n} de 3",
    decide: "decide o caso",
  },
  messages: {
    happy: [
      "O engenheiro descreve a solução num template curto: problema, entidades, eventos e restrições.",
      "A IA lê o desenho e consulta o catálogo oficial da BIAN, não a própria memória.",
      "A IA leva três domínios candidatos para o arquiteto. Aqui entra gente: ele escolhe um e registra o porquê.",
      "Com o domínio escolhido, o catálogo entrega Control Record, Behavior Qualifiers e BOM.",
      "A IA gera o DBML aplicando as regras físicas: chave, dinheiro, tempo e auditoria.",
      "O linter acha um valor em float. Volta para a IA corrigir.",
      "Segunda versão: o linter aprova.",
      "O modelo validado vai para revisão humana e pull request. Minutos, não dias.",
    ],
    stuck: [
      "Mesmo começo: desenho descrito, domínio escolhido, regras do catálogo na mão.",
      "A IA gera o DBML e o linter barra.",
      "A IA corrige e tenta de novo, até três vezes.",
      "Três falhas seguidas: a máquina para de insistir e a decisão volta para o arquiteto. Nunca se declara aprovado sem o linter.",
    ],
  },
  errors: ["valor em float", "FK entre domínios", "sem currency_code"],
  note: "Simulação ilustrativa. Os nomes de domínio e as regras vêm do catálogo e das convenções de cada engenharia.",
} as const;
