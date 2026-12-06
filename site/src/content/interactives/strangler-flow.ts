// Copy for the animated strangler fig diagram (src/components/article/StranglerFlow.tsx).

export const stranglerFlow = {
  ariaLabel: "Diagrama animado: uma fachada na frente do legado passa a mandar uma funcionalidade de cada vez para o sistema novo, até o legado poder ser desligado",
  again: "Repetir",
  columns: [
    {
      label: "Quem usa",
      nodes: [{ id: "app", name: "App e parceiros", detail: "chamam o mesmo endereço" }],
    },
    {
      label: "Fachada",
      nodes: [{ id: "router", name: "Roteador", detail: "decide quem atende cada rota" }],
    },
    {
      label: "Sistemas",
      nodes: [
        { id: "legacy", name: "Legado", detail: "faz tudo hoje" },
        { id: "new", name: "Sistema novo", detail: "construído pela jornada nova" },
      ],
    },
    {
      label: "Dados",
      nodes: [
        { id: "dblegacy", name: "Banco do legado", detail: "os dados de hoje", db: true },
        { id: "dbnew", name: "Banco novo", detail: "só das fatias novas", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "before", label: "Antes: tudo no legado" },
    { id: "parallel", label: "Em paralelo: comparar" },
    { id: "slice", label: "Primeira virada" },
    { id: "rollback", label: "O novo falhou" },
    { id: "sync", label: "Dado em dois lugares" },
    { id: "off", label: "Desligar o legado" },
  ],
  tags: {
    notyet: "ainda não existe",
    same: "998 de 1000 iguais",
    diff: "2 diferenças",
    shadow: "só compara",
    facade: "só repassa",
    slice: "clientes → novo",
    back: "clientes → legado",
    down: "erro",
    sync: "precisa sincronizar",
    all: "tudo → novo",
    off: "desligado",
    archived: "arquivado",
  },
  messages: {
    before: [
      "Primeiro passo: colocar uma fachada na frente do legado. Por enquanto, ela só repassa.",
      "Clientes, pedidos e relatórios continuam indo para o legado. Ninguém percebe a troca.",
      "Agora existe um ponto único onde dá para mudar o caminho de cada rota.",
    ],
    parallel: [
      "O sistema novo foi construído a partir da jornada inteira. Antes de virar, ele roda em paralelo.",
      "A fachada manda a mesma chamada para os dois. O cliente recebe a resposta do legado.",
      "As respostas são comparadas. 998 de 1000 batem.",
      "As 2 diferenças são regras que ninguém tinha documentado. Corrija no novo, e só então vire.",
    ],
    slice: [
      "Comparação limpa: a jornada de clientes vira para o sistema novo.",
      "O roteador manda /clientes para o novo, com banco próprio.",
      "/pedidos continua no legado. O app chama o mesmo endereço e não percebe nada.",
    ],
    rollback: [
      "O sistema novo começa a dar erro em /clientes.",
      "Voltar é mudar uma regra no roteador, não fazer um deploy de emergência.",
      "/clientes volta para o legado enquanto o time corrige. O cliente nem soube.",
    ],
    sync: [
      "O cliente foi cadastrado no sistema novo.",
      "Mas os relatórios ainda leem o banco do legado. Alguém precisa copiar o dado para lá.",
      "Cada sincronização é um ponto novo de falha. Por isso cada fatia precisa de data para deixar de existir no legado.",
    ],
    off: [
      "Todas as rotas já foram para o sistema novo, fatia por fatia.",
      "O legado não recebe mais nada. Na data marcada, ele é desligado.",
      "O banco antigo vira arquivo para consulta. O estrangulamento acabou: só existe um sistema.",
    ],
  },
  note: "Simulação ilustrativa. A fachada pode ser um API gateway, um proxy ou o próprio BFF.",
} as const;
