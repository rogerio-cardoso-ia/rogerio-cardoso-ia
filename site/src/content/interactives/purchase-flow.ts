// Copy for the animated "one click" diagram on /ecossistema (src/components/article/PurchaseFlow.tsx).
// {n}, {a} and {b} are filled in by the component while the scenario runs.

export const purchaseFlow = {
  ariaLabel: "Diagrama animado: um clique em Finalizar compra atravessando CDN, load balancer, pods do BFF, serviços, banco e fila de eventos",
  again: "Repetir",
  columns: [
    {
      label: "Você",
      nodes: [
        { id: "app", name: "App", detail: "toca em Finalizar" },
        { id: "web", name: "Site", detail: "clica em Finalizar" },
      ],
    },
    {
      label: "Entrada",
      nodes: [
        { id: "cdn", name: "DNS e CDN", detail: "acha o endereço" },
        { id: "lb", name: "Load balancer", detail: "escolhe um pod" },
      ],
    },
    {
      label: "BFF em pods",
      nodes: [
        { id: "bff1", name: "BFF · pod 1", detail: "container da imagem" },
        { id: "bff2", name: "BFF · pod 2", detail: "cópia igual" },
      ],
    },
    {
      label: "Serviços",
      nodes: [
        { id: "auth", name: "Login", detail: "confere o token" },
        { id: "orders", name: "Pedidos", detail: "grava o pedido" },
        { id: "payments", name: "Pagamentos", detail: "cobra o cartão" },
      ],
    },
    {
      label: "Dados",
      nodes: [
        { id: "pg", name: "Banco", detail: "guarda o pedido", db: true },
        { id: "queue", name: "Fila de eventos", detail: "avisa estoque e e-mail", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "ok", label: "Compra deu certo" },
    { id: "expired", label: "Login expirou" },
    { id: "down", label: "Um pod caiu" },
    { id: "slow", label: "Pagamento lento" },
    { id: "peak", label: "Black Friday" },
  ],
  tags: { expired: "expirado", down: "caiu", out: "fora da lista", slow: "lento", timeout: "timeout", event: "pedido criado", waiting: "aguardando" },
  messages: {
    ok: [
      "Você toca em Finalizar compra. O app manda um POST /pedidos.",
      "O DNS acha o endereço e a CDN entrega o que é fixo (imagens, CSS). O pedido segue para o load balancer.",
      "O load balancer escolhe um pod pronto do BFF.",
      "Primeiro, quem é você? O serviço de login confere o token (JWT).",
      "Pedidos grava o pedido no banco.",
      "Pagamentos cobra o cartão.",
      "Pedidos publica o evento \"pedido criado\" na fila. Estoque e e-mail reagem depois, sem você esperar.",
      "O BFF junta tudo numa resposta só, do tamanho da tela.",
      "Pedido confirmado na tela. Uma ida e uma volta, oito peças trabalhando.",
    ],
    expired: [
      "Você ficou um tempão no carrinho e só agora tocou em Finalizar.",
      "O login responde 401: o token venceu.",
      "O BFF não chama mais ninguém e devolve o 401 na hora.",
      "O app pede o login de novo e mantém o carrinho. Nada foi cobrado.",
    ],
    down: [
      "O pod 1 do BFF caiu: faltou memória ou o servidor parou.",
      "O health check falha e o load balancer tira o pod 1 da lista.",
      "O pedido vai para o pod 2, que é uma cópia da mesma imagem.",
      "Compra confirmada. Você nem percebeu que um pod caiu.",
    ],
    slow: [
      "Tudo normal até o pagamento.",
      "Pagamentos não responde. O BFF espera no máximo 3 s: faltam {n} s.",
      "Tempo esgotado. Em vez de travar a tela, o pedido fica aguardando pagamento.",
      "A fila guarda o pedido e tenta cobrar de novo em segundo plano.",
      "Você recebe: pedido recebido, a confirmação do pagamento chega por e-mail.",
    ],
    peak: [
      "Black Friday: 10 compras quase ao mesmo tempo.",
      "Pod 1 atendeu {a}, pod 2 atendeu {b}. A fila recebeu {e} eventos.",
      "Os dois pods dividiram a carga e a fila segurou os avisos. O estoque processa no ritmo dele.",
    ],
  },
  note: "Simulação ilustrativa. Tempos e caminhos mudam de sistema para sistema; a ordem das peças é a que importa.",
} as const;
