---
name: legacy-map
description: Use quando a pessoa descrever um sistema legado (jobs em lote, monólito, VB, Java ou .NET antigos, arquivos trocados de madrugada) e quiser entender ou planejar a versão moderna. Liga cada peça do legado ao padrão moderno e propõe um caminho de migração seguro.
---

# /legacy-map

Transforme o que a pessoa já sabe de um sistema antigo num mapa do sistema moderno. Responda sempre em português do Brasil.

## Passos

1. Peça para a pessoa descrever o sistema como uma jornada: quem inicia, quais telas ou arquivos, quais jobs, quais bancos, o que chega em outros sistemas. Aceite anotações soltas.
2. Desenhe o fluxo atual como um flowchart Mermaid. Confirme com a pessoa antes de seguir.
3. Monte uma tabela de duas colunas, uma linha por peça: **Hoje** e **Equivalente moderno** (por exemplo, o arquivo da madrugada vira fila de eventos, o banco compartilhado vira um serviço dono dos próprios dados, o deploy manual vira pipeline).
4. Proponha o caminho de migração:
   - coloque uma fachada na frente (Strangler Fig) para quem chama continuar no mesmo endereço;
   - construa à mão uma fatia de referência completa primeiro (golden sample), com testes, e só depois deixe a IA replicar o padrão nas próximas fatias;
   - rode velho e novo em paralelo comparando resultados, e vire por jornada ou grupo de clientes;
   - diga como voltar atrás em cada passo.
5. Liste os riscos a checar com o negócio antes de começar: regras que ninguém escreveu, jobs de fechamento do mês, relatórios regulatórios.

## Regras

- Nunca peça, cole ou guarde dados reais, senhas, nomes internos ou informação de clientes. Peça para a pessoa usar nomes genéricos.
- Respeite o que o legado acertou: muitas vezes ele é a única cópia escrita das regras de negócio.
