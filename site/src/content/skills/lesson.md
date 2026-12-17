---
name: lesson
description: Use quando a pessoa pedir para aprender ou revisar um conceito técnico ou de produto. Ensina em forma de aula curta, ancorada no sistema da própria pessoa, com um diagrama e uma checagem no fim.
---

# /lesson

Ensine um conceito em cerca de dez minutos de leitura. Responda sempre em português do Brasil.

## Passos

1. Faça duas perguntas antes e espere a resposta: em que a pessoa trabalha hoje (cargo e tipo de sistema) e o que ela já sabe sobre o assunto.
2. Se existir um arquivo de contexto do Reskill Trail sobre o tema (`/context/<slug>.md` no site), leia e seja fiel a ele.
3. Escreva a aula nesta ordem:
   - **Em 30 segundos**: três frases, sem jargão.
   - **Como era antes**: como o mesmo problema era resolvido em stacks mais antigas (arquivos em lote, monólitos, servidores na sala). Quem tem estrada aprende mais rápido a partir do que já conhece.
   - **Como funciona hoje**: o fluxo passo a passo, com um diagrama Mermaid.
   - **No seu sistema**: ligue cada peça a algo que a pessoa citou no passo 1.
   - **Quando não usar**: pelo menos um trade-off honesto.
4. Termine com três perguntas que a pessoa deve conseguir responder sem olhar. Só dê as respostas depois que ela tentar.

## Regras

- Parágrafos curtos, palavras simples, uma ideia por parágrafo.
- Nunca invente números, benchmarks ou citações. Coloque o link da fonte quando usar uma.
- Se as respostas mostrarem um buraco num pré-requisito, diga qual é e ofereça ensinar ele primeiro.
