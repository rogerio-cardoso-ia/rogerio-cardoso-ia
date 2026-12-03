// Copy for the animated pods x load balancer diagram (src/components/article/PodFlow.tsx).
// {a} and {b} are filled in by the component while the scenario runs.

export const podFlow = {
  ariaLabel: "Diagrama animado: usuários, load balancer, dois pods e dados",
  again: "Repetir",
  columns: [
    {
      label: "Usuários",
      nodes: [
        { id: "app", name: "App", detail: "no celular" },
        { id: "web", name: "Navegador", detail: "no computador" },
      ],
    },
    {
      label: "Na frente",
      nodes: [{ id: "lb", name: "Load balancer", detail: "Só manda para pod pronto" }],
    },
    {
      label: "Pods · mesma API",
      nodes: [
        { id: "pod1", name: "Pod 1", detail: "no servidor A", api: "GET /operacao" },
        { id: "pod2", name: "Pod 2", detail: "no servidor B", api: "GET /operacao" },
      ],
    },
    {
      label: "Fora do pod",
      nodes: [
        { id: "redis", name: "Redis", detail: "Sessão e cache", db: true },
        { id: "pg", name: "Banco", detail: "PostgreSQL", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "one", label: "1 requisição" },
    { id: "many", label: "Várias ao mesmo tempo" },
    { id: "down", label: "Um pod caiu" },
    { id: "single", label: "Só 1 pod" },
    { id: "session", label: "Sessão na memória" },
  ],
  tags: { down: "caiu", none: "não existe", back: "recriado", session: "sessão aqui", out: "fora da lista" },
  messages: {
    one: [
      "O app chama GET /operacao. A requisição chega primeiro no load balancer.",
      "Os dois pods rodam a mesma API. O load balancer escolhe um pronto: o Pod 1.",
      "Com uma requisição só, um pod dá conta. O Pod 2 nem trabalhou.",
    ],
    many: [
      "Chegam 10 requisições quase ao mesmo tempo.",
      "Pod 1 atendeu {a}, Pod 2 atendeu {b}.",
      "Cada pod fez metade do trabalho. Ninguém ficou na fila de um caixa só.",
    ],
    down: [
      "Tudo normal: as requisições se dividem entre os dois pods.",
      "O Pod 1 caiu: faltou memória ou o servidor A parou.",
      "O health check falha e o load balancer tira o Pod 1 da lista.",
      "Tudo vai para o Pod 2. O usuário nem percebe.",
      "Enquanto isso, o Kubernetes recria o Pod 1. Os dois voltam a dividir a carga.",
    ],
    single: [
      "Agora só existe um pod. Enquanto ele está de pé, tudo funciona.",
      "O Pod 1 caiu.",
      "O load balancer não tem para onde mandar: sistema fora do ar até o pod voltar.",
    ],
    session: [
      "Errado: o usuário faz login e o Pod 1 guarda a sessão na própria memória.",
      "O Pod 1 caiu e levou a sessão junto.",
      "A próxima requisição vai para o Pod 2, que não sabe quem é o usuário: login de novo.",
      "Certo: mesma cena, com a sessão guardada no Redis, fora do pod.",
      "O Pod 1 caiu de novo.",
      "O Pod 2 busca a sessão no Redis. O usuário continua logado.",
    ],
  },
  note: "Simulação ilustrativa. Na vida real o load balancer usa regras como revezamento (round robin) ou menos conexões.",
} as const;
