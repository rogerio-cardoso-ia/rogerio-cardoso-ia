---
title: "BIAN: do desenho de solução ao modelo de dados, sem cada time inventar o seu"
description: "A BIAN é um padrão aberto do mercado bancário que diz o que existe e quem é dono de cada informação. Com regras físicas fixas e uma esteira com IA, o desenho de solução vira modelo de dados consistente."
date: "2026-12-21"
cover: "mesma língua, todo time"
tags: ["Engenharia", "Arquitetura", "IA"]
audience: ["engenharia"]
readingTime: 7
category: "Tecnologia"
diagram: "bian-modelo-de-dados.svg"
summary: ["A BIAN é um padrão aberto de mercado, mantido por bancos, fornecedores e consultorias. Ela define o que um banco faz e quem é dono de cada informação.", "Ela não define o banco físico: chave, tipos, precisão e auditoria são regras que cada engenharia fecha. Fixe essas regras uma vez e valide por código.", "Com o catálogo oficial e um linter, a IA gera o modelo a partir do desenho de solução. O arquiteto só confirma o domínio e revisa o resultado."]
---

Em instituições financeiras grandes, é comum o mesmo conceito existir várias vezes. **Três tabelas de cliente**, cada uma com um nome, um tipo de chave e uma regra de auditoria. O custo aparece depois: integrações que traduzem campo a campo, conciliações que não fecham e modelos que ninguém revisa sem conhecer a história do time.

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

O ganho real não é gerar tabela mais rápido. É **todo modelo falar a mesma língua**, uma que o mercado inteiro entende.

---

**Referências:** [BIAN Semantic API Portal](https://bian.org/semantic-apis/semantic-api-portal-help/); [BIAN no GitHub](https://github.com/bian-official/public); [BIAN Business Object Model (The Open Group)](https://digital-portfolio.opengroup.org/archimate-bian/latest/01-doc/chap05.html); [RFC 9562: UUIDs](https://www.rfc-editor.org/rfc/rfc9562).
