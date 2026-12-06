---
title: "Strangler Fig: trocar o legado em fatias, sem virar convivência eterna"
description: "Uma fachada na frente do legado permite trocar de sistema aos poucos e voltar se der errado. Com IA, ela deixou de ser jeito de construir em fatias por anos e virou jeito de virar com segurança, depois de desenhar a jornada inteira."
date: "2026-12-06"
cover: "fatia por fatia"
tags: ["Engenharia", "Arquitetura"]
audience: ["engenharia", "negocio"]
readingTime: 7
category: "Tecnologia"
interactive: "strangler-flow"
summary: ["A fachada na frente do legado decide quem atende cada rota. Quem usa continua chamando o mesmo endereço, e voltar é mudar uma regra.", "O jeito clássico era construir fatia por fatia, por anos. Com IA, entender o legado e construir o novo ficou rápido: desenhe a jornada inteira antes de trocar qualquer coisa.", "Use a fachada para virar com segurança: rode em paralelo comparando resultados e vire por jornada ou grupo de clientes, nunca por tela, em meses e não em anos."]
take: "Com IA, estrangular deixou de ser jeito de construir e virou jeito de virar."
---

Reescrever um sistema legado inteiro, para trocar tudo num grande dia de virada, é o projeto que mais atrasa e mais estoura orçamento na área. O Strangler Fig propõe o contrário: **trocar em fatias, com o sistema rodando**.

O nome vem de uma figueira que nasce em cima de outra árvore, cresce em volta dela e, anos depois, fica de pé sozinha. Martin Fowler usou a imagem em 2004.

Esse é o jeito clássico. Com IA, o padrão continua útil, mas mudou de papel. É isso que este artigo defende.

## A fachada na frente

O primeiro passo não tem nada de sistema novo. Você coloca uma **fachada** na frente do legado: um API gateway, um proxy ou o próprio [BFF](/artigos/bff-backend-for-frontend/). No começo, ela só repassa tudo.

Parece pouco, mas muda o jogo: agora existe **um ponto único** onde dá para decidir quem atende cada rota. App, parceiros e integrações continuam chamando o mesmo endereço.

## O jeito clássico: uma fatia de cada vez

Escolha uma funcionalidade com borda clara, por exemplo o cadastro de clientes. Construa no sistema novo, com banco próprio, e mude a regra do roteador: `/clientes` vai para o novo, o resto continua no legado.

Boas primeiras fatias:

- **Têm pouca dependência** do resto do legado.
- **Doem hoje:** mudam muito, são lentas ou ninguém quer mexer.
- **Dão para medir:** dá para comparar erro e tempo de resposta antes e depois.

Se a fatia nova falhar, voltar é mudar a regra de volta. Sem deploy de emergência, sem madrugada.

## Com IA, a fatia é de virada

O estrangulamento clássico existia porque reescrever era caro e lento: construir tudo de uma vez levava anos. A IA mudou essa conta. Ler o código antigo, mapear as integrações, desenhar a jornada nova e construir o sistema novo ficou muito mais rápido.

Então estrangular tela por tela, sem conhecer a jornada inteira, perdeu o sentido. Você paga o preço de manter dois sistemas para economizar um custo que quase não existe mais.

O que a IA não resolve é **o risco da virada**: migrar dados, avisar parceiros, manter de pé um sistema que não pode parar e descobrir a regra escondida que só aparece em produção. É aí que a fachada continua valendo:

1. **Desenhe a jornada inteira** e construa o sistema novo, sem copiar o legado.
2. **Rode em paralelo.** A fachada manda a mesma chamada para os dois, o cliente recebe a resposta do legado, e você compara. Cada diferença é uma regra que ninguém tinha documentado.
3. **Vire por jornada ou por grupo de clientes**, começando pelos de menor risco, com volta imediata se algo divergir.
4. **Desligue o legado** em meses, não em anos.

A fatia deixa de ser de construção e passa a ser de virada.

## O dado em dois lugares

Aqui mora a parte difícil. Enquanto os dois sistemas vivem, o cliente cadastrado no novo também precisa aparecer nos relatórios que ainda leem o banco do legado. Alguém precisa sincronizar.

Duas regras ajudam:

- **Um dono por dado.** Cada informação é escrita num lugar só. O outro lado recebe cópia, nunca escreve.
- **Uma camada anticorrupção.** O novo conversa com o legado por um tradutor, e não herda nomes, códigos e regras tortas do sistema antigo. Para avisar, prefira [eventos](/artigos/eventos-e-mensageria/) com [Outbox](/artigos/outbox-pattern/) a gravar direto no banco do outro.

## A armadilha: nunca terminar

O Strangler Fig falha quando vira convivência eterna, como mostrei em [legado x modernização](/artigos/legado-x-modernizacao/). O time passa a manter dois sistemas, cada sincronização é um ponto de falha e o legado nunca morre.

Para não cair nisso:

- **Desenhe o destino antes da primeira fatia.** Estrangular tela por tela, copiando o que existe, só reproduz os remendos de anos.
- **Dê data para cada fatia** sair do legado, e para o legado ser desligado.
- **Desligue de verdade.** Na data, o legado para de receber tráfego e o banco vira arquivo de consulta.
- **Meça o que falta:** quantas rotas ainda vão para o legado. Esse número precisa cair todo mês.

## Quando usar, e quando não

Use quando o sistema é grande, crítico e não pode parar, e quando dá para interceptar as chamadas na frente dele.

Para sistema pequeno, a fachada é exagero: rode em paralelo por um tempo e vire de uma vez.

Também não vale ou quando ninguém consegue colocar nada na frente dele, como um processo batch fechado que só lê e grava arquivos. Aí o caminho é outro: entender as integrações e oferecer um contrato novo.

---

**Referências:** [Strangler Fig Application, de Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html); [Strangler Fig pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig); [Anti-corruption Layer pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer).
