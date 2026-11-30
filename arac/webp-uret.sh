#!/usr/bin/env bash
# Her fotografin 480/960/1600 px genisliginde webp kopyasini uretir (srcset icin).
# Kaynaktan buyuk olan boy uretilmez. Varolan ve kaynaktan yeni olan kopya atlanir.
set -u
KOK="${1:-/srv/compec/website/frontend/public/varliklar}"
uretildi=0; atlandi=0
while IFS= read -r -d '' f; do
  en=$(vipsheader -f width "$f" 2>/dev/null) || { echo "okunamadi: $f"; continue; }
  taban="${f%.*}"
  for boy in 480 960 1600; do
    [ "$boy" -gt "$en" ] && continue
    hedef="${taban}-${boy}.webp"
    if [ -f "$hedef" ] && [ "$hedef" -nt "$f" ]; then atlandi=$((atlandi+1)); continue; fi
    nice -n 15 vips thumbnail "$f" "$hedef" "$boy" --size down 2>/dev/null \
      && uretildi=$((uretildi+1)) || echo "basarisiz: $f $boy"
  done
  # kaynak 1600'den kucukse tam boy webp de uret (en buyuk secenek olarak)
  if [ "$en" -lt 1600 ]; then
    hedef="${taban}-${en}.webp"
    if [ ! -f "$hedef" ] || [ "$f" -nt "$hedef" ]; then
      nice -n 15 vips thumbnail "$f" "$hedef" "$en" --size down 2>/dev/null && uretildi=$((uretildi+1))
    fi
  fi
done < <(find "$KOK" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) -print0)
echo "uretildi=$uretildi atlandi=$atlandi"
