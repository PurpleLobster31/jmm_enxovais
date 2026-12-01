// Mapeia o nome do arquivo (como em loja.js) para a URL final, com hash, gerada pelo Vite.
const arquivos = import.meta.glob('../assets/images/*.{webp,avif,jpg,png,svg}', {
  eager: true,
  import: 'default',
});

const porNome = Object.fromEntries(
  Object.entries(arquivos).map(([caminho, url]) => [caminho.split('/').pop(), url]),
);

export function imagem(nome) {
  const url = porNome[nome];
  if (!url) throw new Error(`Imagem não encontrada em src/assets/images/: ${nome}`);
  return url;
}
