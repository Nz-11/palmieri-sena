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
  sections/*               Escritório, Áreas, Profissional, Contato, Rodapé
```

## Hero

A escultura gira sobre o próprio eixo conforme o scroll: um canvas desenha a sequência de quadros (`src/lib/frameSequence.ts`). Parar o scroll congela o quadro; subir o scroll volta a rotação. O 1º quadro é carregado antes da abertura; os demais chegam em segundo plano (primeiro 1 a cada 8, depois o resto). Para trocar o vídeo, rode o script acima com o novo arquivo — nada mais muda.

Camadas: fotografia (câmera → deriva → paralaxe do ponteiro) · luz dourada (overlay) · varredura de luz na abertura · poeira em profundidade · sombras de leitura · vinheta.

Abertura: escuridão → a luz percorre o bronze enquanto a câmera recua → assinatura, headline e interface surgem em sequência.

Scroll (reversível, scrub direto): 0–20% a marca se afasta · 25–45% close no rosto vendado + "Palmieri & Sena busca enxergar além…" · 50–72% a câmera desliza para a balança + "Excelência / Transparência / Compromisso" · 74–100% a fotografia se recolhe num quadro editorial com filete dourado sobre o verde e "Cada caso exige uma análise própria…" surge.

Desktop e mobile têm enquadramentos próprios (`SHOTS.desktop` / `SHOTS.mobile`).

## Direção visual — verde institucional + bege, dourado como acabamento

Paleta do PDF oficial da marca. O dourado aparece apenas em filetes, contornos, ícones, pequenos destaques tipográficos e na luz animada da Hero.

| Token | Cor | Uso |
|---|---|---|
| `forest` | `#394B35` | Verde institucional (seção Profissional, títulos sobre fundos claros) |
| `moss` | `#59694C` | Verde complementar (botões de WhatsApp, destaques) |
| `ink` | `#253122` | Verde profundo (fim da Hero, O Escritório, header) |
| `charcoal` | `#1E281C` | Verde mais profundo (rodapé) |
| `ivory` / `cream` | `#FBF7F0` | Off-white (Serviços; texto sobre verde) |
| `sand` | `#E5D8C8` | Bege (Contato) |
| `champagne` | `#C5A477` | Dourado de acabamento |
| `gold-deep` | `#8A6D43` | Dourado sobre fundos claros (contraste) |

Ritmo das seções: Hero (verde profundo) → O Escritório (verde profundo) → Serviços (off-white) → Profissional (verde institucional) → Contato (bege) → Rodapé (verde mais profundo). A cor de cada seção fica em `data-bg` e o GSAP interpola a camada fixa `.page-bg` entre elas.

Na Hero, um véu verde em modo `screen` eleva apenas os pretos da fotografia ao verde profundo, preservando o bronze e as luzes douradas.

Todos os botões de WhatsApp usam o verde institucional (`--wa-green` / `--wa-green-deep` em `src/index.css`), por decisão do cliente, e não o verde oficial do WhatsApp. Número: +55 11 91600-6945 (`social.whatsapp` em `src/content/site.ts`).

## Logotipos oficiais

Os arquivos do cliente entram em `public/brand/` (ver `public/brand/LEIA-ME.txt`):

- `monograma.svg`: somente o monograma (cabeçalho, loader, rodapé)
- `logo-palmieri-sena.svg`: monograma + PALMIERI & SENA (abertura do site e rodapé)

Enquanto não existirem, o site exibe o símbolo provisório no mesmo espaço. Caminhos em `src/content/site.ts` → `brand.logos`.

## Performance e acessibilidade

- A imagem é decodificada antes da abertura (o loader aguarda); o build gera a versão com hash.
- Animações só em `transform`/`opacity`/`clip-path`; partículas pausam fora da tela.
- `prefers-reduced-motion`: sem Lenis nem animações automáticas; na Hero só a rotação da estátua acompanha o scroll (sem câmera nem textos animados).
  Obs.: no Windows, desativar "Mostrar animações no Windows" ativa esse modo no navegador.
