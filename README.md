# Portfólio — Maria Eduarda Bovo de Souza

Portfólio e site de TCC contado como uma **história cronológica**, da linha de produção à Indústria 4.0, com visual de jogo em pixel art: cada capítulo é uma fase ("FASE 1 · ANTES DA FACULDADE" → "FASE 4 · EM ABERTO").

## Como testar
1. Abra `index.html` direto no navegador **ou** rode um servidor local:
   ```bash
   npx serve .
   # ou
   python -m http.server 8000   # e acesse http://localhost:8000
   ```
2. Precisa de internet (Tailwind e fontes vêm de CDN).

## Onde editar
| O quê | Arquivo |
|---|---|
| Textos, fases, projetos, status, links, menu | `assets/js/data.js` |
| Avatar e ícones em pixel art | `assets/js/pixelart.js` |
| Estrutura das seções | `index.html` |
| Cores, fontes, painéis, animações | `assets/css/styles.css` |
| Renderização e animações | `assets/js/main.js` |

## Recursos
- Visual retrô de jogo: moldura de app, painéis com borda, títulos em Pixelify Sans
- Hero com "MARIA EDUARDA" sendo digitado e avatar original em pixel art (garota de olhos verdes, cabelo castanho-claro e moletom ciano), e botão "Vamos conversar" que abre o LinkedIn
- Barra de progresso em blocos no topo, que enche conforme a rolagem e mostra a fase atual
- Projetos em painéis com ícones pixel originais (folha, engrenagem, patinha, broto); SmithAI em destaque
- **Status do personagem**: Nível 1 × Nível atual
- Faixas de ícones pixel separando as seções
- Responsivo, acessível e respeita `prefers-reduced-motion`

## Deploy
Publicado no **Cloudflare Pages** (https://mariaeduarda-portfolio.pages.dev), ligado ao branch `main`: cada `git push` gera uma nova publicação. Sem comando de build; a pasta de saída é a raiz do repositório.
