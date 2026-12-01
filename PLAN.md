# Plano do projeto: do scaffold ao deploy

## Fase 1 — Scaffold
- [x] Estrutura de pastas e arquivos base
- [x] Vite configurado
- [x] README, AGENTS.md, .gitignore, .editorconfig
- [x] Guia inicial de deploy na Hostgator
- [x] Primeiro commit
- [x] Repositório remoto (ex.: GitHub), se desejado

## Fase 2 — Requisitos e tecnologia
- [x] Objetivo principal da página
- [x] Seções
- [x] Logo e fotos (`JMM imagens/`)
- [x] Contatos, horários, marcas e dados para o texto "Sobre"
- [x] Cores da marca
- [x] Tipografia (Outfit e Nunito, trocadas em 26/11/2026)
- [x] Contato por WhatsApp e Instagram, sem formulário
- [x] Analytics e implicações de LGPD
- [x] Tecnologias: React com pré-renderização no build, CSS puro para animações, fontes locais, imagens WebP
- [x] Plano P da Hostgator e domínio `jmmenxovais.com.br`

## Fase 3 — Design e UX
- [x] Primeira versão do layout (feita direto no código)
- [x] Paleta, tipografia e espaçamentos
- [x] Migração para React e redesenho visual (paleta ampliada, nova tipografia)
- [x] Aprovação do layout e dos textos

## Fase 4 — Desenvolvimento
- [x] Estrutura semântica do HTML
- [x] Estilos base e tokens
- [x] Cabeçalho e navegação
- [x] Dados da loja (marcas, categorias, horários) em arquivo separado
- [x] Início, categorias, sobre e marcas
- [x] Início em faixa inteira e remoção da galeria (01/12/2026)
- [ ] Últimos posts do Instagram no fim da página
- [x] Localização (mapa e "Como chegar")
- [x] Contato (WhatsApp e Instagram)
- [x] Rodapé
- [x] Interações e animações
- [x] Responsividade

## Fase 5 — Qualidade
- [x] Otimização de imagens
- [x] SEO: título, descrição, Open Graph (com imagem), `sitemap.xml`, dados estruturados de loja local
- [x] Logos de todas as marcas (originais em `JMM imagens/marcas/`)
- [ ] Testar o link do WhatsApp em um celular
- [x] Página 404
- [ ] Acessibilidade
- [ ] Lighthouse (mobile e desktop)
- [ ] Teste em aparelhos e navegadores reais

## Fase 6 — Preparação na Hostgator
- [x] Contratar plano de hospedagem (Plano P)
- [x] Registrar o domínio
- [ ] Conferir se o DNS aponta para a Hostgator e se há e-mails no domínio
- [ ] Acessar o cPanel
- [ ] Ativar o certificado SSL
- [ ] Criar conta FTP (opcional)
- [ ] Fazer backup do que já existir em `public_html`

## Fase 7 — Deploy
- [ ] `npm run build` e conferir com `npm run preview`
- [ ] Enviar o conteúdo de `dist/` para `public_html`
- [ ] Validar HTTPS, redirecionamento, links, imagens e celular

## Fase 8 — Pós-deploy
- [ ] Google Search Console e Perfil da Empresa no Google
- [ ] Analytics (se decidido)
- [ ] Definir rotina de atualização do conteúdo
- [ ] Avaliar deploy automatizado (ex.: GitHub Actions via FTP)
