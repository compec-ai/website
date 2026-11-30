# arac/ — gorsel optimizasyon betikleri

Mustafa'nin 30 Kas 2026 "ana sayfa kasiyor" bildirimi uzerine eklendi.
Sorun: her `<img>` kaynagin tam boyunu indiriyordu (ana sayfa 1,8 MB / 89 gorsel;
1500x1000 kareler telefonda 390 piksellik alanda, 104 piksellik kucuk kare icin
400 KB'lik JPEG).

## Kullanim (yeni fotograf eklendiginde ikisi de calistirilir)

    ./arac/webp-uret.sh      # her gorselin 480/960/1600 webp kopyasi (vips)
    ./arac/gorsel-liste.sh   # kopyalari + asil en/boy'u tarar -> src/veri/gorsel-boylar.js

`<Foto>` bileseni srcset'i, sizes'i ve width/height'i `gorsel-boylar.js`'ten kurar.
Yeni fotograf eklenip bu iki betik calistirilmazsa gorsel yine calisir ama
optimize kopyasi olmaz (srcset bos, asil dosya iner).

Her ikisi de idempotent: var olan ve kaynaktan yeni olan kopyayi atlar.

## DIKKAT: uretilmis kopyalar kaynak klasorlerin icinde duruyor

`kurumlogo/akbank.png` ile `kurumlogo/akbank-320.webp` yan yana. `src/veri/kurumlogolari.js`
ELLE tutulan bir listedir; klasoru tarayip o listeyi yeniden uretmeye kalkan biri
`akbank-320`'yi ayri bir kurum sanir. Boyle bir betik yazilacaksa `-<sayi>.webp`
ile biten dosyalar MUTLAKA elenmeli.
