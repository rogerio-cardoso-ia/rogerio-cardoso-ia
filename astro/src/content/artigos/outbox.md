---
title: "Outbox: gravar e avisar sem perder o evento no meio"
description: "Gravar no banco e publicar na fila são duas operações separadas, e o serviço pode cair entre elas. O Outbox grava o evento na mesma transação do dado e um publicador entrega depois, sem perder nada."
category: "Arquitetura"
readingTimeMin: 5
roadmapStep: 3
status: "published"
agentSummary: "Padrão Outbox: o dado e o evento são gravados na mesma transação do mesmo banco; um publicador separado lê a tabela outbox e entrega na fila. Garante entrega pelo menos uma vez (at-least-once), então quem consome precisa ser idempotente."
---
O serviço de pedidos grava a compra no banco e publica "pedido criado" na fila. Parece um passo só. **São dois.** E o servidor pode cair exatamente entre eles.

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

Sempre que **gravar um dado e avisar outro sistema** precisarem andar juntos: pedido criado, pagamento aprovado, cadastro alterado. É a peça que deixa uma saga confiável, porque cada passo grava e avisa sem ficar pela metade.

Se o aviso pode se perder sem dano, como uma métrica ou um log, publicar direto basta.

