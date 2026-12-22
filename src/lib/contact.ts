// Número dedicado a contato profissional.
export const phone = {
  display: '+55 (11) 94496-6441',
  e164: '+5511944966441',
  whatsapp: 'https://wa.me/5511944966441',
};

/** Cartão de contato (vCard 3.0): vai no QR code e no arquivo que o celular salva. Sem acentos, para qualquer leitor entender. */
export const vcard = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Nobrega;Gabriel;;;',
  'FN:Gabriel Nobrega',
  'TITLE:Senior Full Stack Developer',
  `TEL;TYPE=CELL:${phone.e164}`,
  'URL:https://ganobrega.github.io/',
  'END:VCARD',
  '',
].join('\r\n');

/** O que faço, em uma frase: aparece em /share/ e no verso do cartão de visitas. */
export const services = {
  'pt-br': 'Lojas na VTEX, sites e sistemas em React e Next.js.',
  en: 'VTEX stores, websites, and systems in React and Next.js.',
  es: 'Tiendas en VTEX, sitios y sistemas en React y Next.js.',
};
