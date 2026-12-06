---
title: "Secrets vault: the code keeps the name, not the password"
description: "The code only holds a name, like ${DB_PASSWORD}. The real password lives in a vault and reaches the pod only when it starts, without ever going through Git."
cover: "The code only knows the name"
summary: ["The code only holds the password's name, like ${DB_PASSWORD}. The real value lives in a vault (Vault, Key Vault, Secrets Manager).", "Inside the cluster, a bridge fetches the password from the vault, writes it to a Kubernetes Secret and hands it to the pod as an environment variable.", "A password in the code, or written into the yml by the pipeline, ends up in logs and in Git history. With a vault, rotating it doesn't change a line of code."]
---

Think of an apartment building. A resident knows their key is in **the front desk cabinet, drawer 12**. They don't carry it around all the time and they don't leave a copy under the doormat. When they need to get in, the doorman hands it over.

The code is the resident: it only knows **the name** of the password. The vault is the front desk cabinet.

## What lives where

- **In the code (Git):** only the name. No password.
- **In the vault:** the real value, with control over who can read it and a record of who did.
- **In the cluster:** a Kubernetes Secret with the value, which only exists in there.
- **In the pod:** an environment variable, read by Spring when it starts.

## In Java, only the name

```yaml
# application.yml (goes to Git)
spring:
  datasource:
    password: ${DB_PASSWORD}
```

Spring looks for `DB_PASSWORD` in the environment variables. It doesn't know, and doesn't need to know, where it came from.

## In Kubernetes, only the reference

```yaml
# deployment.yml (also goes to Git)
env:
  - name: DB_PASSWORD
    valueFrom:
      secretKeyRef:
        name: app-secrets
        key: db-password
```

Neither file has the password. Both can go to Git without worry.

## Who builds the bridge

- **External Secrets Operator:** runs inside the cluster, reads the vault and creates the Secret on its own. It checks every so often whether the password changed.
- **Vault Agent:** a container next to yours (a sidecar) fetches the password and hands it to the pod when it starts.
- **The pipeline (CI/CD):** fetches from the vault during deploy and writes the value into the final yml. It works, but it's the riskiest option.

## The two wrong ways

- **Password in the code.** It goes to Git and stays in the history forever, even if someone deletes it later. Anyone with access to the repo has already seen it.
- **Pipeline writing the password into the yml.** The password becomes plain text in the generated file. It shows up in logs, in stored artifacts and to anyone with access to the deploy.

The right way is for the final yml to keep only the reference. The value exists only inside the cluster and in the pod's memory.

## The bonus: rotating the password

With a vault, the security team changes the password there, the bridge updates the Secret and the pod restarts with the new one. **No commit, no PR, no code deploy.** With the password in the code, every rotation becomes a release.

**Read next:** [Jar, Docker, image, container and pod: who is who](/artigos/jar-docker-imagem-container-pod/), to understand the pod that receives the password.

---

**References:** [Secrets, Kubernetes documentation](https://kubernetes.io/docs/concepts/configuration/secret/); [External Secrets Operator](https://external-secrets.io/latest/); [Externalized Configuration, Spring Boot documentation](https://docs.spring.io/spring-boot/reference/features/external-config.html).
