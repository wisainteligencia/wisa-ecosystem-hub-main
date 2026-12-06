# WiSa — versão 2 da home (mais visual e com movimento)

Origem: cópia de `_revisao_site_principal_wisa` (a original não foi alterada).

## O que mudou
- `src/pages/Index.tsx` — home reescrita. Todo o texto, links, formulário (mailto), agenda e WhatsApp foram mantidos.
- `src/components/fx/` — novos componentes: ScrollProgress, SpotlightCard, Marquee, OrbitHero, IcebergDepth, MethodTimeline.
- `src/index.css` — keyframes e classes de efeito no final do arquivo (bloco "WiSa FX").
- `src/assets/iceberg-wisa.svg` e `public/iceberg-wisa.svg` — iceberg corrigido (com xmlns e rótulos dentro do SVG).
- `vite.config.ts` — removidos o `lovable-tagger` e a entrada `cases-de-sucesso` (só para rodar esta cópia; NÃO levar para a versão oficial). Porta de teste 4190.

## Efeitos por seção
- Cabeçalho: encolhe e ganha sombra ao rolar; barra de progresso de leitura no topo.
- Hero: título em revelação por palavras, fundo com manchas em movimento e malha de pontos; órbita animada (Estrutura, Jornada, Tecnologia, Pessoas) em volta do logo.
- Faixa em movimento (marquee) com os lemas.
- Visão sistêmica: iceberg inline (usa a fonte Outfit), "mergulho" revelado conforme a rolagem, bolhas subindo, legenda de profundidade; no celular, lista das camadas.
- Como atuamos: cartões com luz que segue o mouse, ícone que gira e linha que preenche no hover.
- Metodologia: linha do tempo que se acende com a rolagem (fundo escuro).
- Sobre: foto com parallax e anéis em órbita; itens entram em sequência.
- Soluções: cartões com borda em gradiente animado.
- Cases: zoom e brilho no hover. Formulário: foco com brilho e botão com reflexo.
- Botão flutuante de WhatsApp. Respeita "reduzir movimento" do sistema (prefers-reduced-motion).

## Correções
- Classes de opacidade inválidas do Tailwind (h-13, bg-white/8 etc.): campos do formulário apareciam brancos com texto branco.

## Para rodar
npm install --legacy-peer-deps && npm run dev   (http://localhost:4190)
Não vão no pacote: node_modules, dist, cases-de-sucesso, páginas internas além de Index (Atuacao, Cases e Privacidade seguem como estavam).

## Páginas internas (v2.1)
- Layout compartilhado (src/components/site: SiteHeader, SiteFooter, SiteChrome, CtaBand) em Home, Atuação, Cases, Privacidade e 404.
- ScrollToHash em App.tsx: links como /#metodologia rolam até a seção a partir de qualquer página.
- Links internos agora usam <Link> (navegação SPA, sem recarregar).
- Atuação: hero com diagrama das 4 capacidades, sinais, entregas, conexão e demais capacidades (textos originais).
- Cases: filtro por frente (funcional), cards com destaque do resultado, linha do método (dados originais).
- Privacidade: índice lateral e cartões (texto original). 404 em português.
- Formulário: public/api/enviar-diagnostico.php. Local (npm run dev) não executa PHP; testar o envio no servidor.
- NÃO levar para produção: mudanças em vite.config.ts desta cópia (sem lovable-tagger/cases input, porta 4190). Manter cases-de-sucesso/index.html do projeto original.
