---
title: "Strangler Fig: trocar o legado em fatias, sem virar convivência eterna"
description: "Uma fachada na frente do legado passa a mandar uma funcionalidade de cada vez para o sistema novo. Funciona quando cada fatia tem destino e data, e o legado tem dia marcado para ser desligado."
date: "2026-12-06"
cover: "fatia por fatia"
tags: ["Engenharia", "Arquitetura"]
audience: ["engenharia", "negocio"]
readingTime: 6
category: "Tecnologia"
interactive: "strangler-flow"
summary: ["Em vez de reescrever tudo de uma vez, coloque uma fachada na frente do legado e mande uma funcionalidade de cada vez para o sistema novo. Quem usa continua chamando o mesmo endereço.", "Se a fatia nova falhar, voltar é mudar uma regra no roteador. O risco de cada troca fica pequeno.", "A armadilha é a convivência eterna: dado em dois lugares e dois sistemas para manter. Cada fatia precisa de destino e data, e o legado de um dia para ser desligado."]
---

Reescrever um sistema legado inteiro, para trocar tudo num grande dia de virada, é o projeto que mais atrasa e mais estoura orçamento na área. O Strangler Fig propõe o contrário: **trocar em fatias, com o sistema rodando**.

O nome vem de uma figueira que nasce em cima de outra árvore, cresce em volta dela e, anos depois, fica de pé sozinha. Martin Fowler usou a imagem em 2004.

## A fachada na frente

O primeiro passo não tem nada de sistema novo. Você coloca uma **fachada** na frente do legado: um API gateway, um proxy ou o próprio [BFF](/artigos/bff-backend-for-frontend/). No começo, ela só repassa tudo.

Parece pouco, mas muda o jogo: agora existe **um ponto único** onde dá para decidir quem atende cada rota. App, parceiros e integrações continuam chamando o mesmo endereço.

## Uma fatia de cada vez

Escolha uma funcionalidade com borda clara, por exemplo o cadastro de clientes. Construa no sistema novo, com banco próprio, e mude a regra do roteador: `/clientes` vai para o novo, o resto continua no legado.

Boas primeiras fatias:

- **Têm pouca dependência** do resto do legado.
- **Doem hoje:** mudam muito, são lentas ou ninguém quer mexer.
- **Dão para medir:** dá para comparar erro e tempo de resposta antes e depois.

Se a fatia nova falhar, voltar é mudar a regra de volta. Sem deploy de emergência, sem madrugada.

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

Não vale quando o sistema é pequeno o bastante para trocar de uma vez com segurança, ou quando ninguém consegue colocar nada na frente dele, como um processo batch fechado que só lê e grava arquivos. Aí o caminho é outro: entender as integrações e oferecer um contrato novo.

---

**Referências:** [Strangler Fig Application, de Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html); [Strangler Fig pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig); [Anti-corruption Layer pattern, Microsoft Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer).
