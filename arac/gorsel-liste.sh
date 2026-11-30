#!/usr/bin/env bash
# webp-uret.sh ciktisini tarar, her gorselin ASIL olculerini ve hangi
# genisliklerde webp kopyasi oldugunu src/veri/gorsel-boylar.js'e yazar.
# <Foto> hem srcset'i hem width/height'i bundan kurar (yerlesim kaymasi 0).
set -eu
KOK=/srv/compec/website/frontend/public/varliklar
CIKTI=/srv/compec/website/frontend/src/veri/gorsel-boylar.js
python3 - "$KOK" "$CIKTI" <<'PY'
import json, os, re, subprocess, sys
kok, cikti = sys.argv[1], sys.argv[2]

def olc(yol):
    try:
        e = int(subprocess.run(['vipsheader','-f','width',yol],capture_output=True,text=True,check=True).stdout)
        b = int(subprocess.run(['vipsheader','-f','height',yol],capture_output=True,text=True,check=True).stdout)
        return e, b
    except Exception:
        return None

harita = {}
for dizin, _, dosyalar in os.walk(kok):
    for d in dosyalar:
        m = re.match(r'^(.*)\.(jpe?g|png)$', d, re.I)
        if not m:
            continue
        taban = m.group(1)
        yol = os.path.relpath(os.path.join(dizin, taban), kok).replace(os.sep, '/')
        olcu = olc(os.path.join(dizin, d))
        if not olcu:
            continue
        kopya = sorted(int(x.group(1)) for f in os.listdir(dizin)
                       for x in [re.match(re.escape(taban) + r'-(\d+)\.webp$', f)] if x)
        kayit = {'e': olcu[0], 'b': olcu[1]}
        if kopya:
            kayit['k'] = kopya
        harita[yol] = kayit

with open(cikti, 'w', encoding='utf-8') as f:
    f.write('/* URETILMIS DOSYA - elle duzenleme. Uretici: arac/gorsel-liste.sh\n')
    f.write('   Anahtar: varliklar/ altindaki yol, uzantisiz.\n')
    f.write('   e/b: asil gorselin en ve boyu. k: webp kopyalarin genisligi. */\n')
    f.write('export default ' + json.dumps(harita, ensure_ascii=False, sort_keys=True) + ';\n')
print(f'{len(harita)} gorsel yazildi -> {cikti}')
PY
