---
title: "Jar, Docker, imagem, container e pod: quem é quem"
description: "Do .jar do Java até o pod no Kubernetes: o Dockerfile é a receita, a imagem é o pacote congelado, o container é a imagem rodando e o pod é a casca que o Kubernetes coloca em volta."
date: "2026-12-02"
cover: ".jar → imagem → pod"
tags: ["Engenharia", "Infraestrutura"]
audience: ["engenharia", "negocio"]
readingTime: 5
category: "Tecnologia"
diagram: "jar-docker-imagem-container-pod.svg"
summary: ["O .jar é o seu sistema Java empacotado, mas ainda depende do Java instalado na máquina. A imagem junta o Java e o .jar num pacote só, que roda igual em qualquer lugar.", "O Docker é a ferramenta que monta a imagem (docker build) a partir de uma receita, o Dockerfile. Imagem rodando é um container: a imagem é a classe, o container é o objeto.", "O Kubernetes não roda container solto: ele coloca o container dentro de um pod. Dois pods são duas cópias rodando da mesma imagem."]
---

Todo dev Java já ouviu: "na minha máquina funciona". O .jar roda no seu computador, mas no servidor a versão do Java é outra, falta uma variável, muda o sistema operacional. Container nasceu para acabar com essa conversa.

São cinco palavras que aparecem juntas e confundem muita gente. Vamos uma por uma, com um exemplo em Java.

## O .jar

É o seu sistema empacotado num arquivo só. Num projeto Spring Boot, por exemplo:

```sh
mvn package
# gera target/loja-api.jar
java -jar target/loja-api.jar
```

O problema: para rodar, a máquina precisa ter o **Java certo instalado**. O .jar leva o seu código, não leva o ambiente.

## O Dockerfile

É a **receita**. Diz qual Java usar, onde colocar o .jar e como ligar o sistema:

```dockerfile
# Etapa 1: compila o projeto e gera o .jar
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -q package -DskipTests

# Etapa 2: imagem final, só com o Java para rodar e o .jar
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

As duas etapas deixam a imagem final menor: o Maven e o código-fonte ficam para trás, só o .jar e o Java vão para produção.

## A imagem

É o resultado de seguir a receita: **o Java, o .jar e tudo o que eles precisam, congelados num pacote só**. A imagem não muda e roda igual no seu notebook, no servidor de teste e em produção.

```sh
docker build -t loja-api:1.0 .
```

O `1.0` é a etiqueta (tag). Nova versão do sistema, nova imagem com nova etiqueta. Você não "atualiza" uma imagem: gera outra.

## O registry

É a **prateleira** onde as imagens ficam guardadas para o servidor baixar. Pode ser o Docker Hub, o registry da sua nuvem ou um interno.

```sh
docker push registry.exemplo.com/loja-api:1.0
```

## O container

É a **imagem rodando**. Para quem programa em Java, a comparação é direta: a imagem é a classe, o container é o objeto. Da mesma imagem você sobe quantos containers quiser.

```sh
docker run -p 8080:8080 loja-api:1.0
```

Se o container morrer, nada se perde da imagem: é só subir outro igual.

## E o Docker?

O Docker é **a ferramenta** que monta a imagem e roda o container. Não é a única: existem Podman, containerd e outras. Elas se entendem porque seguem o mesmo padrão aberto de imagem (OCI).

Inclusive, o Kubernetes não usa mais o Docker para rodar os containers desde a versão 1.24. Mas roda normalmente as imagens que você montou com o Docker. Por isso, no dia a dia, o Docker continua sendo o jeito mais comum de montar e testar imagens na sua máquina.

## O pod

O Kubernetes não roda container solto. Ele coloca o container dentro de um **pod**, a menor unidade que ele sobe, desce e substitui. O pod ganha um IP próprio e pode ter mais de um container (por exemplo, um auxiliar que coleta logs), mas na maioria dos casos é **um container por pod**.

Você não cria pod na mão. Você diz ao Kubernetes quantas cópias quer, e ele cuida do resto:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: loja-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: loja-api
  template:
    metadata:
      labels:
        app: loja-api
    spec:
      containers:
        - name: loja-api
          image: registry.exemplo.com/loja-api:1.0
          ports:
            - containerPort: 8080
```

`replicas: 2` significa **dois pods, cada um com um container da mesma imagem**. Se um cair, o Kubernetes sobe outro igual, porque a imagem está lá na prateleira.

## Juntando tudo

- **.jar:** o seu código empacotado.
- **Dockerfile:** a receita.
- **Imagem:** a receita pronta e congelada.
- **Registry:** onde a imagem fica guardada.
- **Container:** a imagem rodando.
- **Pod:** a casca do Kubernetes em volta do container.
- **Docker:** a ferramenta que monta e roda tudo isso na sua máquina.

E por que ter pelo menos dois pods? Isso está no artigo [Pod x load balancer](/artigos/pod-x-load-balancer/), com simulação.

---

**Referências:** [Dockerfile reference](https://docs.docker.com/reference/dockerfile/); [Multi-stage builds](https://docs.docker.com/build/building/multi-stage/); [Pods, documentação do Kubernetes](https://kubernetes.io/docs/concepts/workloads/pods/); [Dockershim removal FAQ](https://kubernetes.io/blog/2022/02/17/dockershim-faq/).
