---
title: "Outbox: gravar e avisar sem perder o evento no meio"
description: "Gravar no banco e publicar na fila são duas operações separadas, e o serviço pode cair entre elas. O Outbox grava o evento na mesma transação do dado e um publicador entrega depois, sem perder nada."
date: "2026-12-06"
cover: "1 transação, 0 perdidos"
tags: ["Engenharia", "Arquitetura"]
audience: ["engenharia"]
readingTime: 5
category: "Tecnologia"
interactive: "outbox-flow"
summary: ["Gravar o pedido no banco e publicar o evento na fila são dois passos. Se o serviço cair entre eles, o evento some; se publicar antes e o banco falhar, nasce um evento fantasma.", "O Outbox grava o pedido e o evento juntos, numa transação só do mesmo banco. Um publicador separado lê essa tabela e entrega na fila.", "Garante entregar pelo menos uma vez, não exatamente uma vez: quem consome precisa ser idempotente."]
---

O serviço de pedidos grava a compra no banco e publica "pedido criado" na [fila](/artigos/eventos-e-mensageria/). Parece um passo só. **São dois.** E o servidor pode cair exatamente entre eles.

## O problema da escrita dupla

Banco e fila são sistemas diferentes. Não existe um `COMMIT` que valha para os dois ao mesmo tempo. Daí saem duas falhas:

- **Grava e cai antes de publicar.** O pedido existe, o cliente pagou, e o estoque nunca fica sabendo.
- **Publica e o banco falha.** O estoque separa o item de um pedido que foi desfeito. É o evento fantasma.

Trocar a ordem não resolve, só troca qual das duas falhas você vai ter. E elas aparecem justamente nos dias de pico, quando o servidor está mais pressionado.

## A ideia do Outbox

Em vez de publicar direto, o serviço grava o evento numa tabela do **mesmo banco**, a outbox, **dentro da mesma transação** do pedido:

```sql
BEGIN;
  INSERT INTO pedidos (id, cliente, total) VALUES (...);
  INSERT INTO outbox (id, tipo, payload) VALUES ('evt-42', 'pedido.criado', '{...}');
COMMIT;
```

Agora é tudo ou nada: ou o pedido e o evento ficam gravados, ou nenhum dos dois. Esse é o ponto. A garantia vem do banco, que sempre soube fazer isso bem.

## Quem publica

Um processo separado, o **publicador**, lê as linhas pendentes da outbox, entrega na fila e marca como enviadas. Ele pode funcionar de dois jeitos:

- **Polling:** consulta a tabela a cada poucos segundos. É simples e resolve a maioria dos casos.
- **CDC (Change Data Capture):** lê o log de alterações do banco e publica cada linha nova. É mais rápido e não pesa no banco, mas pede mais infraestrutura. O Debezium é o exemplo mais conhecido.

Se o publicador cair, as compras continuam. Os eventos esperam na outbox e saem quando ele voltar.

## Os cuidados

- **Pode publicar duas vezes.** Se o publicador entrega e cai antes de marcar como enviada, ele publica de novo quando voltar. Por isso o consumidor precisa ser idempotente: guarda o id do evento e ignora o que já processou.
- **A tabela cresce.** Apague ou arquive as linhas enviadas depois de alguns dias.
- **Ordem.** Publique em ordem de criação, e por chave (o id do pedido) quando houver vários publicadores.
- **Monitore o atraso.** Quantas linhas pendentes, e há quanto tempo a mais antiga espera. É o melhor alerta de que o publicador parou.

## Quando usar

Sempre que **gravar um dado e avisar outro sistema** precisarem andar juntos: pedido criado, pagamento aprovado, cadastro alterado. É a peça que deixa uma [saga](/artigos/saga-pattern/) confiável, porque cada passo grava e avisa sem ficar pela metade.

Se o aviso pode se perder sem dano, como uma métrica ou um log, publicar direto basta.

---

**Referências:** [Pattern: Transactional outbox, de Chris Richardson](https://microservices.io/patterns/data/transactional-outbox.html); [Debezium: Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html).
