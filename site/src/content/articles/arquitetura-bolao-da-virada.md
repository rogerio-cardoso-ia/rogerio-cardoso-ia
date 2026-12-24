---
title: "Arquitetura de um bolão da Mega da Virada, de ponta a ponta"
description: "Um site estático, um banco com regras próprias, uma função que recebe comprovantes e uma leitura por OCR. A arquitetura de um projeto pequeno, com o motivo de cada peça."
date: "2026-12-24"
cover: "Pequeno, mas completo"
tags: ["Engenharia", "Arquitetura", "IA"]
audience: ["engenharia", "negocio"]
readingTime: 5
category: "Tecnologia"
diagram: "arquitetura-bolao-da-virada.svg"
summary: ["O site é estático e não guarda nada. Cadastro, votos e pagamentos vivem no Supabase, e o banco decide quem pode ver e mudar cada dado.", "O comprovante passa por uma função, que guarda o arquivo em área privada, pede a leitura do texto e aplica as regras. Na dúvida, avisa o organizador.", "Nenhuma confirmação automática é a palavra final. O organizador confere o extrato, porque imagem não prova que o dinheiro entrou."]
---

Um bolão entre amigos e família parece simples: uma lista de nomes e um Pix. Até a lista ter gente que se cadastrou e não pagou, comprovante perdido na conversa e alguém perguntando se já está dentro.

Este é o desenho do site que organiza isso. É um projeto pessoal, sem fins lucrativos. Os detalhes de operação e segurança ficaram de fora de propósito.

## As peças

| Peça | Tecnologia | Responsabilidade |
|---|---|---|
| Site | HTML, CSS e JavaScript na Vercel | Cadastro, lista, votação e envio do comprovante |
| Painel | A mesma base, com login | O organizador confere, aprova e corrige |
| Banco | Postgres no Supabase | Guarda os dados e aplica as permissões |
| Arquivos | Storage privado do Supabase | Guarda os comprovantes |
| Função de comprovante | Edge Function do Supabase | Recebe o arquivo, pede a leitura e aplica as regras |
| Leitura | Tesseract.js em uma função na Vercel | Transforma imagem ou PDF em texto |
| Alerta | Notificação no celular | Chama o organizador quando algo não passou |

## O caminho de uma cota

1. **Cadastro.** A pessoa informa nome, WhatsApp e quantas cotas quer. Entra na lista como **pendente**.
2. **Pagamento.** O site mostra a chave Pix. O dinheiro não passa pelo sistema: vai direto de um banco para o outro.
3. **Comprovante.** A pessoa anexa a imagem ou o PDF. A função guarda o arquivo na área privada.
4. **Leitura.** O texto sai do PDF direto ou, se for imagem, pelo OCR.
5. **Regras.** Valor, nome, data e identificador são comparados com o esperado.
6. **Resultado.** Passou em tudo, a cota aparece como confirmada. Falhou em algo, continua pendente e o organizador recebe um alerta.
7. **Conferência.** Nos dois casos, o organizador confere o extrato no painel.

Um exemplo fictício: a Ana pede 2 cotas de R$ 10. O comprovante dela mostra R$ 10. A regra do valor falha, a cota continua pendente e o organizador é avisado. Ninguém precisou descobrir isso no dia do sorteio.

## As decisões e os motivos

**Site estático, sem framework.** São poucas telas e o projeto dura algumas semanas. Menos peças significa menos coisa para quebrar e para atualizar.

**A regra de acesso mora no banco.** O navegador conversa direto com o Supabase, então o código do site não pode ser a proteção: qualquer pessoa consegue ler esse código. O Postgres começa negando tudo e libera caso a caso, com Row Level Security. O visitante vê nome, cotas e situação. Telefone e comprovante, só o organizador.

```sql
-- Exemplo simplificado, com nomes fictícios
alter table cotas enable row level security;

revoke all on cotas from anon;
grant select (nome, quantidade, situacao) on cotas to anon;

create policy "lista publica" on cotas
  for select to anon using (true);
```

**Leitura separada da decisão.** Uma função só lê, a outra só decide. Dá para trocar o OCR sem mexer nas regras e testar as regras sem ter uma imagem.

**Alerta sem dado pessoal.** A notificação passa por um serviço de terceiros. Por isso leva só um código do cadastro, sem nome, telefone ou comprovante.

**Pessoa no fim do fluxo.** Comprovante pode ser editado. A automação poupa trabalho, mas quem responde pelo dinheiro dos outros é gente.

## O que eu faria diferente em um produto

Este desenho serve para um grupo pequeno, em que todos se conhecem. Para vender para desconhecidos, ele não basta:

- **Pagamento confirmado pelo banco.** Uma API de cobrança Pix avisa quando o dinheiro entra. O OCR deixa de ser necessário.
- **Fila entre receber e ler.** Se a leitura cair, o comprovante espera a vez em vez de ir direto para a conferência manual.
- **Regra para apagar dados.** Com prazo definido e rodando sozinha.

O tamanho da arquitetura acompanha o tamanho do risco. Começar pelo desenho do produto grande só atrasaria o bolão.

**Leia também:** [OCR na prática: ler o comprovante é só metade do trabalho](/artigos/ocr-na-pratica/), com o código das regras.

---

**Referências:** [Row Level Security, documentação do Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security); [Edge Functions, documentação do Supabase](https://supabase.com/docs/guides/functions); [Tesseract.js](https://github.com/naptha/tesseract.js).
