---
title: "Saga: como desfazer uma compra que passou por 3 sistemas"
description: "Quando estoque, pagamento e entrega têm cada um o seu banco, não existe um COMMIT único. A saga divide a operação em passos locais e, se um falha, roda compensações que desfazem os anteriores."
date: "2026-12-06"
cover: "3 passos, 1 desfazer"
tags: ["Engenharia", "Arquitetura"]
audience: ["engenharia", "negocio"]
readingTime: 6
category: "Tecnologia"
interactive: "saga-flow"
summary: ["Com microsserviços, cada serviço tem o seu banco e não existe uma transação que valha para todos. Se o pagamento falha depois do estoque reservar, o item fica preso.", "A saga quebra a operação em passos locais (reservar, cobrar, agendar) e dá a cada passo um desfazer (liberar, estornar, cancelar). Se um passo falha, os anteriores são desfeitos de trás para frente.", "Ela pode ser orquestrada, com um serviço que coordena e guarda o estado, ou coreografada, com cada serviço reagindo a eventos. Em qualquer uma, passos e compensações precisam ser idempotentes."]
---

Você finaliza uma compra. O estoque reserva o item, o pagamento recusa o cartão. E agora, **quem avisa o estoque para devolver o item para a vitrine?**

No sistema antigo, isso nem era pergunta. Hoje, é uma das perguntas mais comuns em entrevista de arquitetura.

## Como era no monolito

Num sistema só, com um banco só, tudo ia dentro de uma transação:

```sql
BEGIN;
  UPDATE estoque   ...;
  INSERT pagamento ...;
  INSERT entrega   ...;
COMMIT; -- ou ROLLBACK, e o banco desfaz tudo sozinho
```

Se qualquer linha falhasse, o `ROLLBACK` deixava tudo como estava. Quem trabalhou com sistema legado conhece essa segurança: ou tudo acontece, ou nada acontece.

## O problema com microsserviços

Quando estoque, pagamento e entrega viram serviços separados, cada um passa a ter **o seu banco**. E não existe `COMMIT` que atravesse três bancos.

Existe a transação distribuída (two-phase commit), mas ela trava os três bancos enquanto espera todos responderem. Com serviços em rede, fila e nuvem, isso fica lento e frágil, e muitos bancos e filas modernos nem suportam.

Sem nada no lugar, o resultado é o da primeira pergunta: estoque reservado, pagamento recusado, item preso.

## A saga: passos com desfazer

A saga, descrita em 1987 por Garcia-Molina e Salem para transações longas, troca a transação gigante por uma **sequência de transações locais**. Cada passo grava no seu próprio banco e, para cada passo, existe uma **compensação**: a ação que desfaz o efeito dele.

| Passo | Compensação |
| :--- | :--- |
| Reservar o item | Liberar a reserva |
| Cobrar o cartão | Estornar |
| Agendar a entrega | Cancelar o agendamento |

Se o passo 3 falhar, roda a compensação do 2 e depois a do 1, **de trás para frente**.

Compensar não é apagar a história. O estorno é um lançamento novo, que aparece no extrato. Em sistema financeiro isso é até desejável: fica registrado o que aconteceu e por quê.

## Orquestração ou coreografia

**Orquestração:** um serviço coordena. Ele manda cada passo, guarda em que ponto a saga está e, se algo falha, dispara as compensações. Fica fácil de ler e de investigar, porque a saga inteira está num lugar só. Ferramentas como Temporal e Camunda nasceram para isso.

**Coreografia:** ninguém coordena. Cada serviço escuta [eventos](/artigos/eventos-e-mensageria/) e publica o próximo: "pedido criado", "estoque reservado", "pagamento recusado". Funciona bem com 2 ou 3 passos. Com mais, o fluxo fica espalhado e ninguém sabe de cara onde a saga parou.

Regra prática: poucos passos e times independentes, coreografia. Fluxo de negócio crítico, com muitos passos e prazos, orquestração.

## Os cuidados

- **Idempotência em tudo.** A fila pode entregar a mesma mensagem duas vezes. Um estorno repetido devolve o dinheiro em dobro. Cada passo e cada compensação guardam o id e ignoram o que já processaram.
- **Compensação também falha.** Ela precisa de retentativa e, no limite, de alguém olhando (fila de erro e alerta). Uma compensação esquecida é o mesmo item preso de antes.
- **Estados intermediários aparecem.** Durante a saga, o pedido está "em processamento". A tela deve dizer isso, e não "confirmado" antes da hora.
- **Nem tudo se desfaz.** E-mail enviado não volta. Deixe para o fim os passos sem compensação, depois que o resto já deu certo.
- **Gravar e publicar juntos.** Se o serviço grava no banco e cai antes de publicar o evento, a saga para no meio. O padrão [Outbox](/artigos/outbox-pattern/) resolve: o evento é gravado na mesma transação local e publicado depois.

## Onde aparece

Checkout de loja, reserva de viagem (voo, hotel e carro), abertura de conta, e operações financeiras em que uma etapa reserva limite, outra movimenta o dinheiro e outra registra a operação fora da empresa. Sempre que **um pedido do negócio atravessa vários sistemas com bancos diferentes**, existe uma saga, mesmo que ninguém tenha dado esse nome.

Se o seu app conversa com esses serviços por um [BFF](/artigos/bff-backend-for-frontend/), é comum o checkout disparar a saga e responder "pedido recebido" enquanto ela termina.

---

**Referências:** [Sagas, de Hector Garcia-Molina e Kenneth Salem (SIGMOD, 1987)](https://dl.acm.org/doi/10.1145/38713.38742); [Pattern: Saga, de Chris Richardson](https://microservices.io/patterns/data/saga.html); [Saga distributed transactions pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga).
