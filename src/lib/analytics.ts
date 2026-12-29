/** Eventos do PostHog para links e trechos de código, em qualquer página do layout. */
export function trackInteractions() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href]');
    if (!link) return;

    if (link.hostname === 'wa.me') {
      window.posthog?.capture('whatsapp_link_clicked');
    } else if (link.protocol === 'tel:') {
      window.posthog?.capture('phone_link_clicked');
    } else if (link.pathname.endsWith('.vcf')) {
      window.posthog?.capture('contact_card_downloaded');
    } else if (/^https?:$/.test(link.protocol) && link.hostname !== location.hostname) {
      // Sem a query string: ela pode carregar texto de mensagem ou campanha.
      window.posthog?.capture(link.relList.contains('sponsored') ? 'sponsor_link_clicked' : 'outbound_link_clicked', {
        destination_host: link.hostname,
        destination_path: link.pathname,
      });
    }
  });

  document.addEventListener('copy', () => {
    const node = getSelection()?.anchorNode;
    const block = (node instanceof Element ? node : node?.parentElement)?.closest<HTMLElement>('pre');
    if (block) window.posthog?.capture('code_sample_copied', { language: block.dataset.language });
  });
}
