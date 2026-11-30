import BOYLAR from '../veri/gorsel-boylar.js';
import { ONEK } from '../lib/bicim.js';

/* Tek gorsel kapisi (2026-11-30). Oncesinde her <img> kaynagin tam boyunu
   indiriyordu: 1500x1000'lik kareler telefonda 390 piksellik alanda, 320
   piksellik logolar 88 pikselde. Ana sayfa 1,8 MB iniyordu.

   Simdi arac/webp-uret.sh her fotografin 480/960/1600 webp kopyasini uretiyor,
   arac/gorsel-liste.sh hangi kopyanin var oldugunu gorsel-boylar.js'e yaziyor,
   burasi da srcset'i ondan kuruyor. webp desteklemeyen tarayici src'deki
   orijinale duser.

   en/boy ZORUNLU degil ama verilmeli: verilmezse tarayici yeri bastan ayiramaz
   ve sayfa yuklenirken ziplar (ekip sayfasinda CLS 0,43'tu).

   kok = varliklar/ altindaki klasor (foto, kurumlogo, kurumlogo-beyaz, logo).

   boyutlar = CSS `sizes`: gorselin ekranda kaplayacagi genislik. Yanlis verilirse
   tarayici gereginden buyuk kopya secer, kazanc kaybolur. */
export default function Foto({
  kaynak, kok = 'foto', alt = '', en, boy, boyutlar = '100vw', oncelik = false, sinif, ...kalan
}) {
  const uzantisiz = String(kaynak).replace(/\.[^./]+$/, '');
  const kayit = BOYLAR[kok + '/' + uzantisiz] || {};
  const taban = ONEK + '/varliklar/' + kok + '/' + uzantisiz;
  const kopyalar = kayit.k || [];
  const srcSet = kopyalar.length
    ? kopyalar.map((b) => `${taban}-${b}.webp ${b}w`).join(', ')
    : undefined;
  /* en/boy cagiran vermediyse listeden gelir: tarayici yeri bastan ayirir,
     sayfa yuklenirken ziplamaz. */
  const g = en ?? kayit.e;
  const y = boy ?? kayit.b;
  return (
    <img
      className={sinif}
      src={ONEK + '/varliklar/' + kok + '/' + kaynak}
      srcSet={srcSet}
      sizes={srcSet ? boyutlar : undefined}
      alt={alt}
      width={g}
      height={y}
      loading={oncelik ? 'eager' : 'lazy'}
      fetchPriority={oncelik ? 'high' : 'low'}
      decoding="async"
      {...kalan}
    />
  );
}
