// Copy for the animated BFF diagram (src/components/article/BffFlow.tsx).
// {n}, {hit} and {miss} are filled in by the component while the scenario runs.

export const bffFlow = {
  ariaLabel: "Diagrama animado: cliente, BFF, microsserviços e dados",
  again: "Repetir",
  columns: [
    {
      label: "Clientes",
      nodes: [
        { id: "mobile", name: "Mobile", detail: "HTTP/3, payload enxuto" },
        { id: "web", name: "Web", detail: "HTTP/2, dashboard rico" },
      ],
    },
    {
      label: "Gateway",
      nodes: [{ id: "bff", name: "API Gateway e BFF", detail: "JWT, fan-out, merge JSON" }],
    },
    {
      label: "Microsserviços",
      nodes: [
        { id: "auth", name: "Auth", detail: "Perfil, gRPC" },
        { id: "catalog", name: "Catálogo", detail: "Vitrine, REST" },
        { id: "orders", name: "Pedidos", detail: "Carrinho, gRPC" },
        { id: "payments", name: "Payments", detail: "POST crítico" },
      ],
    },
    {
      label: "Dados",
      nodes: [
        { id: "redis", name: "Redis", detail: "Cache, menos de 2 ms", db: true },
        { id: "pg", name: "PostgreSQL", detail: "ACID", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "home", label: "GET /home (mobile)" },
    { id: "checkout", label: "POST /checkout (web)" },
    { id: "down", label: "Catálogo caiu" },
    { id: "slow", label: "Payments lento" },
    { id: "peak", label: "Pico de tráfego" },
  ],
  tags: { down: "503", slow: "lento", timeout: "timeout", circuit: "circuit aberto" },
  messages: {
    home: [
      "O app manda uma única chamada GET /home, com o JWT no cabeçalho.",
      "O BFF dispara três chamadas ao mesmo tempo (fan-out).",
      "O BFF corta o que a tela pequena não usa e monta um JSON só.",
      "Uma ida e volta pela rede móvel, em vez de três.",
    ],
    checkout: [
      "A web manda POST /checkout com uma chave de idempotência.",
      "Se o mesmo pedido chegar de novo, a chave impede cobrança duplicada.",
      "Passo 1: confirma a sessão.",
      "Passo 2: reserva os itens e grava o pedido.",
      "Passo 3: cobra o cartão.",
      "Tudo confirmado: a web recebe um recibo consolidado.",
    ],
    down: [
      "O catálogo está fora do ar. O app pede a home mesmo assim.",
      "Fan-out normal: uma das três chamadas vai falhar.",
      "O BFF descarta a vitrine e entrega perfil e carrinho.",
      "A tela abre sem as recomendações. Nada quebra para o usuário.",
    ],
    slow: [
      "Checkout normal até chegar no pagamento.",
      "Payments não responde. O BFF espera no máximo 3 s: faltam {n} s.",
      "Timeout estourado. O circuit breaker abre e as próximas chamadas nem chegam ao Payments.",
      "A web recebe uma mensagem amigável e padronizada, sem lidar com timeout nenhum.",
    ],
    peak: [
      "Rajada de 10 pedidos de vitrine ao mesmo tempo.",
      "Redis respondeu {hit}, PostgreSQL respondeu {miss}.",
      "O cache segurou {hit} de 10 leituras. Só {miss} chegaram ao banco.",
    ],
  },
  note: "Tempos e a proporção de 8 em 10 no cache são ilustrativos.",
} as const;
