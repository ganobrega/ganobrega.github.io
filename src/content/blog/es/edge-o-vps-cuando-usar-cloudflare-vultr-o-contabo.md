---
title: "Edge o VPS: ¿cuándo usar Cloudflare, Vultr o Contabo?"
description: "El edge promete ejecutarse cerca de quien visita. Medí la distancia, y depende de dónde está tu público."
publishedAt: 2026-12-22
locale: es
translationKey: edge-ou-vps-cloudflare-vultr-contabo
category: analise
tags: [Cloudflare, Vultr, Contabo, Edge, VPS]
---

El edge promete una cosa: tu código cerca de quien visita. Decidí medir ese "cerca".

<div class="line-chart">
  <svg viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="50,98.6 150,98.3 250,65.4 350,62.0 450,42.0 550,17.1 650,10.3" /></svg>
  <ul>
    <li style="--y: 1.4%"><span class="line-plot"><span class="line-value">5 ms</span></span><span class="line-label">São Paulo <small>Vultr</small></span></li>
    <li style="--y: 1.7%"><span class="line-plot"><span class="line-value">6 ms</span></span><span class="line-label">Cloudflare <small>São Paulo</small></span></li>
    <li style="--y: 34.6%"><span class="line-plot"><span class="line-value">121 ms</span></span><span class="line-label">Miami <small>Vultr</small></span></li>
    <li style="--y: 38.0%"><span class="line-plot"><span class="line-value">133 ms</span></span><span class="line-label">Nueva Jersey <small>Vultr</small></span></li>
    <li style="--y: 58.0%"><span class="line-plot"><span class="line-value">203 ms</span></span><span class="line-label">Fráncfort <small>Vultr</small></span></li>
    <li style="--y: 82.9%"><span class="line-plot"><span class="line-value">290 ms</span></span><span class="line-label">Tokio <small>Vultr</small></span></li>
    <li style="--y: 89.7%"><span class="line-plot"><span class="line-value">314 ms</span></span><span class="line-label">Sídney <small>Vultr</small></span></li>
  </ul>
</div>

Desde mi computadora, Cloudflare responde en 6 ms. Un servidor común de Vultr, en São Paulo, responde en 5.

**Si tu público está cerca de São Paulo, el edge no es más rápido.** Cuanto más lejos esté, más vale el edge: cada punto de esa subida es alguien esperando.

## Entonces, ¿qué estás eligiendo?

Quién se despierta cuando se cae el servidor.

Con **Cloudflare**, nadie. Entregas el código y te olvidas de la máquina. A cambio, aceptas las reglas de la casa: 128 MB de memoria, sin hilos, sin programas nativos. Empieza gratis.

Con **Vultr**, tú. A cambio, la máquina es tuya: la base de datos al lado de la aplicación, procesos que no paran, cualquier lenguaje. En São Paulo, desde US$ 7,50 al mes.

Con **Contabo**, también tú, solo que más lejos. No tiene servidores en América del Sur, pero ofrece 8 GB de memoria desde € 5,76. Excelente para pruebas, copias de seguridad y todo lo que no tiene a nadie esperando del otro lado.

## Lo que yo haría

Empezaría en el edge. Cuando la aplicación pidiera un proceso continuo o una base de datos propia, pondría un VPS en São Paulo y dejaría a Cloudflare por delante.

No es edge **o** servidor. Es saber cuál de los dos necesita estar despierto.

<p class="note">Ping desde una única conexión, en Brasil; en otras ciudades el resultado cambia. No medí Contabo. Precios del 22/12/2026, sin impuestos; el de Contabo es el anunciado para los primeros 24 meses.</p>
