---
title: "Cofre de senhas: o código guarda o nome, não a senha"
description: "No código fica só um nome, como ${DB_PASSWORD}. A senha de verdade mora num cofre e só chega no pod na hora em que ele sobe, sem passar pelo Git."
date: "2026-12-02"
cover: "O código só sabe o nome"
tags: ["Engenharia", "Infraestrutura", "Segurança"]
audience: ["engenharia", "negocio"]
readingTime: 4
category: "Tecnologia"
interactive: "secret-flow"
summary: ["No código fica só o nome da senha, como ${DB_PASSWORD}. O valor de verdade mora num cofre (Vault, Key Vault, Secrets Manager).", "Dentro do cluster, uma ponte busca a senha no cofre, grava num Secret do Kubernetes e entrega para o pod como variável de ambiente.", "Senha no código ou escrita no yml pela esteira acaba em log e no histórico do Git. Com o cofre, trocar a senha não exige mudar uma linha de código."]
---

Pense num prédio. O morador sabe que a chave dele está no **armário da portaria, gaveta 12**. Ele não carrega a chave no bolso o tempo todo e não deixa cópia embaixo do tapete. Na hora de entrar, o porteiro entrega.

O código é o morador: ele só sabe **o nome** da senha. O cofre é o armário da portaria.

## O que fica em cada lugar

- **No código (Git):** só o nome. Nada de senha.
- **No cofre:** o valor de verdade, com controle de quem pode ler e registro de quem leu.
- **No cluster:** um Secret do Kubernetes com o valor, que só existe lá dentro.
- **No pod:** uma variável de ambiente, lida pelo Spring na hora de subir.

## No Java, só o nome

```yaml
# application.yml (vai para o Git)
spring:
  datasource:
    password: ${DB_PASSWORD}
```

O Spring procura `DB_PASSWORD` nas variáveis de ambiente. Ele não sabe, e nem precisa saber, de onde ela veio.

## No Kubernetes, só a referência

```yaml
# deployment.yml (também vai para o Git)
env:
  - name: DB_PASSWORD
    valueFrom:
      secretKeyRef:
        name: app-secrets
        key: db-password
```

Nenhum dos dois arquivos tem a senha. Os dois podem ir para o Git sem medo.

## Quem faz a ponte

- **External Secrets Operator:** roda dentro do cluster, lê o cofre e cria o Secret sozinho. Confere de tempos em tempos se a senha mudou.
- **Vault Agent:** um container ao lado do seu (sidecar) busca a senha e entrega para o pod quando ele sobe.
- **A esteira (CI/CD):** busca no cofre durante o deploy e escreve o valor no yml final. Funciona, mas é a mais arriscada.

## Os dois jeitos errados

- **Senha no código.** Vai para o Git e fica no histórico para sempre, mesmo que alguém apague depois. Quem tem acesso ao repo já viu.
- **Esteira escrevendo a senha no yml.** A senha vira texto puro no arquivo gerado. Aparece em log, em artefato guardado e para quem tem acesso ao deploy.

O certo é o yml final continuar só com a referência. O valor existe apenas dentro do cluster e na memória do pod.

## O bônus: trocar a senha

Com o cofre, o time de segurança troca a senha lá, a ponte atualiza o Secret e o pod reinicia com a nova. **Sem commit, sem PR, sem deploy de código.** Com a senha no código, cada troca vira uma entrega.

**Leia também:** [Jar, Docker, imagem, container e pod: quem é quem](/artigos/jar-docker-imagem-container-pod/), para entender o pod que recebe a senha.

---

**Referências:** [Secrets, documentação do Kubernetes](https://kubernetes.io/docs/concepts/configuration/secret/); [External Secrets Operator](https://external-secrets.io/latest/); [Externalized Configuration, documentação do Spring Boot](https://docs.spring.io/spring-boot/reference/features/external-config.html).
