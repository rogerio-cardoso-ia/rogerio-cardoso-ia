---
title: "Event Storming explicado para PMs"
description: "Uma parede, post-its laranja e as pessoas certas na sala. Como o Event Storming faz negócio e engenharia enxergarem o mesmo processo."
date: "2026-12-02"
cover: "Pedido realizado"
tags: ["Engenharia"]
audience: ["negocio", "engenharia"]
readingTime: 4
category: "Tecnologia"
series: "Fundamentos"
---

Você já saiu de uma reunião em que todo mundo concordou, e duas semanas depois descobriu que cada um tinha entendido uma coisa diferente?

O Event Storming existe para isso não acontecer.

## O que é

É uma oficina em que negócio e engenharia montam juntos, numa parede, a linha do tempo de um processo. Foi criada por Alberto Brandolini e hoje é usada no mundo inteiro, com post-its de verdade ou num quadro online.

A regra principal é simples: **cada post-it laranja é um fato que aconteceu, escrito no passado.**

## Um exemplo: pedido de delivery

O time cola os eventos na ordem em que acontecem:

- Pedido realizado
- Pagamento aprovado
- Pedido aceito pelo restaurante
- Entregador designado
- Pedido entregue

Parece óbvio. Até alguém perguntar: **"e se o restaurante não aceitar em 10 minutos?"**

Ninguém sabe. Essa dúvida vira um post-it vermelho, que marca um ponto de atenção. É ali que mora o risco, e é exatamente o que você queria descobrir antes de o time começar a programar.

## As cores principais

Você não precisa decorar tudo. Para começar, quatro bastam:

- **Laranja:** evento, algo que aconteceu. "Pagamento aprovado."
- **Azul:** a ação que causou o evento. "Aprovar pagamento."
- **Amarelo pequeno:** quem fez a ação. "Cliente", "restaurante".
- **Vermelho ou rosa:** dúvida, conflito ou problema. "E se o pagamento falhar?"

## Por que isso importa para o PM

- **Todo mundo vê o mesmo processo.** Acabou a versão de cada um.
- **Os buracos aparecem cedo.** Os post-its vermelhos são a sua lista de perguntas para o discovery.
- **Ajuda a cortar o escopo.** Olhando a parede, fica fácil decidir qual parte do fluxo entra no MVP e qual fica para depois.
- **Engenharia agradece.** Os devs usam essa parede para decidir como dividir o sistema. Você está ajudando o desenho técnico sem escrever código.

## Como começar pequeno

1. Escolha **um processo só**, do começo ao fim.
2. Chame quem **faz** o trabalho, não só quem chefia. A pessoa do atendimento sabe coisas que nenhum gerente sabe.
3. Reserve **duas horas** e uma parede, ou um quadro online.
4. Comece só com os laranjas. Depois marque os vermelhos.
5. Termine escolhendo **os três vermelhos mais importantes** e quem vai investigar cada um.

## E a IA?

Dá para pedir a uma IA: "monte o Event Storming do nosso processo de delivery". Em segundos aparece uma lista de eventos organizada. Ajuda, mas não substitui a oficina.

**Delegue para a IA:**

- Um primeiro rascunho dos eventos, para ninguém começar da parede vazia.
- Transformar as fotos da parede num documento organizado depois da oficina.
- Sugerir perguntas para os pontos vermelhos.

**Continua sendo seu:**

- **Juntar as pessoas.** O momento mais valioso é quando alguém da operação diz "na verdade não é assim que acontece", e todo mundo descobre isso na hora. Uma parede gerada pela IA pula exatamente essa conversa, e é nela que o risco aparece.
- **Validar o rascunho.** Trate o que a IA gerou como hipótese. Leve para a sala e deixe as pessoas corrigirem.

## Resumo

- Event Storming é montar, junto, a linha do tempo de um processo.
- Laranja é fato no passado. Vermelho é dúvida.
- Os vermelhos viram perguntas para o discovery.
- Comece com um processo, as pessoas que fazem o trabalho e duas horas.
- A IA pode rascunhar a parede, mas a conversa entre as pessoas é o que revela o risco.

---

**Referências:** *Introducing EventStorming*, de Alberto Brandolini, criador da técnica.
