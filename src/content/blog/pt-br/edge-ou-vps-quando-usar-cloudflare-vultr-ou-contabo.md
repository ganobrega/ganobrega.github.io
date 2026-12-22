---
title: "Edge ou VPS: quando usar Cloudflare, Vultr ou Contabo?"
description: "O edge promete rodar perto de quem acessa. Medi a distância, e ela depende de onde está o seu público."
publishedAt: 2026-12-22
locale: pt-br
translationKey: edge-ou-vps-cloudflare-vultr-contabo
category: analise
tags: [Cloudflare, Vultr, Contabo, Edge, VPS]
---

O edge promete uma coisa: seu código perto de quem acessa. Resolvi medir o "perto".

<div class="line-chart">
  <svg viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="50,98.6 150,98.3 250,65.4 350,62.0 450,42.0 550,17.1 650,10.3" /></svg>
  <ul>
    <li style="--y: 1.4%"><span class="line-plot"><span class="line-value">5 ms</span></span><span class="line-label">São Paulo <small>Vultr</small></span></li>
    <li style="--y: 1.7%"><span class="line-plot"><span class="line-value">6 ms</span></span><span class="line-label">Cloudflare <small>São Paulo</small></span></li>
    <li style="--y: 34.6%"><span class="line-plot"><span class="line-value">121 ms</span></span><span class="line-label">Miami <small>Vultr</small></span></li>
    <li style="--y: 38.0%"><span class="line-plot"><span class="line-value">133 ms</span></span><span class="line-label">Nova Jersey <small>Vultr</small></span></li>
    <li style="--y: 58.0%"><span class="line-plot"><span class="line-value">203 ms</span></span><span class="line-label">Frankfurt <small>Vultr</small></span></li>
    <li style="--y: 82.9%"><span class="line-plot"><span class="line-value">290 ms</span></span><span class="line-label">Tóquio <small>Vultr</small></span></li>
    <li style="--y: 89.7%"><span class="line-plot"><span class="line-value">314 ms</span></span><span class="line-label">Sydney <small>Vultr</small></span></li>
  </ul>
</div>

Do meu computador, a Cloudflare responde em 6 ms. Um servidor comum da Vultr, em São Paulo, responde em 5.

**Se o seu público está perto de São Paulo, o edge não é mais rápido.** Quanto mais longe ele estiver, mais o edge vale: cada ponto daquela subida é alguém esperando.

## Então o que você está escolhendo?

Quem acorda quando o servidor cai.

Na **Cloudflare**, ninguém. Você entrega o código e esquece a máquina. Em troca, aceita as regras da casa: 128 MB de memória, sem threads, sem programas nativos. Começa de graça.

Na **Vultr**, você. Em troca, a máquina é sua: o banco ao lado da aplicação, processos que não param, qualquer linguagem. Em São Paulo, a partir de US$ 7,50 por mês.

Na **Contabo**, também você, só que mais longe. Ela não tem servidor na América do Sul, mas entrega 8 GB de memória a partir de € 5,76. Ótima para testes, backups e tudo que não tem ninguém esperando do outro lado.

## O que eu faria

Começaria no edge. Quando a aplicação pedisse um processo contínuo ou um banco próprio, colocaria um VPS em São Paulo e deixaria a Cloudflare na frente.

Não é edge **ou** servidor. É saber qual dos dois precisa estar acordado.

<p class="note">Ping a partir de uma única conexão, no Brasil; em outras cidades o resultado muda. Não medi a Contabo. Preços de 22/12/2026, sem impostos; o da Contabo é o anunciado para os primeiros 24 meses.</p>
