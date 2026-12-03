---
title: "Pod x load balancer: por que rodar pelo menos 2 pods?"
description: "O pod é a cópia do seu sistema rodando; o load balancer é quem distribui as requisições entre as cópias. Com um pod só, qualquer queda vira sistema fora do ar."
date: "2026-12-02"
cover: "1 pod cai, o outro segura"
tags: ["Engenharia", "Infraestrutura"]
audience: ["engenharia", "negocio"]
readingTime: 4
category: "Tecnologia"
interactive: "pod-flow"
summary: ["O pod é uma cópia do seu sistema rodando. O load balancer fica na frente e decide qual cópia atende cada requisição.", "Quando chegam muitas requisições, ele divide entre os pods e ninguém fica esperando na fila.", "Com 2 pods, se um cai ou o servidor dele para, o outro segura tudo e o usuário nem percebe. Com 1, o sistema sai do ar."]
---

Pense num supermercado. Os **caixas** são os pods: cada um faz exatamente o mesmo trabalho. Na entrada da fila tem um **fiscal** apontando "vai no caixa 2, está livre". Esse fiscal é o load balancer.

## O que é cada um

- **Pod:** uma cópia do seu sistema rodando. No Kubernetes é a menor unidade que sobe e desce. Duas cópias iguais, dois pods.
- **Load balancer:** fica na frente dos pods e decide quem atende cada requisição. Ele só manda para pod que está pronto e saudável.

No Kubernetes, quem faz esse papel dentro do cluster é o **Service**. Para o tráfego que vem de fora, entra um Ingress ou um load balancer da nuvem na frente.

## Chega uma requisição

Com uma requisição só, qualquer pod dá conta. O balanceador escolhe um e pronto. Aqui um segundo pod parece desperdício.

## Chegam várias

Agora são centenas ao mesmo tempo. O balanceador **divide**: metade para cada pod. Cada um trabalha na metade da carga, e ninguém fica na fila esperando um caixa só.

Se a carga continuar subindo, dá para subir mais pods (o Kubernetes faz isso sozinho com o autoscaling).

## Por que 2, e não 1

O motivo principal **não é desempenho, é ficar de pé**. Pod cai: falta memória, dá erro, o servidor (nó) onde ele roda entra em manutenção ou para.

- **Com 1 pod:** caiu, o sistema saiu do ar até ele voltar.
- **Com 2 pods:** caiu um, o balanceador manda tudo para o outro. O usuário nem percebe.

Por isso 2 é o **mínimo** para qualquer coisa que não pode parar. Não é o número ideal: o ideal é o que a sua carga pede.

## Os cuidados para os 2 pods valerem

- **Em servidores diferentes.** Dois pods no mesmo nó caem juntos se o nó cair. Use regras de espalhamento (anti-affinity ou topology spread).
- **Health check configurado.** A readiness probe diz ao balanceador quando o pod está pronto. Sem ela, ele manda requisição para pod que ainda está subindo.
- **Sem estado na memória do pod.** Se a sessão do usuário mora no pod A e ele cai, o pod B não sabe quem é o usuário. Guarde sessão e cache fora (banco, Redis).
- **Cada pod aguenta o pico sozinho?** Se cada um só aguenta metade da carga, quando um cai o outro vai junto. Dimensione pensando no dia em que um falta.

**Leia também:** [Jar, Docker, imagem, container e pod: quem é quem](/artigos/jar-docker-imagem-container-pod/), para entender o que roda dentro de cada pod.

---

**Referências:** [Service, documentação do Kubernetes](https://kubernetes.io/docs/concepts/services-networking/service/); [Liveness, readiness e startup probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/); [Pod Topology Spread Constraints](https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/).
