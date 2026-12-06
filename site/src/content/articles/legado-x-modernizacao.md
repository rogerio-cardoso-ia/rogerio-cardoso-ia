---
title: "Legado x modernização: acabou a era do projeto de milhões"
description: "Reescrever tudo em anos de projeto ficou para trás. Não comece pelo código antigo: entenda as integrações que fazem a esteira funcionar e desenhe a jornada sem o legado."
date: "2026-12-02"
cover: "legado → jornada"
tags: ["Engenharia", "IA"]
audience: ["engenharia", "negocio"]
readingTime: 5
category: "Tecnologia"
diagram: "legado-x-modernizacao.svg"
summary: ["O caro não é mais escrever código, é entender a esteira que faz o negócio andar.", "Use dois meses, sem código de produção, para mapear integrações, desenhar a jornada sem o legado e descartar o que é disfunção.", "Depois, ofereça um contrato novo (eventos, API ou webhook), dê prazo a cada ofensor e marque a data de desligar o legado."]
---

Durante anos, modernizar um sistema legado tinha um roteiro conhecido: uma estimativa de dezenas de milhões, um projeto de três anos e uma reescrita completa. Muitos desses projetos atrasaram, estouraram o orçamento ou foram cancelados no meio do caminho.

Esse modelo acabou. Com IA, escrever código ficou muito mais barato. **O caro agora é entender como a esteira funciona**, e decidir o que vale levar para o novo.

## Cuidado com o estrangulamento

O padrão mais citado em modernização é o **estrangulamento** (Strangler Fig): você cria o sistema novo em volta do antigo e vai substituindo uma parte de cada vez, até o legado poder ser desligado.

A ideia é boa. Na prática, ela tem três armadilhas:

- **A convivência vira eterna.** O legado nunca morre, e o time passa a manter dois sistemas para sempre.
- **Os dados ficam em dois lugares.** Cada sincronização entre o velho e o novo é um ponto novo de falha.
- **Você copia o passado.** Estrangular tela por tela costuma reproduzir no sistema novo os mesmos remendos que o antigo acumulou em anos.

Estrangular sem um destino claro é só trocar a roupa do legado. Como fazer do jeito certo, com destino e data, está em [Strangler Fig](/artigos/strangler-fig/).


## Foque na jornada nova

Antes de perguntar "como migro esta tela?", pergunte: **"como essa jornada deveria funcionar hoje, se começássemos do zero?"**

Muitas regras do legado existem por causa de limitações que não existem mais. Outras são essenciais e ninguém lembra por quê. Desenhar a jornada nova obriga o time a separar uma coisa da outra.

## Não comece pelo código antigo

O instinto de todo time é abrir o legado e ler cada tela, cada procedure, cada regra. É uma armadilha.

O código antigo conta **como** as coisas foram feitas, com as limitações da época. Ele não conta **o que o negócio precisa hoje**. Quem mergulha nele acaba reproduzindo o legado no sistema novo, só que em outra linguagem.

O que importa entender é a **esteira**: o que entra, o que sai, quem depende de quem e o que precisa acontecer para o processo andar de ponta a ponta.

## Dois meses sem uma linha de código

Parece desperdício, mas é o contrário. Use os primeiros dois meses para:

- **Mapear as integrações principais** que fazem a esteira funcionar: o que entra, o que sai, de quem e para quem.
- **Desenhar a esteira sem o legado**, com negócio e engenharia juntos. Se o sistema antigo não existisse, quais integrações seriam realmente necessárias? Um Event Storming ajuda muito aqui.
- **Descartar o que não faz sentido.** Muitas integrações existem só para contornar limitações do legado, estão duplicadas ou ninguém mais usa. São disfunções, e não devem ir para o sistema novo.
- **Prototipar a jornada**, sem código de produção, para validar com quem vai usar.

A IA acelera muito essa fase: ajuda a montar o mapa de integrações a partir de documentação, contratos e logs, e a organizar o que o time levanta nas conversas. É por isso que a estimativa de milhões perdeu o sentido. Mas a decisão do que levar e do que descartar continua sendo do time.

**Uma exceção importante:** algumas regras não podem se perder, como cálculos e exigências legais. Para essas, não leia o código linha por linha. **Valide pelo comportamento:** pegue casos reais, rode no sistema antigo e no novo e compare os resultados.

## Prazo para os ofensores

Todo sistema que depende do legado é um **ofensor**: enquanto ele não migrar, o legado não pode ser desligado.

- Faça a lista completa dos ofensores.
- Dê a cada um uma **data para migrar**, combinada com o time responsável.
- Publique esse calendário e acompanhe toda semana.
- Defina a **data de desligamento** do legado desde o começo. Sem data, a convivência vira eterna.

## Ofereça um contrato novo

Os ofensores só migram se tiverem para onde ir. Ofereça formas claras de integração com o sistema novo:

- **Eventos**, para quem precisa reagir quando algo acontece. Exemplo: "pedido aprovado" dispara a separação no estoque.
- **API**, para quem precisa consultar ou pedir algo na hora.
- **Webhook**, para parceiros externos que só precisam ser avisados, sem se conectar à sua infraestrutura.

Com o contrato pronto, migrar deixa de ser um favor e vira um caminho fácil.

---

**Referências:** [Strangler Fig Application, de Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html), o texto que deu nome ao padrão.
