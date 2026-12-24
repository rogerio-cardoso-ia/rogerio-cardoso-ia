---
title: "OCR na prática: ler o comprovante é só metade do trabalho"
description: "O OCR transforma a imagem em texto, mas não sabe se o texto está certo. Quem decide são as regras que você escreve depois da leitura, com uma pessoa para os casos de dúvida."
date: "2026-12-24"
cover: "Ler não é validar"
tags: ["Engenharia", "IA"]
audience: ["engenharia", "negocio"]
readingTime: 4
category: "Tecnologia"
diagram: "ocr-na-pratica.svg"
summary: ["OCR só transforma imagem em texto. Ele não sabe se o valor está certo nem se o pagamento existe.", "A decisão fica em regras simples depois da leitura: valor, nome, data e identificador. Passou em todas, confirma. Falhou em uma, vai para uma pessoa.", "Antes de trocar de OCR, descubra se o erro foi da leitura ou da regra. São problemas diferentes, com correções diferentes."]
---

Imagine uma vaquinha entre amigos. Cada pessoa paga a sua parte por Pix e manda o comprovante. Com 5 pessoas, você confere no olho. Com 50, vira trabalho.

A ideia natural é usar **OCR** (reconhecimento óptico de caracteres): o programa lê a imagem e devolve o texto. Só que ler é metade do trabalho. A outra metade é decidir o que fazer com o que foi lido.

## O caminho do comprovante

1. **Receber:** a pessoa anexa uma imagem ou um PDF.
2. **Ler:** PDF que já tem texto não precisa de OCR, basta extrair. Imagem passa pelo OCR.
3. **Conferir:** regras comparam o texto com o que era esperado.
4. **Decidir:** passou em tudo, confirma. Falhou em algo, uma pessoa olha.

## Um exemplo

O comprovante abaixo é fictício. O OCR leu e devolveu este texto:

```text
Comprovante de Pix
Valor: R$ 50,0O
Para: MARIA S. DE EXEMPLO
Data: 10/03/2026 às 14:32
```

Olhe com calma. Tem duas armadilhas:

- O valor veio como `50,0O`: o último zero virou a **letra O**.
- O nome completo é Maria Souza de Exemplo, mas o banco **abreviou**.

Uma comparação exata reprovaria um pagamento correto. As regras precisam conhecer esses casos:

```js
const text = `Comprovante de Pix
Valor: R$ 50,0O
Para: MARIA S. DE EXEMPLO
Data: 10/03/2026 às 14:32`;

// "50,0O" -> 5000 centavos: troca a letra O por zero só nos centavos
function readCents(text) {
  const match = text.match(/R\$\s*(\d+),([\dOo]{2})/);
  if (!match) return null;
  return Number(match[1]) * 100 + Number(match[2].replace(/o/gi, "0"));
}

// Aceita "Maria Souza" completo ou abreviado, "Maria S."
const hasName = (text) => /\bmaria\s+s(ouza\b|\.|\s)/i.test(text);

const problems = [];
if (readCents(text) !== 5000) problems.push("valor");
if (!hasName(text)) problems.push("nome");
if (!text.includes("10/03/2026")) problems.push("data");

console.log(problems.length ? `Conferir: ${problems}` : "Confirmado");
// Confirmado
```

Repare no retorno: não é só "sim" ou "não". A lista de problemas diz **o que** falhou, e é ela que mostra onde melhorar.

## O erro é da leitura ou da regra?

Quando um comprovante válido não passa, a primeira reação é querer um OCR melhor. Antes, veja o texto que saiu da leitura:

- **O texto veio errado:** o problema é a leitura. Melhore a imagem (aumentar, tirar bordas, deixar em tons de cinza) ou teste outro OCR.
- **O texto veio certo e mesmo assim reprovou:** o problema é a regra. Trocar o OCR não muda nada.

O nome abreviado é o caso clássico do segundo grupo. O OCR leu perfeitamente. A regra é que não esperava a abreviação.

## Cuidado ao afrouxar

Cada tolerância que você cria deixa passar mais coisa. Duas defesas ajudam:

- **Tolere um caso conhecido por vez.** Trocar O por zero só nos centavos é seguro. Trocar no texto inteiro estraga nomes.
- **Teste os dois lados.** Para cada exemplo que deve passar, escreva um que deve falhar: outro nome, outro valor, outra data.

## O que o OCR não faz

**Ele não prova que o dinheiro entrou.** Uma imagem pode ser editada, e o OCR lê a imagem editada com a mesma boa vontade. Quem confirma o pagamento é o extrato.

Por isso o desenho termina com uma pessoa. A automação tira o trabalho repetitivo, e a pessoa fica com a dúvida e com a palavra final. Comprovante também tem dado pessoal: guarde em lugar privado, dê acesso a pouca gente e apague quando não precisar mais.

## Resumo

- OCR devolve texto, não decisão.
- Regras pequenas e testadas decidem, e dizem o que falhou.
- Na dúvida, uma pessoa confere. No dinheiro, vale o extrato.

**Leia também:** [Arquitetura de um bolão da Mega da Virada, de ponta a ponta](/artigos/arquitetura-bolao-da-virada/), onde essa leitura é uma das peças.

---

**Referências:** [Tesseract.js, OCR em JavaScript](https://github.com/naptha/tesseract.js); [ImproveQuality, wiki do Tesseract](https://github.com/tesseract-ocr/tesseract/wiki/ImproveQuality/5bc360ad90a69dd2c924066e7a50388b785f29b7).
