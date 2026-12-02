---
title: "O que é uma API, explicado sem código"
description: "Para PMs e quem trabalha perto de engenharia: o que é uma API, por que ela trava tanta coisa e quais perguntas fazer ao time."
date: "2026-12-02"
cover: "API = garçom"
tags: ["Engenharia"]
audience: ["negocio", "engenharia"]
readingTime: 3
category: "Tecnologia"
---

Em toda reunião de produto alguém fala: "isso depende da API". Todo mundo acena com a cabeça. Metade da sala não sabe exatamente o que isso quer dizer.

Você não precisa programar para entender. Precisa de um restaurante.

## O garçom

Num restaurante, você não entra na cozinha. Você faz o pedido ao garçom, ele leva para a cozinha e volta com o prato.

**A API é o garçom.** É o jeito combinado de um sistema pedir algo para outro sistema, sem precisar saber como a cozinha funciona por dentro.

Quando o app do banco mostra o seu saldo, ele está pedindo a um "garçom": "me traz o saldo deste cliente". Quando um site calcula o frete, ele pede ao sistema dos Correios ou da transportadora.

## O cardápio

O garçom só aceita o que está no cardápio. Você não pode pedir um prato que não existe.

Toda API tem um "cardápio", que os devs chamam de **documentação** ou **contrato**: o que dá para pedir, que informações você precisa passar e o que volta como resposta.

Na prática, um pedido e a resposta de uma API de pedidos fictícia ficam mais ou menos assim:

```json
// Pedido: GET /pedidos/123
{
  "id": 123,
  "status": "em_preparo",
  "itens": [{ "produto": "Pão de queijo", "quantidade": 6 }],
  "previsao_entrega": "2026-12-02T18:30:00-03:00"
}
```

Você não precisa saber escrever isso. Mas olhar para um exemplo desses ajuda a perguntar ao time o que vem e o que não vem na resposta.

É por isso que às vezes o time diz "a API não tem isso". O prato não está no cardápio. Ou alguém cria esse prato, ou você muda o pedido.

## Por que a API trava tanta coisa

Três situações aparecem em quase todo projeto:

- **A API é de outra empresa.** Você não manda no cardápio dela. Se ela não oferece o que você precisa, o seu time não consegue inventar.
- **A cozinha é lenta.** Se o sistema do outro lado demora, a sua tela demora junto.
- **O cardápio muda.** Quando a outra empresa altera a API, o que funcionava ontem pode quebrar hoje.

## Quatro perguntas para fazer ao time

Na próxima reunião, em vez de só acenar, pergunte:

1. **Essa API é nossa ou de terceiros?** Define quem pode mudar.
2. **Ela já tem o que precisamos, ou alguém vai ter que criar?** Define prazo.
3. **O que acontece se ela ficar fora do ar?** Define o plano B.
4. **Existe limite de uso ou custo por chamada?** Algumas cobram por pedido, e isso vira custo do produto.

Essas quatro perguntas não exigem saber programar. Elas mostram que você entende onde está o risco, e o time passa a te ver como parceiro na decisão.

## Resumo

- API é o garçom entre dois sistemas.
- A documentação é o cardápio: só dá para pedir o que está nela.
- Dependência de API de terceiros é risco de prazo, de custo e de estabilidade.
- Perguntar bem vale mais do que saber o código.

---

**Referências:** [API, no glossário do MDN Web Docs](https://developer.mozilla.org/pt-BR/docs/Glossary/API), da Mozilla.
