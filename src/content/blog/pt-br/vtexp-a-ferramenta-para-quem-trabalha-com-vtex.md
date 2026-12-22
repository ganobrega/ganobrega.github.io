---
title: "VTEXP — A ferramenta para quem trabalha com VTEX"
description: "Uma extensão open-source que melhora a experiência de desenvolvedores e de quem gerencia lojas na plataforma VTEX."
publishedAt: 2020-10-10
updatedAt: 2021-12-16
locale: pt-br
translationKey: vtexp
category: ferramenta
tags: [VTEX, Open Source, Web Development, Produtividade, Front End Development]
---

![VTEXP](/blog/vtexp/cover.png)

O VTEXP é uma extensão que melhora a experiência de desenvolvedores e até pessoas que lidam com o gerenciamento da plataforma.

Assim como existem extensões para melhorar sua experiência em sites como: Netflix Party, Picture-in-Picture Extension, e até mesmo aquelas extensões que customizam a página inicial do navegador. Foi pensado e criado o [VTEXP](https://vtexp.now.sh/) para melhorar a experiência na plataforma trazendo ferramentas que facilitam o gerenciamento do e-commerce.

## Projeto Open-Source no Github

O VTEXP nasceu de forma open-source criado por mim para facilitar o dia-a-dia de programadores e programadoras que desenvolvem na VTEX. O repositório está disponível no Github, entra lá e contribui com sugestões ou melhorias no código ❤️ ou fortalece com uma estrelinha ⭐️ no repositório, apoiando meu trabalho.

> **[ganobrega/vtexp](https://github.com/ganobrega/vtexp)** — A Browser extension for a better VTEX EXPerience.

## O que o VTEXP ajuda?

A convivência com desenvolvimento VTEX trás conhecimentos técnicos que muitas vezes só adquirimos com experiências de outras pessoas ou situações técnicas em que precisamos pesquisar no Google. Dessa forma pensei em problemas do cotidiano que facilitariam minha vida como programador e leigos a utilizar mais facilmente a plataforma.

### Menu de Atalhos

Para gerenciar uma conta na plataforma nós utilizamos o link do Painel Administrativo: `https://abcde.myvtex.com/admin`. É muito chato ficar trocando de link toda hora e deixar apenas o `/admin` para acessar o painel e interagir com o menu.

Pensando nesse problema, temos um menu interativo mais simples e fácil para navegar rapidamente entre as páginas do painel.

![Menu de atalhos do VTEXP](/blog/vtexp/menu-atalhos.gif)

**Como o menu do Painel Administrativo é meio confuso**, decidi mapear as páginas que mais interessavam e criar um novo menu. Assim a navegação ficou mais clara.

### Limpar o Cache

Você que trabalha em agência, já pediram pra você limpar o cache do navegador? Ou então esperar uns minutinhos pra aparecer uma alteração no site?

Pois é, temos o **terrivel cache de mil anos.** Isso não é nenhum problema. O cache é muito benéfico para o usuário e para a plataforma. Porém existem dois tipos de cache.

O **cache do servidor** e o **cache do navegador**.

O cache do navegador é um recurso do navegador que guarda arquivos do site como imagens, javascript, e css para a navegação no site ficar mais rápida, assim ele não precisa baixá-los novamente.

Já o cache do servidor é um recurso que fica nos servidores para entregar o código-fonte das páginas mais rapidamente, assim qualquer alteração no corpo da página leva um tempo para ser processada e armazenada em cache novamente.

Para limpar o cache do navegador podemos entrar com os comandos: `ctrl + shift + R` ou então colocar o interrogação e `v=123` no final do link do site, exemplo: `https://abcde.com.br/?v=1234` isso se chama versionamento por [Query String](https://en.wikipedia.org/wiki/Query_string).

Agora um truque para você **limpar o cache do servidor e forçá-lo a enviar uma nova versão da página** é acrescentando na [Query String](https://en.wikipedia.org/wiki/Query_string) o parâmetro: `utm_source`, como no exemplo: `https://abcde.com.br/?utm_source=1234`

**Agora o mais legal. O VTEXP facilita isso para você!**
O botão **Limpar Cache,** limpa o cache do servidor e te economiza tempo 😉.

![Botão de limpar cache no cabeçalho](/blog/vtexp/limpar-cache.png)

### Modo Dispositivo

Dependendo do projeto o site **Mobile** e o **Desktop** ficam separados. Veja esse [artigo](https://www.webcis.com.br/diferenca-entre-site-responsivo-e-site-mobile.html) sobre separação de sites para entender melhor.

Mas basicamente, para visualizarmos o site no modo Mobile temos que inserir o parâmetro `?mobile=4&uam=true` na [Query String](https://en.wikipedia.org/wiki/Query_string).

Também temos o modo Tablet, utilizando os parâmetro `?mobile=3&uam=true`.

Já para sair do modo Mobile/Tablet e voltar para o modo Desktop, podemos remover os parâmetro anteriores e apenas colocar `?uam=false`.

**Ouuu…** Você pode utilizar a barra de dispositivos e trocar entre modos com facilidade.

![Barra de dispositivos do VTEXP](/blog/vtexp/modo-dispositivo.gif)

## Já acabou? Calma, ainda tem mais!

A extensão é realmente pequena, mas que facilita o trabalho no dia-a-dia. Essa é apenas a versão 1.0, isso significa que o projeto acabou de nascer.

Mais funcionalidades serão acrescentadas ao longo do tempo, mas só para matar a curiosidade essas são algumas das features que estão por vir:

- Histórico de Ações (Possibilitando reverter alterações)
- Acompanhamento em tempo real de colaboradores utilizando o painel
- Customização do painel com melhorias
- Bookmark de contas

## Instalação

Acesse a página oficial da extensão no link abaixo para saber mais como fazer a instalação e uso dela.

> **[VTEXP](https://vtexp.now.sh/)** — A extensão que melhora sua experiência na plataforma VTEX.

Um forte abraço e até o próximo artigo! 😁
