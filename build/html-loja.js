// Plugin do Vite: preenche os {{marcadores}} do <head> do index.html com os dados de src/data/loja.js.
// O conteúdo da página vem dos componentes React (pré-renderizados no build por build/prerender.js).
import { loja } from '../src/data/loja.js';
import { linkInstagram } from '../src/data/links.js';

const esc = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const { endereco: e, whatsapp: w } = loja;

// Dados estruturados para o Google (loja local).
const schema = {
  '@context': 'https://schema.org',
  '@type': 'HomeGoodsStore',
  name: loja.nome,
  url: loja.url,
  image: `${loja.url}/og.jpg`,
  telephone: `+${w.numero}`,
  foundingDate: String(loja.desde),
  address: {
    '@type': 'PostalAddress',
    streetAddress: e.rua,
    addressLocality: e.cidade,
    addressRegion: e.uf,
    postalCode: e.cep,
    addressCountry: 'BR',
  },
  openingHoursSpecification: loja.horarios.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.schema,
    opens: h.abre,
    closes: h.fecha,
  })),
  sameAs: [linkInstagram],
};

const valores = {
  desde: loja.desde,
  url: loja.url,
  rua: e.rua,
};

const blocos = {
  schema: `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
};

export default function htmlLoja() {
  return {
    name: 'html-loja',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html.replace(/\{\{(\w+)\}\}/g, (_, chave) => {
          if (chave in blocos) return blocos[chave];
          if (chave in valores) return esc(valores[chave]);
          throw new Error(`Marcador desconhecido no index.html: {{${chave}}}`);
        }),
    },
  };
}
