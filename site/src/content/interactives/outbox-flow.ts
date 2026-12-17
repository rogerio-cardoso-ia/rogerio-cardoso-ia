// Copy for the animated outbox diagram (src/components/article/OutboxFlow.tsx).
// {n} is filled in by the component while the scenario runs.

export const outboxFlow = {
  ariaLabel: "Diagrama animado: o serviço de pedidos grava o pedido e o evento na mesma transação, e um publicador lê a tabela outbox e entrega o evento na fila",
  again: "Repetir",
  columns: [
    {
      label: "Serviço",
      nodes: [{ id: "orders", name: "Pedidos", detail: "recebe a compra" }],
    },
    {
      label: "Mesmo banco",
      nodes: [
        { id: "table", name: "Tabela pedidos", detail: "o dado do negócio", db: true },
        { id: "outbox", name: "Tabela outbox", detail: "eventos a publicar", db: true },
      ],
    },
    {
      label: "Entrega do aviso",
      nodes: [
        { id: "relay", name: "Publicador", detail: "lê a outbox e publica" },
        { id: "queue", name: "Fila de eventos", detail: "guarda e entrega", db: true },
      ],
    },
    {
      label: "Quem reage",
      nodes: [{ id: "stock", name: "Estoque", detail: "separa os itens" }],
    },
  ],
  scenarios: [
    { id: "crash", label: "Sem outbox: caiu no meio" },
    { id: "ghost", label: "Sem outbox: evento fantasma" },
    { id: "outbox", label: "Com outbox" },
    { id: "relaydown", label: "Publicador caiu" },
    { id: "dup", label: "Publicou duas vezes" },
  ],
  tags: {
    unused: "não usada",
    unusedM: "não usado",
    saved: "gravado",
    rolledback: "desfeito",
    down: "caiu",
    back: "voltou",
    neverknew: "nunca soube",
    phantom: "separou à toa",
    pending: "{n} pendente(s)",
    sent: "enviado",
    tx: "1 transação",
    dup: "ignorou repetido",
  },
  messages: {
    crash: [
      "Sem outbox, Pedidos faz duas coisas separadas: grava no banco e depois publica na fila.",
      "O pedido foi gravado.",
      "O serviço caiu antes de publicar. O evento se perdeu.",
      "O cliente pagou, o pedido existe, e o estoque nunca soube. Ninguém separa o item.",
    ],
    ghost: [
      "Invertendo a ordem: Pedidos publica primeiro e grava depois.",
      "O estoque já recebeu \"pedido criado\" e separou o item.",
      "A gravação no banco falha e o pedido é desfeito.",
      "O estoque separou um item de um pedido que não existe. Trocar a ordem só troca o problema.",
    ],
    outbox: [
      "Com outbox, o pedido e o evento são gravados juntos, numa transação só do mesmo banco.",
      "Ou os dois ficam gravados, ou nenhum. Não existe meio-termo.",
      "O publicador lê a outbox e entrega o evento na fila.",
      "Marca a linha como enviada. O estoque reage. Nenhum aviso perdido, nenhum fantasma.",
    ],
    relaydown: [
      "O publicador está fora do ar. As compras continuam: o evento fica gravado na outbox.",
      "Mais pedidos chegam. A outbox acumula: {n} pendente(s).",
      "O publicador volta e entrega tudo o que ficou guardado, na ordem.",
      "Atrasou, mas nada se perdeu. É consistência eventual com garantia.",
    ],
    dup: [
      "O publicador entrega o evento na fila.",
      "Ele cai antes de marcar a linha como enviada.",
      "Quando volta, vê a linha pendente e publica de novo.",
      "O estoque confere o id do evento: já processado, ignora. Outbox entrega pelo menos uma vez, por isso o consumidor precisa ser idempotente.",
    ],
  },
  note: "Simulação ilustrativa. O publicador pode ler a outbox de tempos em tempos (polling) ou pelo log do banco (CDC).",
} as const;
