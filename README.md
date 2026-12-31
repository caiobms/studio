# Cariri Cards

A página inicial apresenta Cariri é Ceará!, uma prévia automática de cinco cartas de categorias diferentes, o projeto da PROCULT/UFCA e o download do jogo base. A página de regras continua em /conheca-o-jogo.

## Desenvolvimento local

Use Node.js 22 e npm. Na pasta do projeto, execute:

    npm ci --legacy-peer-deps
    npm run dev

Abra http://localhost:9002. Para verificar a compilação, use npm run typecheck e npm run build.

## Manutenção

- src/app/page.tsx contém os textos, os links e a ordem das cartas. A constante drive controla os dois botões do jogo base.
- src/app/home.css contém a apresentação e as regras para dispositivos móveis.
- public/cariri contém as versões WebP das cartas, as fontes com suas licenças e a textura do papel.
- A página usa o formulário e a pasta do Drive do site anterior. Confira as permissões de compartilhamento antes de publicar.

A expansão é apresentada na galeria. Os botões de download levam ao jogo base.
A animação da abertura é controlada por src/app/use-deck-scroll.ts e inicia automaticamente em todos os dispositivos. A marca do cabeçalho usa o centro do verso oficial.

## Guia e livro

- src/app/conheca-o-jogo/page.tsx apresenta o jogo base.
- src/app/expansao/page.tsx e terms.json detalham o adendo Cariri é Ceará!
- src/app/roadmap.tsx registra o lançamento.
- public/cariri/manual.pdf é o livro de regras A5 disponível no site.
