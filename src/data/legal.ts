import { phone } from '../lib/contact';
import type { Locale } from '../lib/i18n';

/**
 * Privacidade e termos. Os textos descrevem o que o código faz: ao mudar o que o site guarda, envia ou
 * carrega de fora (pixel de anúncio, análise de visitas, PUBLIC_CHAT_API_URL), atualize aqui e a data.
 */
export const legalUpdated = new Date('2026-12-22T12:00:00Z');

type Section = { title: string; body: string[] };
type Doc = { title: string; lead: string; sections: Section[] };

// Com a API no ar, o formulário grava a mensagem e o site conta visitas. Sem ela, nada disso acontece.
const api = Boolean(import.meta.env.PUBLIC_API_URL);
const link = (href: string, text: string) => `<a href="${href}" rel="noopener">${text}</a>`;
const github = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement';
const whatsapp = 'https://www.whatsapp.com/legal/privacy-policy';
const cloudflare = 'https://www.cloudflare.com/privacypolicy/';

export const privacy: Record<Locale, Doc> = {
  'pt-br': {
    title: 'Privacidade',
    lead: 'Este site não usa cookies, não mostra anúncios que rastreiam e não acompanha você pela internet. Aqui está o pouco que acontece com os seus dados.',
    sections: [
      { title: 'Quem responde por este site', body: [`Gabriel Nobrega de Azevedo, em São Paulo, Brasil. Para qualquer assunto de privacidade, fale comigo pelo ${link(phone.whatsapp, 'WhatsApp')}.`] },
      { title: 'O que fica no seu navegador', body: [
        'O tema (claro ou escuro) e a aparência do currículo, para o site lembrar da sua escolha. Isso não sai do seu aparelho, e você apaga limpando os dados do site no navegador.',
        'A conversa com o assistente ⚡ também fica no seu aparelho: ele responde com uma busca local ou com a IA do próprio navegador. A conversa some quando você sai ou recarrega a página.',
      ] },
      { title: 'O que outros serviços recebem', body: [
        `<strong>GitHub.</strong> O site é hospedado no GitHub Pages, que registra o endereço IP de quem visita, por segurança. A página de estatísticas também carrega imagens do GitHub. Eu não tenho acesso a esses registros. Veja a ${link(github, 'política do GitHub')}.`,
        `<strong>WhatsApp.</strong> Só quando você toca em um botão de conversa. Eu recebo o seu número, o seu nome de perfil e o que você escrever. Se você veio de um anúncio, a mensagem já vem com o nome dele, e você pode apagar antes de enviar. Vale a ${link(whatsapp, 'política do WhatsApp')}.`,
        'Esses serviços podem guardar dados fora do Brasil. Os links para outros sites seguem as regras de cada um.',
      ] },
      { title: 'Formulário de contato', body: api ? [
        `Guardo o seu nome, o contato que você deixou, o assunto, o texto, o idioma e a data, só para responder. As mensagens ficam em um banco de dados da ${link(cloudflare, 'Cloudflare')}. Apago depois de responder ou quando você pedir.`,
        'Para evitar spam, junto vai um código gerado a partir do seu IP e do navegador. O IP não é gravado, e a chave que gera o código é apagada no dia seguinte.',
      ] : ['O formulário não grava nada no site: ele monta a mensagem e abre o WhatsApp, para você revisar e enviar.'] },
      ...(api ? [{ title: 'Contagem de visitas', body: ['Conto as visitas sem cookies e sem saber quem visitou. Guardo só totais por dia: pessoas, páginas abertas, de que site ou campanha vieram, país e se era celular ou computador. Um total não se liga ao outro.', 'Para não contar a mesma visita duas vezes no dia, guardo um código gerado a partir do IP, do navegador e da página. Ele é apagado na limpeza diária, e o IP não é gravado.'] }] : []),
      { title: 'Por que posso usar esses dados', body: ['Uso a sua mensagem para responder ao que você pediu. Os registros de acesso e as proteções contra abuso se apoiam no interesse legítimo de manter o site seguro' + (api ? ' e de saber o que é lido' : '') + '. Não vendo dados nem uso para publicidade.'] },
      { title: 'Seus direitos', body: ['Pela Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018), você pode pedir para saber o que tenho sobre você, corrigir, apagar, receber uma cópia ou se opor ao uso. Quem está na União Europeia tem direitos parecidos pelo GDPR.', `Peça pelo ${link(phone.whatsapp, 'WhatsApp')}. Se a resposta não resolver, você pode procurar a ${link('https://www.gov.br/anpd/', 'Autoridade Nacional de Proteção de Dados (ANPD)')} ou, na União Europeia, a autoridade do seu país.`] },
      { title: 'Mudanças', body: ['Se o site passar a tratar dados de outro jeito, este texto muda antes, com uma nova data no topo.'] },
    ],
  },
  en: {
    title: 'Privacy',
    lead: 'This site uses no cookies, shows no tracking ads, and does not follow you around the internet. Here is the little that happens with your data.',
    sections: [
      { title: 'Who is responsible for this site', body: [`Gabriel Nobrega de Azevedo, in São Paulo, Brazil. For any privacy matter, reach me on ${link(phone.whatsapp, 'WhatsApp')}.`] },
      { title: 'What stays in your browser', body: [
        'The theme (light or dark) and the look of the resume, so the site remembers your choice. This never leaves your device, and you can erase it by clearing the site data in your browser.',
        'The conversation with the ⚡ assistant also stays on your device: it answers with a local search or with the browser’s own AI. The conversation disappears when you leave or reload the page.',
      ] },
      { title: 'What other services receive', body: [
        `<strong>GitHub.</strong> The site is hosted on GitHub Pages, which logs visitors’ IP addresses for security. The stats page also loads images from GitHub. I have no access to those logs. See ${link(github, 'GitHub’s policy')}.`,
        `<strong>WhatsApp.</strong> Only when you tap a chat button. I receive your number, your profile name, and what you write. If you came from an ad, the message already includes its name, and you can delete it before sending. ${link(whatsapp, 'WhatsApp’s policy')} applies.`,
        'These services may store data outside Brazil. Links to other sites follow each site’s own rules.',
      ] },
      { title: 'Contact form', body: api ? [
        `I keep your name, the contact you left, the subject, the text, the language, and the date, only to reply. Messages are stored in a ${link(cloudflare, 'Cloudflare')} database. I delete them after replying or whenever you ask.`,
        'To prevent spam, a code generated from your IP and browser goes with it. The IP is not stored, and the key that generates the code is deleted the next day.',
      ] : ['The form stores nothing on the site: it puts the message together and opens WhatsApp, for you to review and send.'] },
      ...(api ? [{ title: 'Visit counts', body: ['I count visits without cookies and without knowing who visited. I only keep daily totals: people, pages opened, which site or campaign they came from, country, and whether it was a phone or a computer. One total is not linked to another.', 'To avoid counting the same visit twice in a day, I keep a code generated from the IP, the browser, and the page. It is deleted in the daily cleanup, and the IP is not stored.'] }] : []),
      { title: 'Why I can use this data', body: ['I use your message to answer what you asked. Access logs and abuse protection rely on the legitimate interest of keeping the site secure' + (api ? ' and knowing what gets read' : '') + '. I do not sell data or use it for advertising.'] },
      { title: 'Your rights', body: ['Under Brazil’s General Data Protection Law (LGPD, Law 13,709/2018), you can ask to know what I hold about you, correct it, delete it, receive a copy, or object to its use. People in the European Union have similar rights under the GDPR.', `Ask me on ${link(phone.whatsapp, 'WhatsApp')}. If my answer does not solve it, you can contact ${link('https://www.gov.br/anpd/', 'Brazil’s data protection authority (ANPD)')} or, in the European Union, the authority in your country.`] },
      { title: 'Changes', body: ['If the site starts handling data in another way, this text changes first, with a new date at the top.'] },
    ],
  },
  es: {
    title: 'Privacidad',
    lead: 'Este sitio no usa cookies, no muestra anuncios que rastrean y no te sigue por internet. Aquí está lo poco que pasa con tus datos.',
    sections: [
      { title: 'Quién responde por este sitio', body: [`Gabriel Nobrega de Azevedo, en São Paulo, Brasil. Para cualquier asunto de privacidad, escríbeme por ${link(phone.whatsapp, 'WhatsApp')}.`] },
      { title: 'Lo que queda en tu navegador', body: [
        'El tema (claro u oscuro) y la apariencia del currículum, para que el sitio recuerde tu elección. Eso no sale de tu dispositivo, y lo borras limpiando los datos del sitio en el navegador.',
        'La conversación con el asistente ⚡ también queda en tu dispositivo: responde con una búsqueda local o con la IA del propio navegador. La conversación desaparece cuando sales o recargas la página.',
      ] },
      { title: 'Lo que reciben otros servicios', body: [
        `<strong>GitHub.</strong> El sitio está alojado en GitHub Pages, que registra la dirección IP de quien lo visita, por seguridad. La página de estadísticas también carga imágenes de GitHub. Yo no tengo acceso a esos registros. Consulta la ${link(github, 'política de GitHub')}.`,
        `<strong>WhatsApp.</strong> Solo cuando tocas un botón de conversación. Recibo tu número, tu nombre de perfil y lo que escribas. Si llegaste por un anuncio, el mensaje ya trae su nombre, y puedes borrarlo antes de enviar. Se aplica la ${link(whatsapp, 'política de WhatsApp')}.`,
        'Estos servicios pueden guardar datos fuera de Brasil. Los enlaces a otros sitios siguen las reglas de cada uno.',
      ] },
      { title: 'Formulario de contacto', body: api ? [
        `Guardo tu nombre, el contacto que dejaste, el asunto, el texto, el idioma y la fecha, solo para responder. Los mensajes quedan en una base de datos de ${link(cloudflare, 'Cloudflare')}. Los borro después de responder o cuando me lo pidas.`,
        'Para evitar el spam, se guarda también un código generado a partir de tu IP y del navegador. La IP no se guarda, y la clave que genera el código se borra al día siguiente.',
      ] : ['El formulario no guarda nada en el sitio: arma el mensaje y abre WhatsApp, para que lo revises y lo envíes.'] },
      ...(api ? [{ title: 'Conteo de visitas', body: ['Cuento las visitas sin cookies y sin saber quién visitó el sitio. Solo guardo totales por día: personas, páginas abiertas, de qué sitio o campaña llegaron, país y si era móvil o computadora. Un total no se vincula con otro.', 'Para no contar la misma visita dos veces en el día, guardo un código generado a partir de la IP, del navegador y de la página. Se borra en la limpieza diaria, y la IP no se guarda.'] }] : []),
      { title: 'Por qué puedo usar estos datos', body: ['Uso tu mensaje para responder a lo que pediste. Los registros de acceso y las protecciones contra abusos se apoyan en el interés legítimo de mantener el sitio seguro' + (api ? ' y de saber qué se lee' : '') + '. No vendo datos ni los uso para publicidad.'] },
      { title: 'Tus derechos', body: ['Según la Ley General de Protección de Datos de Brasil (LGPD, Ley 13.709/2018), puedes pedir saber qué tengo sobre ti, corregirlo, borrarlo, recibir una copia u oponerte a su uso. Quien está en la Unión Europea tiene derechos parecidos por el RGPD.', `Pídelo por ${link(phone.whatsapp, 'WhatsApp')}. Si la respuesta no lo resuelve, puedes acudir a la ${link('https://www.gov.br/anpd/', 'autoridad brasileña de protección de datos (ANPD)')} o, en la Unión Europea, a la autoridad de tu país.`] },
      { title: 'Cambios', body: ['Si el sitio pasa a tratar los datos de otra forma, este texto cambia antes, con una nueva fecha arriba.'] },
    ],
  },
};

const repo = 'https://github.com/ganobrega';
export const terms: Record<Locale, Doc> = {
  'pt-br': {
    title: 'Termos de uso',
    lead: 'As regras para usar este site, em linguagem simples. Ao navegar por ele, você concorda com elas.',
    sections: [
      { title: 'O que é este site', body: ['Um site pessoal, com artigos, portfólio e contato de Gabriel Nobrega de Azevedo. O acesso é gratuito e não pede cadastro.'] },
      { title: 'Usar o conteúdo', body: [
        'Textos, desenhos e fotos são meus, salvo quando indico outra origem. Você pode compartilhar os links e citar trechos, com o meu nome e o link do artigo. Para republicar ou traduzir um artigo inteiro, me peça antes.',
        'Os exemplos de código dos artigos podem ser usados nos seus projetos, sem custo e sem garantia.',
        `Os projetos do ${link(repo, 'meu GitHub')} seguem a licença de cada repositório.`,
      ] },
      { title: 'Sobre o que está escrito', body: [
        'Os artigos são a minha opinião e a minha experiência, na data em que foram escritos. Preços, versões e resultados de testes mudam. Confira na fonte antes de decidir algo importante.',
        'O assistente ⚡ responde de forma automática e pode errar. O que ele diz não é proposta nem compromisso meu.',
      ] },
      { title: 'Marcas e outros sites', body: ['Marcas e logotipos citados pertencem aos seus donos, e citá-los não significa parceria. Não controlo os sites para onde os links levam.'] },
      { title: 'Contratar um trabalho', body: ['Nada aqui é uma proposta comercial. Prazo, preço e responsabilidades de um projeto são combinados à parte, por escrito.'] },
      { title: 'O que não pode', body: ['Tentar invadir ou derrubar o site, enviar spam pelos canais de contato ou se passar por mim usando o conteúdo ou o cartão de visitas.'] },
      { title: 'Responsabilidade', body: ['O site é oferecido como está, e pode sair do ar ou mudar sem aviso. Dentro do que a lei permite, não respondo por prejuízos causados pelo uso das informações. Isso não retira nenhum direito que a lei garante a você.'] },
      { title: 'Lei e mudanças', body: ['Valem as leis do Brasil. Se estes termos mudarem, a data no topo muda junto.', `Ficou com dúvida? Fale comigo pelo ${link(phone.whatsapp, 'WhatsApp')}.`] },
    ],
  },
  en: {
    title: 'Terms of use',
    lead: 'The rules for using this site, in plain language. By browsing it, you agree to them.',
    sections: [
      { title: 'What this site is', body: ['A personal site, with articles, a portfolio, and contact details for Gabriel Nobrega de Azevedo. Access is free and requires no sign-up.'] },
      { title: 'Using the content', body: [
        'Texts, drawings, and photos are mine, unless I state another source. You can share the links and quote excerpts, with my name and a link to the article. To republish or translate a whole article, ask me first.',
        'The code examples in the articles can be used in your projects, free of charge and without warranty.',
        `The projects on ${link(repo, 'my GitHub')} follow the license of each repository.`,
      ] },
      { title: 'About what is written here', body: [
        'The articles are my opinion and my experience, on the date they were written. Prices, versions, and test results change. Check the source before deciding something important.',
        'The ⚡ assistant answers automatically and can be wrong. What it says is not an offer or a commitment from me.',
      ] },
      { title: 'Brands and other sites', body: ['The brands and logos mentioned belong to their owners, and mentioning them does not mean a partnership. I do not control the sites that links lead to.'] },
      { title: 'Hiring me', body: ['Nothing here is a commercial proposal. A project’s deadline, price, and responsibilities are agreed separately, in writing.'] },
      { title: 'What is not allowed', body: ['Trying to break into or take down the site, sending spam through the contact channels, or impersonating me using the content or the business card.'] },
      { title: 'Liability', body: ['The site is provided as is, and may go offline or change without notice. As far as the law allows, I am not liable for losses caused by using the information. This does not remove any right the law guarantees you.'] },
      { title: 'Law and changes', body: ['The laws of Brazil apply. If these terms change, the date at the top changes too.', `Any questions? Reach me on ${link(phone.whatsapp, 'WhatsApp')}.`] },
    ],
  },
  es: {
    title: 'Términos de uso',
    lead: 'Las reglas para usar este sitio, en lenguaje sencillo. Al navegar por él, las aceptas.',
    sections: [
      { title: 'Qué es este sitio', body: ['Un sitio personal, con artículos, portafolio y contacto de Gabriel Nobrega de Azevedo. El acceso es gratuito y no pide registro.'] },
      { title: 'Usar el contenido', body: [
        'Los textos, dibujos y fotos son míos, salvo cuando indico otro origen. Puedes compartir los enlaces y citar fragmentos, con mi nombre y el enlace del artículo. Para volver a publicar o traducir un artículo entero, pídemelo antes.',
        'Los ejemplos de código de los artículos se pueden usar en tus proyectos, sin costo y sin garantía.',
        `Los proyectos de ${link(repo, 'mi GitHub')} siguen la licencia de cada repositorio.`,
      ] },
      { title: 'Sobre lo que está escrito', body: [
        'Los artículos son mi opinión y mi experiencia, en la fecha en que se escribieron. Los precios, las versiones y los resultados de las pruebas cambian. Consulta la fuente antes de decidir algo importante.',
        'El asistente ⚡ responde de forma automática y puede equivocarse. Lo que dice no es una oferta ni un compromiso mío.',
      ] },
      { title: 'Marcas y otros sitios', body: ['Las marcas y logotipos citados pertenecen a sus dueños, y citarlos no significa que haya una alianza. No controlo los sitios a los que llevan los enlaces.'] },
      { title: 'Contratar un trabajo', body: ['Nada aquí es una propuesta comercial. El plazo, el precio y las responsabilidades de un proyecto se acuerdan aparte, por escrito.'] },
      { title: 'Lo que no se permite', body: ['Intentar entrar sin permiso o tumbar el sitio, enviar spam por los canales de contacto o hacerse pasar por mí usando el contenido o la tarjeta de presentación.'] },
      { title: 'Responsabilidad', body: ['El sitio se ofrece tal como está, y puede salir de línea o cambiar sin aviso. Dentro de lo que permite la ley, no respondo por pérdidas causadas por el uso de la información. Esto no quita ningún derecho que la ley te garantiza.'] },
      { title: 'Ley y cambios', body: ['Se aplican las leyes de Brasil. Si estos términos cambian, la fecha de arriba cambia también.', `¿Tienes dudas? Escríbeme por ${link(phone.whatsapp, 'WhatsApp')}.`] },
    ],
  },
};
