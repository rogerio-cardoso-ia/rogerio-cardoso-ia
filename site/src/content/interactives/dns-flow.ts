// Copy for the animated DNS and CDN diagram (src/components/article/DnsFlow.tsx).
// {n} is filled in by the component while the scenario runs.

export const dnsFlow = {
  ariaLabel: "Diagrama animado: o navegador pergunta ao DNS o endereço da loja, depois busca a página na CDN mais próxima, que só vai até o servidor quando não tem a cópia",
  again: "Repetir",
  columns: [
    {
      label: "Quem acessa",
      nodes: [
        { id: "sp", name: "Você em SP", detail: "digita loja.com" },
        { id: "pt", name: "Cliente em Lisboa", detail: "mesmo endereço" },
      ],
    },
    {
      label: "DNS",
      nodes: [
        { id: "resolver", name: "Resolver", detail: "do provedor, guarda respostas" },
        { id: "auth", name: "DNS da loja", detail: "a resposta oficial" },
      ],
    },
    {
      label: "CDN",
      nodes: [
        { id: "edgeSp", name: "CDN · São Paulo", detail: "cópias perto de você" },
        { id: "edgePt", name: "CDN · Lisboa", detail: "cópias perto de lá" },
      ],
    },
    {
      label: "Origem",
      nodes: [
        { id: "origin", name: "Servidor", detail: "load balancer e pods" },
        { id: "files", name: "Arquivos", detail: "imagens, CSS, JS", db: true },
      ],
    },
  ],
  scenarios: [
    { id: "first", label: "Primeira visita" },
    { id: "again", label: "Segunda visita" },
    { id: "far", label: "Cliente em Lisboa" },
    { id: "down", label: "Servidor caiu" },
    { id: "ttl", label: "Mudei o servidor (TTL)" },
  ],
  tags: { miss: "não tinha", hit: "já tinha", cached: "guardou cópia", down: "fora do ar", stale: "cópia antiga", old: "IP antigo", fresh: "IP novo", ttl: "TTL {n} s" },
  messages: {
    first: [
      "Você digita loja.com. O navegador não sabe onde isso fica e pergunta ao resolver do seu provedor.",
      "O resolver também não sabe. Ele pergunta ao DNS oficial da loja.",
      "Resposta: o endereço da CDN. O resolver guarda essa resposta por 5 minutos (TTL).",
      "Agora o navegador pede a página à CDN mais perto: São Paulo.",
      "Primeira vez, a CDN não tem cópia. Ela busca no servidor e nos arquivos, e guarda.",
      "Página na tela. Foi o caminho inteiro, porque era a primeira vez.",
    ],
    again: [
      "Você volta na loja. O resolver já tem a resposta guardada.",
      "Imagens e CSS saem direto da CDN, sem ir até o servidor.",
      "Só o que muda a cada pessoa, como o carrinho, vai até o servidor.",
      "Mais rápido, e o servidor trabalhou bem menos.",
    ],
    far: [
      "Um cliente em Lisboa digita o mesmo loja.com.",
      "O DNS responde, e ele cai na CDN de Lisboa, perto dele.",
      "A CDN de Lisboa já tem a cópia das imagens. Nada atravessa o oceano.",
      "Mesmo endereço, cada um atendido pela borda mais próxima.",
    ],
    down: [
      "O servidor caiu. Você abre a loja mesmo assim.",
      "A CDN tenta o servidor e não consegue.",
      "Ela entrega a cópia que tinha guardada da página e das imagens.",
      "A vitrine abre. Só o que depende do servidor, como o carrinho, fica indisponível.",
    ],
    ttl: [
      "Você mudou a loja para um servidor novo e atualizou o DNS oficial.",
      "Mas o resolver ainda guarda a resposta antiga: faltam {n} s de TTL.",
      "O TTL venceu. O resolver pergunta de novo e recebe o endereço novo.",
      "Por isso, antes de uma migração, baixe o TTL com antecedência.",
    ],
  },
  note: "Simulação ilustrativa. TTL e tempos de resposta são exemplos.",
} as const;
