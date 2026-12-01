# Palmieri & Sena — Advocacia

Site institucional com Hero cinematográfica construída sobre `assets/hero.png`: câmera simulada, zoom, parallax e luz dourada controlados pelo scroll (GSAP ScrollTrigger + Lenis).

## Rodar

```bash
npm install
npm run dev      # http://localhost:3002
npm run build    # typecheck + build de produção em /dist
npm run preview
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Todos os textos, áreas de atuação, equipe, contato | `src/content/site.ts` (itens `[EDITAR]`) |
| Fotos do escritório / equipe | coloque em `public/images/` e informe o caminho em `site.ts` |
| Símbolo da marca (provisório) | `src/components/brand/Monogram.tsx` |
| Cores e fontes | `src/index.css` (`@theme`) |
| Rotação da estátua (Hero) | quadros em `public/hero-frames/`, gerados de um vídeo: `sh scripts/extract-hero-frames.sh assets/<video>.mp4` |
| Trecho do scroll em que a estátua gira | `SPIN` em `src/sections/Hero.tsx` |
| Enquadramentos da câmera | `SHOTS` em `src/sections/Hero.tsx` (ponto focal fx/fy, zoom s, posição na tela sx/sy) |

## Arquitetura

```
assets/hero.png            imagem protagonista da Hero (asset único)
src/
  content/site.ts          conteúdo editável
  lib/                     gsap (plugins), Lenis, reduced-motion, reveals
  components/Dust.tsx      poeira dourada em canvas (camada de profundidade)
  sections/Hero.tsx        câmera simulada + timeline de scroll
  sections/*               Escritório, Áreas, Diferenciais, Equipe, Contato
```

## Hero

A escultura gira sobre o próprio eixo conforme o scroll: um canvas desenha a sequência de quadros (`src/lib/frameSequence.ts`). Parar o scroll congela o quadro; subir o scroll volta a rotação. O 1º quadro é carregado antes da abertura; os demais chegam em segundo plano (primeiro 1 a cada 8, depois o resto). Para trocar o vídeo, rode o script acima com o novo arquivo — nada mais muda.

Camadas: fotografia (câmera → deriva → paralaxe do ponteiro) · luz dourada (overlay) · varredura de luz na abertura · poeira em profundidade · sombras de leitura · vinheta.

Abertura: escuridão → a luz percorre o bronze enquanto a câmera recua → assinatura, headline e interface surgem em sequência.

Scroll (reversível, scrub direto): 0–20% marca e headline se afastam · 25–45% close no rosto vendado + "Todo caso tem mais de um ângulo" · 50–72% a câmera desliza para a balança + "Rigor / Discrição / Estratégia" · 74–100% a fotografia se recolhe num quadro editorial com filete dourado sobre o preto e "O Escritório" surge.

Desktop e mobile têm enquadramentos próprios (`SHOTS.desktop` / `SHOTS.mobile`).

## Direção visual — preto + dourado

| Token | Cor | Uso |
|---|---|---|
| `ink` | `#0A0A0A` | Preto principal (Escritório, Diferenciais) |
| `charcoal` | `#141414` / `#121212` | Carvão (Áreas de atuação, Equipe) — profundidade entre seções |
| `abyss` | `#050505` | Preto profundo (Contato, Rodapé) |
| `champagne` | `#C5A477` | Dourado: filetes, números, eyebrows, CTA |
| `gold-light` | `#D8BB8A` | Dourado claro: hover e CTA |
| `cream` | `#F5EEE5` | Textos e títulos |
| `ash` | `#A5A19A` | Textos secundários |

A Hero mantém sua estética original (fundo `#0e0d0c`, bronze e luz dourada) e, ao final, a fotografia se recolhe num quadro com filete dourado enquanto um brilho dourado se abre e o fundo assenta no preto do site.

O fundo da página é uma única camada fixa (`.page-bg`). Cada seção declara sua cor em `data-bg` e o GSAP interpola entre preto e carvão conforme a seção entra na tela (scrub, reversível). Brilhos dourados discretos (Diferenciais, Contato) evitam que as seções pareçam idênticas.

## Performance e acessibilidade

- A imagem é decodificada antes da abertura (o loader aguarda); o build gera a versão com hash.
- Animações só em `transform`/`opacity`/`clip-path`; partículas pausam fora da tela.
- `prefers-reduced-motion`: sem Lenis nem animações automáticas; na Hero só a rotação da estátua acompanha o scroll (sem câmera nem textos animados).
  Obs.: no Windows, desativar "Mostrar animações no Windows" ativa esse modo no navegador.
