#!/usr/bin/env sh
# Converte o vídeo da Hero em sequência de quadros WebP para o scroll.
# Uso: sh scripts/extract-hero-frames.sh assets/<video>.mp4
# Gera public/hero-frames/0001.webp ... e manifest.json ({ count, width, height }).
set -e
SRC="${1:?informe o vídeo, ex.: assets/statue-360.mp4}"
OUT="public/hero-frames"
WIDTH="${WIDTH:-1920}"
rm -rf "$OUT" && mkdir -p "$OUT"
ffmpeg -v error -i "$SRC" -vf "scale=${WIDTH}:-2:flags=lanczos,unsharp=5:5:0.6:5:5:0.0" -c:v libwebp -quality 80 -compression_level 6 "$OUT/%04d.webp"
COUNT=$(ls "$OUT"/*.webp | wc -l | tr -d ' ')
HEIGHT=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$OUT/0001.webp")
printf '{ "count": %s, "width": %s, "height": %s }\n' "$COUNT" "$WIDTH" "$HEIGHT" > "$OUT/manifest.json"
echo "OK: $COUNT quadros em $OUT"
