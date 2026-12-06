---
title: "BFF: por que o app não chama os microsserviços direto?"
description: "O BFF (Backend for Frontend) é uma camada entre a tela e os microsserviços: junta várias chamadas numa só, entrega só o que a tela usa e segura as falhas no meio do caminho."
date: "2026-12-02"
cover: "1 chamada, 4 serviços"
tags: ["Engenharia", "Arquitetura"]
audience: ["engenharia", "negocio"]
readingTime: 4
category: "Tecnologia"
interactive: "bff-flow"
summary: ["O app faz uma chamada só. O BFF chama os microsserviços em paralelo, junta as respostas e devolve um JSON do tamanho da tela.", "Em operação crítica, como o checkout, ele orquestra os passos em ordem e usa chave de idempotência para não cobrar duas vezes.", "Quando um serviço cai ou fica lento, o BFF entrega o que deu certo (206) ou uma mensagem padrão, e a tela não quebra."]
---

Abra o app de uma loja. A tela inicial mostra seu nome, ofertas e o carrinho. São três serviços diferentes por trás. Se o celular chamar cada um sozinho pela rede móvel, são três idas e voltas, três tratamentos de erro e muito dado que a tela nem usa.

O **BFF (Backend for Frontend)** resolve isso com uma camada no meio, feita sob medida para cada tipo de cliente: um BFF para o mobile, outro para a web.

## O que o BFF faz

- **Agrega:** recebe uma chamada e dispara várias para os microsserviços, em paralelo (fan-out).
- **Recorta:** devolve só os campos que aquela tela usa. Payload enxuto no celular, dashboard rico na web.
- **Protege:** valida o token, aplica timeout e circuit breaker, e decide o que fazer quando algo falha.

## Leitura: a tela inicial

1. O app manda um único `GET /home` com o JWT no cabeçalho.
2. O BFF chama ao mesmo tempo **Auth** (perfil, respondido pelo Redis), **Catálogo** (vitrine, quase sempre em cache) e **Pedidos** (carrinho, no PostgreSQL).
3. Junta tudo, corta o que sobra e devolve `200 OK` com um JSON só.

## Escrita: o checkout

1. A web manda `POST /checkout` com uma **chave de idempotência**. Se o mesmo pedido chegar de novo (clique duplo, rede instável), o BFF reconhece e não cobra duas vezes.
2. Os passos vão em ordem: confirma a sessão, reserva os itens e grava o pedido, cobra o cartão.
3. Só quando tudo confirma, a web recebe o recibo consolidado.

Se a cobrança falhar depois da reserva, a reserva precisa ser desfeita. Esse "desfazer em vários serviços" tem nome: [saga](/artigos/saga-pattern/).

## Quando algo falha

| Falha | Sem BFF | Com BFF |
| :--- | :--- | :--- |
| Catálogo fora (503) | A home quebra ou mostra erro genérico. | Some só a vitrine. Perfil e carrinho ficam, com `206 Partial Content`. |
| Payments lento | O front gerencia vários timeouts sozinho. | Timeout controlado e circuit breaker, com mensagem padronizada. |
| Pico de leituras | O banco recebe cada leitura repetida. | O Redis responde a maior parte antes de chegar no PostgreSQL. |

O **circuit breaker** funciona como o disjuntor de casa: depois de algumas falhas seguidas, ele "desarma" e para de chamar o serviço doente por um tempo. Assim a lentidão de um não derruba os outros.

## Quando não vale a pena

- **Só existe uma tela.** Um cliente só não precisa de uma camada só para ele.
- **Mobile e web pedem a mesma coisa.** Aí um API Gateway comum pode bastar.
- **Custo de manter.** Cada BFF é mais um serviço para subir, monitorar e evoluir, e parte da lógica tende a se repetir entre eles.

---

**Referências:** [Pattern: Backends For Frontends, Sam Newman](https://samnewman.io/patterns/architectural/bff/); [Backends for Frontends pattern, Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends); [Circuit Breaker, Martin Fowler](https://martinfowler.com/bliki/CircuitBreaker.html).
