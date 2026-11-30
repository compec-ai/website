import { useState } from 'react';
import { Link } from 'react-router-dom';
import Kaydirak from './Kaydirak.jsx';
import Foto from './Foto.jsx';

/* Ali Kagan tarifi (2026-08-16): baslik fotografin USTUNDE sabit, altindaki
   aciklama kareyle birlikte degisir, ok/nokta/kunye yok, kareler 10 saniyede
   bir kendiliginden gecer.

   Kendi bilesenine AYRILDI (2026-11-30, Mustafa'nin "ana sayfa kasiyor"
   bildirimi): etkin kare state'i Anasayfa'da durdugu icin her 10 saniyede bir
   butun ana sayfa (uc kaydirak + serit + ~89 gorsel) yeniden render ediliyordu
   ve takilma tam o anlarda geliyordu. State artik burada; Anasayfa kare
   degisiminden etkilenmiyor. */
export default function Kahraman({ kareler }) {
  const [etkinKare, setEtkinKare] = useState(0);
  const k = kareler[Math.min(etkinKare, kareler.length - 1)];
  return (
    <section className="kahraman">
      <div className="kahraman-sahne">
        <Kaydirak sinif="kahraman-kaydirak" goster={1} sure={10000}
          denetim={false} onDegis={setEtkinKare}
          etiket="Etkinlik fotoğrafları" ogeler={kareler}
          anahtar={(x) => x.anahtar}
          cocuk={(x, s) => (
            <figure className="kahraman-kare">
              <div className="kahraman-foto">
                <Foto kaynak={'hero/' + String(x.foto).split('/').pop()}
                  alt={x.alt} en={x.en} boy={x.boy}
                  boyutlar="100vw"
                  oncelik={s === 0} />
              </div>
            </figure>
          )} />
        <div className="kahraman-bindirme">
          <div className="kap">
            <h1>Boğaziçi'nde teknoloji, <span>1994'ten beri.</span></h1>
            <p className="kahraman-ozet" key={etkinKare}>
              {[k.kunye, k.aciklama].filter(Boolean).join('. ')}
            </p>
            <div className="kahraman-eylem">
              <Link className="dugme" to="/kayit" data-olcum="uye_ol_tikla" data-olcum-veri="kahraman">Üye ol</Link>
              <Link className="dugme sade" to="/arsiv">Arşive gir</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
