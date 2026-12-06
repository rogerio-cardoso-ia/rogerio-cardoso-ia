---
title: "Eventos e mensageria: avisar sem esperar"
description: "Em vez de chamar estoque, e-mail e nota fiscal um por um, o serviço publica um evento numa fila e cada interessado reage no seu ritmo. A compra fica rápida e não cai quando um deles cai."
date: "2026-12-02"
cover: "1 evento, vários reagem"
tags: ["Engenharia", "Arquitetura"]
audience: ["engenharia", "negocio"]
readingTime: 5
category: "Tecnologia"
interactive: "event-flow"
summary: ["Sem fila, o serviço chama cada sistema e espera um por um: o usuário espera a soma de todos, e se um cai, a compra inteira falha.", "Com eventos, ele publica um aviso só (\"pedido criado\") numa fila e responde na hora. Estoque, e-mail e nota fiscal reagem cada um no seu ritmo, e quem cair pega depois o que ficou guardado.", "Os cuidados: a mesma mensagem pode chegar duas vezes (trate com idempotência) e o resultado não aparece no mesmo segundo para todo mundo."]
---

Você finaliza uma compra. Por trás, o estoque precisa separar os itens, o e-mail precisa mandar a confirmação e a nota fiscal precisa ser emitida. A pergunta é: **você precisa esperar tudo isso para ver "pedido confirmado"?**

Não precisa. E é exatamente isso que eventos resolvem.

## Chamar um por um

O jeito mais direto é o serviço de pedidos chamar cada sistema e esperar a resposta (chamada síncrona, normalmente uma API).

- **Você espera a soma.** Se cada um leva 1 ou 2 segundos, são vários segundos com a tela girando.
- **Um cai, todos caem.** Se o e-mail estiver fora do ar, a compra falha, mesmo com estoque e pagamento funcionando.
- **Pedidos conhece todo mundo.** Cada sistema novo que quiser saber da compra exige mudar o código de pedidos.

## O que é um evento

Um evento é **um aviso de algo que já aconteceu**, escrito no passado: "pedido criado", "pagamento aprovado", "item devolvido".

Quem avisa não pede nada a ninguém. Só publica o fato. Quem tiver interesse escuta e decide o que fazer.

Se você já fez um [Event Storming](/artigos/event-storming-para-pm-e-po/), conhece esses eventos: são os post-its laranja. A mensageria é o jeito de levar aqueles post-its para dentro do sistema.

## A fila no meio

Entre quem avisa e quem reage fica uma **fila** (ou tópico). Ela guarda a mensagem e entrega para cada interessado. As mais conhecidas são Kafka, RabbitMQ e os serviços de fila das nuvens, como Amazon SQS e Google Pub/Sub.

O que muda com ela:

- **Resposta rápida.** Pedidos grava, publica o evento e responde. Você já vê a confirmação.
- **Falha isolada.** Se o e-mail cair, a mensagem fica guardada na fila. Quando ele voltar, processa o que ficou. Nada se perde.
- **Novo interessado sem mexer em ninguém.** O time de fidelidade quer dar pontos por compra? Ele passa a ouvir "pedido criado". Pedidos não muda uma linha.

## Quando usar, e quando não

Use evento quando **quem avisa não precisa da resposta para seguir**: e-mail, nota, estoque, analytics, integração com parceiros.

Continue com chamada direta (API) quando **a resposta muda o que acontece agora**: conferir se o cartão foi aprovado antes de confirmar, consultar o saldo, validar o login. Na maioria dos sistemas, os dois convivem.

E quando uma compra passa por vários serviços e um deles falha no meio, alguém precisa desfazer o que os outros já fizeram. Isso é uma [saga](/artigos/saga-pattern/).

## Os cuidados

- **Pode chegar duas vezes.** A maioria das filas garante entregar *pelo menos* uma vez, não *exatamente* uma vez. Quem consome precisa ser **idempotente**: guarda o id do evento e ignora se já processou. Sem isso, o estoque separa o mesmo item duas vezes.
- **Não é tudo no mesmo segundo.** O e-mail pode chegar alguns segundos depois. Isso se chama consistência eventual. A tela deve dizer a verdade: "pedido recebido", e não "nota emitida".
- **Mensagem que sempre falha.** Uma mensagem com defeito não pode travar a fila. Depois de algumas tentativas, ela vai para uma fila separada (dead letter queue) para alguém olhar.
- **Ordem.** Se "pedido cancelado" chegar antes de "pedido criado", o consumidor precisa saber lidar. Muitas filas garantem a ordem só dentro de uma mesma chave, como o id do pedido.
- **Enxergar o caminho.** Com eventos, o fluxo fica espalhado. Logs com um id de correlação, que acompanha a mensagem do começo ao fim, são o que permite investigar um problema depois.

## Na prática

Um evento costuma ser um JSON pequeno, com o que aconteceu e o mínimo para quem reage:

```json
{
  "id": "evt-42",
  "type": "pedido.criado",
  "occurredAt": "2026-12-02T21:30:00-03:00",
  "data": { "orderId": "123", "customerId": "987", "total": 249.90 }
}
```

O `id` é o que permite ignorar repetidas. O `type` no passado diz o que aconteceu. E o `data` leva só o necessário: quem precisar de mais detalhe consulta a API de pedidos.

---

**Referências:** [What do you mean by "Event-Driven"?, de Martin Fowler](https://martinfowler.com/articles/201701-event-driven.html); [Enterprise Integration Patterns: Idempotent Receiver](https://www.enterpriseintegrationpatterns.com/IdempotentReceiver.html); [Amazon SQS: dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html).
