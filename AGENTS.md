# AGENTS.md

Instruções para agentes de IA (e pessoas) que trabalham neste repositório.

## Projeto

Landing page da loja física JMM Enxovais (Rua Bresser, 1281, São Paulo), no domínio `jmmenxovais.com.br`. Requisitos em [docs/REQUISITOS.md](docs/REQUISITOS.md). Não é e-commerce: sem carrinho, pagamento, login ou backend, a menos que o dono do projeto peça. Hospedagem na Hostgator (Plano P).

## Stack

- Vite + React 19 (JSX, sem TypeScript) + CSS puro
- Dependências: `react`, `react-dom`, `@vitejs/plugin-react` e as fontes do Fontsource. Não adicionar outras sem justificar e combinar antes.
- Produção é **somente estática**: não há Node.js no servidor. O `npm run build` pré-renderiza a página (React no servidor de build) e o navegador só hidrata.

## Comandos

- `npm run dev`: desenvolvimento
- `npm run build`: gera `dist/`
- `npm run preview`: confere o build

Antes de dar uma tarefa por concluída, `npm run build` deve passar.

## Estrutura

- `index.html`: casca com o `<head>` (`{{marcadores}}`) e `<div id="raiz"><!--app--></div>`
- `src/data/loja.js`: fonte única dos dados da loja; não repetir telefone, endereço ou horários nos componentes. Links derivados em `src/data/links.js`. A lista `marcas` traz só as mais conhecidas (a loja trabalha com outras): nunca exibir a quantidade como se fosse o total; no texto, usar "diversas marcas"
- `src/App.jsx` e `src/components/`: uma seção por componente. Ordem atual: Início (foto em faixa de ponta a ponta, não em formato de arco/porta), Categorias, Sobre, Marcas, Localização, Contato. A galeria foi removida a pedido do cliente; não recriar
- `src/hooks/`, `src/lib/`: comportamentos (surgir ao rolar, menu ativo, loja aberta agora)
- `src/main.jsx` (navegador) e `src/entry-server.jsx` (build)
- `build/html-loja.js`: plugin do Vite que preenche o `<head>` (marcador desconhecido quebra o build)
- `build/prerender.js`: insere o HTML gerado pelo React em `dist/index.html`. O conteúdo fica no HTML, sem depender de JavaScript
- `src/styles/main.css`, `src/assets/images/`
- `public/`: copiado como está para `dist/` (`.htaccess`, `404.html`, `robots.txt`, `sitemap.xml`, ícones, `og.jpg`)
- `docs/`: documentação complementar

## Convenções

- Idioma: documentação e conteúdo do site em **português (pt-BR)**.
- Mobile-first: estilizar primeiro para telas pequenas e ampliar com `min-width`.
- Acessibilidade: HTML semântico, `alt` nas imagens, contraste adequado, navegação por teclado, respeitar `prefers-reduced-motion`.
- Performance: imagens otimizadas (WebP/AVIF), carregamento tardio abaixo da dobra, pouco JavaScript.
- Fontes hospedadas no próprio site via Fontsource (`@fontsource-variable/outfit` e `@fontsource-variable/nunito`, licença OFL): Outfit (títulos, geométrica como o "JMM" do logo) e Nunito (texto, arredondada como o "enxovais").
- Renderização no build e no navegador precisa dar o mesmo HTML: o que depende de relógio ou do navegador (loja aberta, dia de hoje, ano) só aparece depois de montar (`useMontado`). Imagens entram por `imagem('arquivo.webp')` de `src/lib/imagens.js`.
- `base: '/'` no Vite: o site fica na raiz do domínio.
- O mapa é um `iframe` do Google Maps, sem chave de API.
- Cores e tokens em variáveis CSS (`:root`). Marca: azul `#415a78` (`--azul-600`), rosa `#ea4b67` (`--rosa-500`, não serve para texto pequeno: contraste 3,7:1; para texto e botões usar `--rosa-700` `#c42f4d`, 5,4:1). Paleta completa em [docs/REQUISITOS.md](docs/REQUISITOS.md).
- `JMM imagens/` guarda os originais: não editar nem referenciar no código. Copiar o que for usado para `src/assets/images/`, otimizado e com nome em minúsculas, sem espaços nem acentos. Logos de marcas: originais em `JMM imagens/marcas/`; a versão do site é `marca-<nome>.webp` (ou `.svg` quando o original é vetor), sem fundo, sem margem sobrando e com cerca de 160px de altura. Se alguém deixar originais em `src/assets/images/`, mover para `JMM imagens/`: tudo nessa pasta vai para o `dist/` (via `import.meta.glob`), mesmo sem uso.
- Não inventar dados da loja (telefone, horários, marcas, história). Se faltar, perguntar.
- Imagens e fontes em `src/assets/` (ganham hash no nome). Arquivos em `public/` não têm hash e podem ficar presos no cache definido no `.htaccess`.
- Nunca commitar segredos (`.env`, senhas de FTP/cPanel). Tudo que usa o prefixo `VITE_` fica visível no navegador.
- Commits e push somente quando solicitados.
- Mensagens de commit no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/): `tipo(escopo opcional): descrição`, com o tipo em inglês (`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `chore`, `build`) e a descrição em português, no presente ("adiciona", "corrige") e em minúsculas, sem ponto final. Ex.: `feat(marcas): adiciona logos de todas as marcas`. Escopos comuns: o nome da seção (`inicio`, `sobre`, `marcas`, `contato`), `dados`, `build`, `deploy`. Corpo opcional explicando o porquê.

## Deploy

Enviar o conteúdo de `dist/` para `public_html`. Detalhes em [docs/DEPLOY-HOSTGATOR.md](docs/DEPLOY-HOSTGATOR.md). Nunca editar arquivos direto no servidor: a fonte é este repositório.

## Manutenção da documentação

A cada mudança relevante, atualizar `README.md`, `AGENTS.md` e o checklist do `PLAN.md`.

## Em aberto

Ver "Informações pendentes" em [docs/REQUISITOS.md](docs/REQUISITOS.md). Pedido em aberto: mostrar os últimos posts do Instagram no fim da página. O embed de perfil (`instagram.com/<perfil>/embed`) não carregou os posts nos testes (dez/2026), e a API básica do Instagram foi desativada em dez/2024; o caminho ainda depende de decisão do cliente (serviço de feed, posts escolhidos à mão ou só um link para o perfil). Ideias para depois em [docs/MELHORIAS-FUTURAS.md](docs/MELHORIAS-FUTURAS.md).
