---
title: "BIAN na modelagem de dados: padronizar ou ganhar velocidade?"
description: "A BIAN é um padrão aberto do mercado bancário que diz o que existe e quem é dono de cada informação. Padronizar tem preço, deixar cada time livre também. Veja as vantagens, as desvantagens e como uma esteira com IA ajuda a ter os dois."
date: "2026-12-21"
cover: "toda ação tem reação"
tags: ["Engenharia", "Arquitetura", "IA"]
audience: ["engenharia"]
readingTime: 8
category: "Tecnologia"
interactive: "bian-flow"
summary: ["A BIAN é um padrão aberto de mercado, mantido por bancos, fornecedores e consultorias. Ela define o que um banco faz e quem é dono de cada informação.", "Cada time modelar do seu jeito é rápido no começo e caro na integração. Padronizar tudo é consistente, mas pode travar a entrega. Toda escolha tem reação.", "O meio-termo: padrão só no que é compartilhado, liberdade dentro do domínio, e uma esteira com IA que alimenta a BIAN com campos e descrições para não perder velocidade."]
---

Na hora de modelar dados, toda empresa escolhe entre dois caminhos. Ou **cada time modela do seu jeito**, rápido e sem pedir licença, ou **todo mundo segue um padrão comum**. Toda ação tem reação: o primeiro cobra a conta na integração, o segundo pode cobrar na velocidade. Este artigo mostra o padrão que o mercado bancário usa, o preço de cada escolha e como a IA ajuda a não escolher só um lado.

## A BIAN é um padrão de mercado, não de uma empresa

A BIAN (Banking Industry Architecture Network) é uma associação sem fins lucrativos criada em 2008 por bancos, fornecedores de tecnologia e consultorias. O objetivo é ter uma **linguagem comum** para descrever o que um banco faz, independente de sistema ou fornecedor.

Nada aqui é proprietário. Está tudo publicado:

- **Service Landscape:** o mapa das capacidades de um banco, em mais de 300 Service Domains.
- **Semantic APIs:** contratos OpenAPI e AsyncAPI por Service Domain, no [portal](https://bian.org/semantic-apis/) e no [GitHub oficial](https://github.com/bian-official/public). A release 14 já traz uma versão alinhada à ISO 20022 e anotada para DDD.
- **Business Object Model (BOM):** os objetos de negócio e o Service Domain dono de cada um.

Por isso, "alinhado à BIAN" é um vocabulário que concorrentes, fornecedores e auditores também entendem.

## O que ela define, e o que fica com você

A BIAN diz **o que existe e quem é dono**. Ela não diz como guardar no banco de dados. O mapeamento mais usado junta BIAN com DDD:

| Elemento BIAN | Vira |
| --- | --- |
| Service Domain | Bounded context e schema próprio |
| Control Record | Tabela raiz (aggregate root) |
| Behavior Qualifier | Tabela filha, com FK para a raiz |
| Business Object do BOM | Colunas ou value objects |
| Objeto de outro Service Domain | Coluna `_reference_id`, sem FK física |

A regra que mais evita retrabalho: **cada objeto tem um único dono**. Se o cliente pertence a outro domínio, o seu modelo guarda só o identificador. Nada de copiar a tabela, nada de FK entre schemas.

## Vantagens e desvantagens

<figure class="diagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 352" role="img" aria-labelledby="t-title t-desc" font-family="Plus Jakarta Sans Variable, system-ui, sans-serif"><title id="t-title">Toda ação tem reação</title><desc id="t-desc">Cada time modelar do seu jeito é rápido agora, mas caro na integração. Padronizar tudo é consistente, mas pode travar a entrega. O meio-termo é padrão onde o dado cruza fronteiras e liberdade dentro de cada domínio.</desc><defs><marker id="t-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a"/></marker></defs><text x="20" y="36" font-size="17" font-weight="800" fill="#2563eb">TODA AÇÃO TEM REAÇÃO</text><rect x="20" y="52" width="250" height="130" rx="16" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><text x="40" y="88" font-size="19" font-weight="800" fill="#0f172a">Cada um do seu jeito</text><text x="40" y="124" font-size="17" font-weight="700" fill="#16a34a">+ rápido agora</text><text x="40" y="156" font-size="17" font-weight="700" fill="#dc2626">− caro na integração</text><rect x="290" y="52" width="250" height="130" rx="16" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><text x="310" y="88" font-size="19" font-weight="800" fill="#0f172a">Padrão para tudo</text><text x="310" y="124" font-size="17" font-weight="700" fill="#16a34a">+ consistente</text><text x="310" y="156" font-size="17" font-weight="700" fill="#dc2626">− pode travar a entrega</text><line x1="145" y1="184" x2="145" y2="200" stroke="#0f172a" stroke-width="2"/><line x1="415" y1="184" x2="415" y2="200" stroke="#0f172a" stroke-width="2"/><line x1="145" y1="200" x2="415" y2="200" stroke="#0f172a" stroke-width="2"/><line x1="280" y1="200" x2="280" y2="224" stroke="#0f172a" stroke-width="2" marker-end="url(#t-arrow)"/><rect x="20" y="230" width="520" height="112" rx="16" fill="#fff7ed" stroke="#fb923c" stroke-width="3"/><text x="44" y="266" font-size="22" font-weight="800" fill="#0f172a">Meio-termo</text><text x="44" y="296" font-size="18" fill="#334155">padrão onde o dado cruza fronteiras,</text><text x="44" y="322" font-size="18" fill="#334155">liberdade dentro de cada domínio</text></svg></figure>

| | Cada time do seu jeito | Padrão comum (BIAN + regras) |
| --- | --- | --- |
| **Vantagens** | Entrega rápida, sem fila de aprovação. O time conhece o próprio dado. Liberdade para testar. | Integração mais barata. Um só dono por informação. Auditoria e conciliação previsíveis. Gente nova entende qualquer modelo. |
| **Desvantagens** | Dado duplicado, nomes diferentes para a mesma coisa, integração traduzindo campo a campo. O custo aparece depois, e cresce. | Curva de aprendizado. Risco de virar burocracia, com comitê para cada tabela. Atributo que não cabe no padrão vira discussão. |

Nenhum dos dois é errado. O problema é escolher sem saber o preço.

## Como o mercado corporativo equilibra

O que costuma funcionar é **padrão leve onde o dado cruza fronteiras, liberdade onde ele não cruza**:

- **Padronizado:** quem é dono de cada informação, o tipo de chave, como guardar dinheiro e tempo, e a auditoria mínima. Isso é o que quebra integração quando cada um faz de um jeito.
- **Livre:** o desenho interno do domínio, as tabelas auxiliares e o ritmo de entrega de cada time.
- **Automatizado:** o caminho entre os dois. Se seguir o padrão custar o mesmo tempo que não seguir, ninguém precisa ser convencido.

> **Meu pitaco:** sinceramente, não me incomoda cada time modelar do seu jeito, e ainda não sei se vale forçar um padrão genérico. O que eu quero mesmo é velocidade: alimentar a BIAN direto com os campos e as descrições e sair com o modelo pronto, sem montar tudo na mão.

## As regras físicas que o mercado usa hoje

Como a BIAN não cobre a camada física, cada engenharia fecha as suas. As mais comuns:

- **Chave primária:** UUIDv7 em tipo `uuid` binário. É ordenado por tempo, não fragmenta o índice e foi padronizado na [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562). O PostgreSQL 18 já gera nativo com `uuidv7()`. Evite UUIDv4 aleatório e sequencial exposto em API.
- **Chave natural** em coluna própria com `unique`, separada da PK.
- **Tempo:** `timestamptz` em UTC para instantes, `date` para datas de negócio.
- **Dinheiro:** `decimal` com precisão explícita e `currency_code`. Nunca `float`.
- **Auditoria:** quem criou, quem alterou, `version` para lock otimista e histórico de status só com inserção.
- **Eventos:** [Outbox](/artigos/outbox-pattern/) na mesma transação do dado.

## A esteira: do desenho de solução ao modelo

A automação funciona quando cada parte faz o que faz melhor. **A IA interpreta, o código valida e o humano decide o que é ambíguo.**

1. O engenheiro descreve a solução num template curto: problema, entidades e eventos, sistemas que já existem, volumes e restrições.
2. A IA sugere três Service Domains candidatos, consultando o catálogo.
3. O arquiteto escolhe um e registra a decisão numa ADR.
4. A esteira busca Control Record, Behavior Qualifiers e BOM do domínio escolhido.
5. A IA gera o DBML aplicando as regras físicas.
6. Um linter valida. Se falhar, a IA corrige e tenta de novo, até três vezes. Depois disso, a decisão volta para o arquiteto.

Dois cuidados fazem a diferença:

- **A BIAN vem de um catálogo, não da memória do modelo.** Importe os YAMLs oficiais de uma release fixa e exponha por uma ferramenta de consulta, como um servidor MCP. Sem isso, a IA inventa domínio com toda a confiança.
- **Validar é código, não opinião.** O linter checa as regras e devolve erros objetivos. Nunca se declara aprovado sem o retorno real dele.

## Um exemplo pequeno

Uma ordem de pagamento genérica (nomes ilustrativos; os oficiais vêm do catálogo). Pagador e conta são só referências a outros domínios, e o valor anda com a moeda:

```dbml
// Service Domain: Payment Order (ilustrativo)
Table payment_order.payment_order {
  id uuid [pk, note: 'UUIDv7']
  order_reference varchar(35) [not null, note: 'chave natural']
  payer_party_reference_id uuid [not null, note: 'dono: domínio de Party']
  debit_account_reference_id uuid [not null, note: 'dono: domínio de Account']
  amount decimal(18,2) [not null]
  currency_code char(3) [not null, note: 'ISO 4217']
  value_date date [not null]
  status varchar(20) [not null]
  created_at timestamptz [not null]
  updated_at timestamptz [not null]
  version integer [not null, default: 0]

  indexes {
    order_reference [unique]
    payer_party_reference_id
    (status, created_at)
  }
}
```

## Limites

- **Fixe a release.** Cada versão da BIAN muda alguns nomes; migrar para a próxima é decisão consciente.
- **Extensão local é normal.** Todo banco tem atributos que a BIAN não cobre. Só marque o que é extensão.
- **O humano continua no circuito.** A esteira acelera, mas o domínio e a revisão final são de quem responde pela arquitetura.

Padronizar e ganhar velocidade não precisam brigar. Com o catálogo certo e uma esteira automática, **o caminho padrão passa a ser também o mais rápido**.

---

**Referências:** [BIAN Semantic API Portal](https://bian.org/semantic-apis/semantic-api-portal-help/); [BIAN no GitHub](https://github.com/bian-official/public); [BIAN Business Object Model (The Open Group)](https://digital-portfolio.opengroup.org/archimate-bian/latest/01-doc/chap05.html); [RFC 9562: UUIDs](https://www.rfc-editor.org/rfc/rfc9562).
