# Requisitos

## A loja
- JMM Enxovais, loja física na **Rua Bresser, 1281, São Paulo – SP**.
- Vende enxovais em geral: cama, mesa, banho, infantil, utensílios etc.

## Objetivo do site
Voltar ao ar com uma experiência limpa e atrativa no celular e no computador, em que o visitante conhece a loja, vê as principais marcas, descobre onde fica e fala com a loja.

## Seções da página
1. **Início**: faixa com foto de ponta a ponta, chamada principal, botão de WhatsApp.
2. **Categorias**: cama, mesa, banho, infantil, utensílios.
3. **Sobre**: apresentação da loja.
4. **Marcas**: principais marcas trabalhadas.
5. **Localização**: mapa incorporado e botão "Como chegar".
6. **Contato**: WhatsApp e Instagram.

A galeria de fotos foi removida em 01/12/2026. Pedido em aberto: mostrar os últimos posts do Instagram no fim da página.

## Fora do escopo agora
Venda online, carrinho, preços, login, formulário com envio por servidor, painel administrativo.

## Identidade visual
Paleta construída a partir das duas cores do logo (variáveis em `src/styles/main.css`).

| Token | Cor | Uso | Contraste sobre branco |
|---|---|---|---|
| `--azul-900` | `#1f2c3d` | Texto principal | 14:1 |
| `--azul-700` | `#364b65` | Subtítulos, menu | 9:1 |
| `--azul-600` | `#415a78` | **Azul do logo**: títulos | 7,1:1 |
| `--azul-200` / `--azul-50` | `#c5d2e1` / `#f3f6f9` | Bordas, fundos de ícones | — |
| `--rosa-700` | `#c42f4d` | Botões, links, texto pequeno em rosa | 5,4:1 |
| `--rosa-500` | `#ea4b67` | **Rosa do logo**: destaques em texto grande, ícones | 3,7:1 |
| `--rosa-300` / `--rosa-100` / `--rosa-50` | `#f4a3b1` / `#fde4e8` / `#fff5f7` | Detalhes sobre fundo escuro, etiquetas, fundos | — |
| `--creme` / `--areia` / `--linho` | `#fbf7f4` / `#f3ebe5` / `#e7ddd4` | Fundos de seção (combinam com tecidos) | — |
| `--verde` | `#17794f` | "Aberto agora" | 5,4:1 |

Texto pequeno em `#ea4b67`, ou branco pequeno sobre ele, não atinge o contraste mínimo (4,5:1): usar `--rosa-700`.

Tipografia: **Outfit** nos títulos (geométrica, como o "JMM" do logo) e **Nunito** no texto (terminais arredondados, como o "enxovais").

## Imagens
Originais em `JMM imagens/` (usados no site anterior):
- Logo (`logo_grande_jmm.png`) e `favicon.png`.
- Logos de marcas: todas as 18 da lista em `src/data/loja.js`, originais em `JMM imagens/marcas/` (M&C Cortinas veio do SVG do site da marca).
- Fotos de ambientes e texturas (nomes indicam Unsplash e Pixabay).
- `produtos/`: fotos de produtos. Muitas são pequenas (cerca de 750×900 ou menos), boas para cartões e galeria, não para banners grandes.

## Dados da loja
Mantidos em `src/data/loja.js`.
- WhatsApp: (11) 2692-6532
- Instagram: @jmm_enxovais
- Horário: segunda a sexta, 08:00 às 17:00; sábado, 08:00 às 13:30
- Brás, São Paulo – SP, CEP 03053-000
- Marcas: Camesa, Jolitex, Döhler, Lavive, Toalhas Atlântica
- Existe desde 2015; diferencial: acolhimento e atenção no atendimento

## Informações pendentes
- [ ] Onde o domínio `jmmenxovais.com.br` está registrado e se há e-mails nele
- [ ] Fotos atuais dos produtos e da loja (as atuais são provisórias)
- [ ] Revisão dos textos pelo dono da loja
