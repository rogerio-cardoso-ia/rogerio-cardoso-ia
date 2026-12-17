// Copy for the animated events and messaging diagram (src/components/article/EventFlow.tsx).
// {n} and {s} are filled in by the component while the scenario runs.

export const eventFlow = {
  ariaLabel: "Diagrama animado: o serviço de pedidos publica um evento numa fila e estoque, e-mail e nota fiscal reagem cada um no seu ritmo",
  again: "Repetir",
  columns: [
    {
      label: "Você",
      nodes: [{ id: "app", name: "App", detail: "finaliza a compra" }],
    },
    {
      label: "Quem avisa",
      nodes: [{ id: "orders", name: "Pedidos", detail: "grava e publica" }],
    },
    {
      label: "Fila",
      nodes: [{ id: "queue", name: "Fila de eventos", detail: "guarda e entrega", db: true }],
    },
    {
      label: "Quem reage",
      nodes: [
        { id: "stock", name: "Estoque", detail: "separa os itens" },
        { id: "email", name: "E-mail", detail: "manda a confirmação" },
        { id: "invoice", name: "Nota fiscal", detail: "emite a nota" },
        { id: "loyalty", name: "Fidelidade", detail: "dá os pontos" },
      ],
    },
  ],
  scenarios: [
    { id: "sync", label: "Sem fila: chamando um por um" },
    { id: "events", label: "Com eventos" },
    { id: "down", label: "E-mail caiu" },
    { id: "dup", label: "Mensagem repetida" },
    { id: "new", label: "Chegou um novo interessado" },
  ],
  tags: { unused: "sem fila", none: "ainda não existe", down: "fora do ar", back: "voltou", waiting: "{s} na fila", dup: "ignorou repetida", fresh: "novo" },
  messages: {
    sync: [
      "Sem fila: Pedidos chama cada sistema e espera a resposta de um por um.",
      "Estoque respondeu. Você continua esperando: {n} s até agora.",
      "Agora o e-mail. Você ainda espera: {n} s.",
      "E a nota fiscal: {n} s.",
      "Pronto, mas você esperou {n} s, e se um deles cair, a compra inteira falha.",
    ],
    events: [
      "Pedidos grava o pedido e publica um único evento: \"pedido criado\".",
      "Você já recebe a confirmação. Ninguém espera estoque, e-mail ou nota.",
      "A fila entrega o evento para cada interessado, ao mesmo tempo.",
      "Cada um reagiu no seu ritmo. Pedidos nem sabe quem são eles.",
    ],
    down: [
      "O serviço de e-mail caiu. A compra acontece mesmo assim.",
      "Estoque e nota fiscal recebem o evento normalmente.",
      "O evento do e-mail fica guardado na fila, esperando.",
      "O e-mail voltou e pega o que ficou na fila. Nenhuma confirmação se perdeu.",
    ],
    dup: [
      "Filas garantem entregar pelo menos uma vez. Às vezes, entregam duas.",
      "O estoque recebe o mesmo \"pedido criado\" de novo.",
      "Ele confere o id do evento: já processado, então ignora. Nada é separado duas vezes.",
    ],
    new: [
      "O time de fidelidade quer dar pontos a cada compra.",
      "Ele só passa a ouvir o evento \"pedido criado\". Pedidos não muda uma linha.",
      "Novo interessado ligado sem mexer em quem avisa.",
    ],
  },
  note: "Simulação ilustrativa. Tempos de resposta são exemplos.",
} as const;
