// Copy for the animated saga diagram (src/components/article/SagaFlow.tsx).

export const sagaFlow = {
  ariaLabel: "Diagrama animado: o serviço de pedidos coordena uma saga entre estoque, pagamento e entrega e, quando um passo falha, desfaz os anteriores com compensações",
  again: "Repetir",
  columns: [
    {
      label: "Você",
      nodes: [{ id: "app", name: "App", detail: "finaliza a compra" }],
    },
    {
      label: "Quem coordena",
      nodes: [{ id: "orders", name: "Pedidos", detail: "guarda o estado da saga" }],
    },
    {
      label: "Fila",
      nodes: [{ id: "queue", name: "Fila de eventos", detail: "leva os avisos", db: true }],
    },
    {
      label: "Cada serviço, com seu banco",
      nodes: [
        { id: "stock", name: "Estoque", detail: "reserva / libera" },
        { id: "payment", name: "Pagamento", detail: "cobra / estorna" },
        { id: "shipping", name: "Entrega", detail: "agenda / cancela" },
      ],
    },
  ],
  scenarios: [
    { id: "nosaga", label: "Sem saga: pagamento recusado" },
    { id: "happy", label: "Tudo certo" },
    { id: "payfail", label: "Pagamento recusado" },
    { id: "shipfail", label: "Entrega falhou" },
    { id: "choreo", label: "Coreografia: sem coordenador" },
  ],
  tags: {
    unused: "não usada",
    reserved: "reservado",
    released: "liberado",
    charged: "cobrado",
    refunded: "estornado",
    refused: "recusado",
    scheduled: "agendada",
    failed: "sem transportadora",
    stuck: "preso, sem dono",
    publishes: "só publica",
    confirmed: "confirmado",
    cancelled: "cancelado",
  },
  messages: {
    nosaga: [
      "Cada serviço tem o seu banco. Não existe um BEGIN/COMMIT que valha para os três.",
      "Pedidos reserva o item no estoque. Deu certo e já foi gravado lá.",
      "O pagamento recusa o cartão.",
      "O pedido falha, mas ninguém avisa o estoque. O item fica reservado para sempre e some da vitrine.",
    ],
    happy: [
      "Pedidos abre a saga e guarda em que passo ela está.",
      "Passo 1: reservar o item. O estoque confirma.",
      "Passo 2: cobrar. O pagamento confirma.",
      "Passo 3: agendar a entrega. Confirmado.",
      "Três transações locais, uma em cada banco. Juntas, fazem um pedido completo.",
    ],
    payfail: [
      "Passo 1: o estoque reserva o item.",
      "Passo 2: o pagamento recusa o cartão.",
      "Pedidos sabe o que já foi feito e dispara a compensação: liberar a reserva.",
      "O item volta para a vitrine e o pedido fica cancelado. Nada ficou pela metade.",
    ],
    shipfail: [
      "Estoque reservou e o pagamento cobrou.",
      "A entrega falha: não há transportadora para o CEP.",
      "As compensações rodam de trás para frente: primeiro estorna o pagamento...",
      "...depois libera o estoque. O cliente recebe o dinheiro de volta e um aviso claro.",
    ],
    choreo: [
      "Sem coordenador: Pedidos só publica \"pedido criado\" e cada serviço sabe o próximo passo.",
      "O estoque reage, reserva e publica \"estoque reservado\".",
      "O pagamento escuta, recusa e publica \"pagamento recusado\".",
      "O estoque escuta a recusa e libera sozinho. Funciona, mas o fluxo fica espalhado: com muitos passos, fica difícil saber onde a saga parou.",
    ],
  },
  note: "Simulação ilustrativa. Na vida real, cada passo e cada compensação também precisam ser idempotentes.",
} as const;
