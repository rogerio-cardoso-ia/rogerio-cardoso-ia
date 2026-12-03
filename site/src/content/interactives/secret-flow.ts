// Copy for the animated secrets vault diagram (src/components/article/SecretFlow.tsx).

export const secretFlow = {
  ariaLabel: "Diagrama animado: código no Git, esteira, cofre de senhas, cluster Kubernetes e pod",
  again: "Repetir",
  columns: [
    {
      label: "No Git",
      nodes: [
        { id: "code", name: "application.yml", detail: "Só o nome da senha", api: "${DB_PASSWORD}" },
        { id: "manifest", name: "deployment.yml", detail: "Aponta para o Secret", api: "secretKeyRef" },
      ],
    },
    {
      label: "Fora do cluster",
      nodes: [
        { id: "pipe", name: "Esteira CI/CD", detail: "Sobe a versão" },
        { id: "vault", name: "Cofre de senhas", detail: "O valor de verdade", db: true },
      ],
    },
    {
      label: "No cluster",
      nodes: [
        { id: "eso", name: "External Secrets", detail: "Busca no cofre" },
        { id: "secret", name: "Secret do K8s", detail: "Guarda o valor" },
      ],
    },
    {
      label: "Rodando",
      nodes: [{ id: "pod", name: "Pod", detail: "Java com Spring", api: "DB_PASSWORD" }],
    },
  ],
  scenarios: [
    { id: "right", label: "Do jeito certo" },
    { id: "pipeline", label: "Esteira escreve no yml" },
    { id: "code", label: "Senha no código" },
    { id: "rotate", label: "Trocar a senha" },
  ],
  tags: {
    clean: "sem senha",
    value: "valor aqui",
    ready: "senha na variável",
    leakYml: "senha no yml",
    leakLog: "senha no log",
    leakGit: "senha no Git",
    newPass: "senha nova",
    updated: "atualizado",
    restarted: "reiniciou",
  },
  messages: {
    right: [
      "No Git só existe o nome: ${DB_PASSWORD}. Nenhuma senha no código.",
      "A esteira sobe a versão. O deployment.yml só diz: a senha está no Secret app-secrets.",
      "Dentro do cluster, o External Secrets busca a senha no cofre.",
      "Ele grava o valor no Secret do Kubernetes.",
      "O pod sobe com DB_PASSWORD como variável de ambiente e o Spring troca o ${...} pelo valor. A senha nunca passou pelo Git nem pela esteira.",
    ],
    pipeline: [
      "No Git continua só o nome. Até aqui, tudo certo.",
      "A esteira busca a senha no cofre e escreve o valor direto no yml final.",
      "O deploy funciona: o pod sobe com a senha.",
      "Mas a senha virou texto puro no arquivo gerado: aparece em log, em artefato guardado e para quem vê o deploy.",
    ],
    code: [
      "Errado: alguém escreveu a senha direto no application.yml.",
      "Ela vai para o Git e fica no histórico para sempre, mesmo que apaguem depois.",
      "Para trocar a senha precisa mudar código, abrir PR e fazer deploy. E quem tem acesso ao repo já viu.",
    ],
    rotate: [
      "Sistema no ar. O time de segurança troca a senha no cofre.",
      "O External Secrets confere o cofre de tempos em tempos e acha a senha nova.",
      "Ele atualiza o Secret do Kubernetes.",
      "O pod reinicia e passa a usar a senha nova. Sem commit, sem PR, sem mexer no código.",
    ],
  },
  note: "Simulação ilustrativa. O cofre pode ser HashiCorp Vault, AWS Secrets Manager, Azure Key Vault ou Google Secret Manager; a ponte pode ser o External Secrets Operator ou o Vault Agent.",
} as const;
