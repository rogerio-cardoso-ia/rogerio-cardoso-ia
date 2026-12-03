---
title: "DNS e CDN: como o clique acha o servidor"
description: "O DNS traduz o nome do site para um endereço, e a CDN guarda cópias do site perto de quem acessa. Juntos, deixam a página rápida no mundo todo e seguram a vitrine de pé quando o servidor cai."
date: "2026-12-02"
cover: "nome → endereço → cópia perto"
tags: ["Engenharia", "Infraestrutura"]
audience: ["engenharia", "negocio"]
readingTime: 5
category: "Tecnologia"
interactive: "dns-flow"
summary: ["O DNS é a agenda da internet: transforma loja.com num endereço. O resolver do seu provedor guarda a resposta por um tempo (TTL), então só a primeira visita faz o caminho inteiro.", "A CDN guarda cópias do site em vários lugares do mundo. Cada pessoa é atendida pela cópia mais perto, e o servidor só trabalha quando a CDN não tem o que foi pedido.", "Os cuidados: o que é igual para todo mundo vai para a CDN, o que é de cada pessoa (carrinho, saldo) não. E antes de mudar de servidor, baixe o TTL."]
---

Você digita loja.com e a página aparece. Antes de qualquer pod, BFF ou banco trabalhar, duas peças já entraram em ação: o **DNS**, que descobre para onde ir, e a **CDN**, que muitas vezes responde sem nem chamar o servidor.

## DNS: a agenda da internet

Computadores se acham por números (o endereço IP). Pessoas lembram nomes. O DNS faz a tradução.

- **Resolver:** é o primeiro a quem o navegador pergunta. Normalmente é do seu provedor de internet, mas pode ser um público, como 1.1.1.1 ou 8.8.8.8. Ele guarda as respostas que já buscou.
- **DNS oficial (autoritativo):** é quem tem a resposta definitiva do domínio. É onde você cadastra "loja.com aponta para tal endereço".
- **TTL:** é por quanto tempo o resolver pode guardar a resposta. Com TTL de 300 segundos, por 5 minutos ninguém pergunta de novo ao DNS oficial.

Por isso a primeira visita faz o caminho inteiro e as seguintes são mais rápidas.

## CDN: cópias perto de quem acessa

Se o servidor da loja está em São Paulo, quem acessa de Lisboa espera o pedido atravessar o oceano, ida e volta. A CDN resolve isso guardando **cópias do site em vários pontos do mundo** (as bordas, ou edges).

- **HIT:** a borda tinha a cópia e respondeu na hora.
- **MISS:** a borda não tinha, buscou no servidor (a origem), entregou e guardou para o próximo.

No caso mais comum, o DNS da loja aponta para a CDN, e não direto para o servidor. A CDN é quem fica na frente.

## O que vai para a CDN, e o que não vai

- **Vai:** imagens, CSS, JavaScript, fontes, vídeos e páginas iguais para todo mundo. Quem decide quanto tempo a cópia vale é o cabeçalho `Cache-Control` que o servidor manda.
- **Não vai:** o que é de cada pessoa, como carrinho, saldo e dados de login. Isso passa direto pela CDN até o servidor.

Errar aqui é perigoso: se uma página com dados pessoais for guardada na CDN, o próximo visitante pode ver os dados de outra pessoa. Na dúvida, `Cache-Control: private` ou `no-store`.

## Bônus: a CDN segura a vitrine

- **Servidor caiu:** muitas CDNs podem entregar a última cópia guardada em vez de mostrar erro. A vitrine abre, e só o que depende do servidor fica fora. O cabeçalho `stale-if-error` é o que autoriza isso.
- **Pico de acesso:** a maioria dos pedidos para na borda. O servidor recebe só uma fração.
- **Segurança:** a CDN costuma absorver ataques de excesso de acesso (DDoS) e cuidar do certificado HTTPS.

Este site é um exemplo: ele é todo estático e servido pela borda da Cloudflare, então quase nada chega a um servidor.

## Os cuidados

- **Migração de servidor:** dias antes, baixe o TTL (por exemplo, para 60 segundos). Assim, quando você trocar o endereço, o mundo todo enxerga a mudança rápido. Depois da migração, suba de novo.
- **Publicou e não mudou:** a CDN ainda tem a cópia antiga. Ou você limpa o cache (purge), ou usa nomes de arquivo com versão, como `app.3f9a.js`, que mudam a cada publicação.
- **Erro de DNS derruba tudo:** se o DNS cair ou apontar errado, nada abaixo dele importa. Prefira um provedor de DNS confiável e tenha alerta para isso.

## Na prática

Dois comandos ajudam a enxergar o caminho:

```sh
# Para onde loja.com aponta, e o TTL da resposta
dig loja.com

# Veio da CDN? Procure cabeçalhos de cache, como Age, Cache-Control e o status de HIT ou MISS
curl -sI https://loja.com/logo.png
```

O nome do cabeçalho de HIT ou MISS muda de CDN para CDN. Na Cloudflare, por exemplo, é `cf-cache-status`.

---

**Referências:** [O que é DNS, Cloudflare](https://www.cloudflare.com/learning/dns/what-is-dns/); [Tipos de servidor de DNS, Cloudflare](https://www.cloudflare.com/pt-br/learning/dns/dns-server-types/); [O que é uma CDN, Cloudflare](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/); [RFC 5861: stale-if-error e stale-while-revalidate](https://www.rfc-editor.org/rfc/rfc5861).
