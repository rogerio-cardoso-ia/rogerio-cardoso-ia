// Copy for the animated secrets vault diagram (src/components/article/SecretFlow.tsx).

export const secretFlow = {
  ariaLabel: "Animated diagram: code in Git, pipeline, secrets vault, Kubernetes cluster and pod",
  again: "Replay",
  columns: [
    {
      label: "In Git",
      nodes: [
        { id: "code", name: "application.yml", detail: "Only the password's name", api: "${DB_PASSWORD}" },
        { id: "manifest", name: "deployment.yml", detail: "Points to the Secret", api: "secretKeyRef" },
      ],
    },
    {
      label: "Outside the cluster",
      nodes: [
        { id: "pipe", name: "CI/CD pipeline", detail: "Ships the version" },
        { id: "vault", name: "Secrets vault", detail: "The real value", db: true },
      ],
    },
    {
      label: "In the cluster",
      nodes: [
        { id: "eso", name: "External Secrets", detail: "Fetches from the vault" },
        { id: "secret", name: "K8s Secret", detail: "Holds the value" },
      ],
    },
    {
      label: "Running",
      nodes: [{ id: "pod", name: "Pod", detail: "Java with Spring", api: "DB_PASSWORD" }],
    },
  ],
  scenarios: [
    { id: "right", label: "The right way" },
    { id: "pipeline", label: "Pipeline writes the yml" },
    { id: "code", label: "Password in the code" },
    { id: "rotate", label: "Rotate the password" },
  ],
  tags: {
    clean: "no password",
    value: "value here",
    ready: "password in the variable",
    leakYml: "password in the yml",
    leakLog: "password in the log",
    leakGit: "password in Git",
    newPass: "new password",
    updated: "updated",
    restarted: "restarted",
  },
  messages: {
    right: [
      "Git only has the name: ${DB_PASSWORD}. No password in the code.",
      "The pipeline ships the version. The deployment.yml only says: the password is in the app-secrets Secret.",
      "Inside the cluster, External Secrets fetches the password from the vault.",
      "It writes the value to the Kubernetes Secret.",
      "The pod starts with DB_PASSWORD as an environment variable and Spring swaps the ${...} for the value. The password never went through Git or the pipeline.",
    ],
    pipeline: [
      "Git still only has the name. So far, so good.",
      "The pipeline fetches the password from the vault and writes the value straight into the final yml.",
      "The deploy works: the pod starts with the password.",
      "But the password became plain text in the generated file: it shows up in logs, in stored artifacts and to anyone who sees the deploy.",
    ],
    code: [
      "Wrong: someone wrote the password straight into application.yml.",
      "It goes to Git and stays in the history forever, even if it's deleted later.",
      "Rotating the password means changing code, opening a PR and deploying. And anyone with repo access has already seen it.",
    ],
    rotate: [
      "System live. The security team rotates the password in the vault.",
      "External Secrets checks the vault every so often and finds the new password.",
      "It updates the Kubernetes Secret.",
      "The pod restarts and uses the new password. No commit, no PR, no code change.",
    ],
  },
  note: "Illustrative simulation. The vault can be HashiCorp Vault, AWS Secrets Manager, Azure Key Vault or Google Secret Manager; the bridge can be the External Secrets Operator or Vault Agent.",
} as const;
