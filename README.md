# JMM Enxovais

Landing page da loja JMM Enxovais (Rua Bresser, 1281, São Paulo; `jmmenxovais.com.br`): uma experiência elegante e agradável no celular e no computador. **Não é um e-commerce** (pelo menos por enquanto).

## Stack

- [Vite](https://vite.dev) (servidor de desenvolvimento e build)
- [React](https://react.dev) 19 (componentes em `src/components/`)
- Pré-renderização no build: a página sai pronta em HTML e o React só "assume" no navegador (bom para SEO e para abrir rápido)
- CSS puro com tokens de cor em `:root`
- Fontes Outfit (títulos) e Nunito (texto) via Fontsource, servidas pelo próprio site
- Hospedagem: Hostgator (arquivos estáticos)

## Como rodar

Requisitos: Node.js 20.19+ ou 22.12+ (exigência do Vite 8) e npm.

```bash
npm install      # instala as dependências
npm run dev      # servidor local com recarregamento automático
npm run build    # gera a versão de produção em dist/
npm run preview  # testa localmente o conteúdo de dist/
```

## Estrutura

```
index.html             Casca da página: <head> (com {{marcadores}}) e <div id="raiz">
src/data/loja.js       Dados da loja: contatos, horários, categorias, galeria, marcas
src/data/links.js      Links derivados (WhatsApp, mapa, rota, Instagram)
src/App.jsx            Monta a página com as seções
src/components/        Uma seção por arquivo (Topo, Inicio, Categorias, Sobre, Galeria...)
src/hooks/, src/lib/   Comportamentos (surgir ao rolar, menu ativo, loja aberta/fechada)
src/main.jsx           Entrada do navegador
src/entry-server.jsx   Entrada do build para pré-renderizar o HTML
src/styles/main.css    Estilos e paleta
build/                 Plugin do <head> e script de pré-renderização
src/assets/         Imagens e fontes processadas pelo Vite
public/             Copiado sem alterações para dist/ (.htaccess, 404, robots, sitemap, ícones)
docs/               Documentação complementar
JMM imagens/        Originais de logos e fotos (não usados diretamente pelo site)
```

## Como atualizar o conteúdo

- Telefone, horários, marcas, categorias e galeria: editar `src/data/loja.js`.
- Textos das seções: editar o componente da seção em `src/components/`.
- Foto nova: salvar em `src/assets/images/` (WebP, até cerca de 900 px de largura, nome sem espaços nem acentos) e citar o arquivo em `loja.js`.
- Depois: `npm run build`, conferir com `npm run preview` e publicar.

## Documentação

- [PLAN.md](PLAN.md): etapas do scaffold até o deploy
- [docs/REQUISITOS.md](docs/REQUISITOS.md): o que o site precisa ter e o que falta informar
- [docs/MELHORIAS-FUTURAS.md](docs/MELHORIAS-FUTURAS.md): evoluções de longo prazo
- [docs/DEPLOY-HOSTGATOR.md](docs/DEPLOY-HOSTGATOR.md): como publicar na Hostgator
- [AGENTS.md](AGENTS.md): instruções para agentes de IA que trabalham no projeto

## Deploy (resumo)

Rodar `npm run build` e enviar **o conteúdo** de `dist/` (inclusive o `.htaccess`) para `public_html` na Hostgator.
