import { kurumGorseli } from '../lib/bicim.js';
import Foto from './Foto.jsx';

/* Koyu zeminde kurum logosu. Kaynak secimi tek yerde (bicim.js kurumGorseli):
   kurumun RESMI beyaz varyanti varsa filtresiz basilir, yoksa renkli logo
   `.serit-oge img`/`.kadro-oge .kurum img` invert filtresine duser.
   `beyaz-logo` sinifi o filtreyi kapatir. */
export default function KurumLogosu({ ad, yedek = null, ...kalan }) {
  const g = kurumGorseli(ad);
  if (!g) return yedek;
  /* g.src tam yol; <Foto> klasor + dosya ister (2026-11-30). */
  const i = g.src.indexOf('/varliklar/');
  const rel = i < 0 ? null : g.src.slice(i + '/varliklar/'.length);
  const kok = rel ? rel.slice(0, rel.indexOf('/')) : null;
  const dosya = rel ? rel.slice(rel.indexOf('/') + 1) : null;
  if (!rel) {
    return <img className={g.beyaz ? 'beyaz-logo' : undefined} src={g.src} alt={ad} loading="lazy" {...kalan} />;
  }
  return (
    <Foto
      sinif={g.beyaz ? 'beyaz-logo' : undefined}
      kok={kok}
      kaynak={dosya}
      alt={ad}
      boyutlar="110px"
      {...kalan}
    />
  );
}
