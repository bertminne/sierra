export default function OfferSection() {
  return (
    <section id="aanbod">
      <div className="offer">
        <div className="offer-header">
          <div className="sec-eyebrow" data-reveal>Wat je bij ons vindt</div>
          <h2 className="sec-title" data-reveal data-delay="1">
            Het <em>beste</em> van twee werelden
          </h2>
        </div>

        <div className="offer-grid">
          <div className="offer-card coffee" data-reveal data-delay="2">
            <span className="offer-big-num">01</span>
            <div className="offer-icon">☕</div>
            <h3>Koffiebar</h3>
            <p>
              Nestje neer in onze gezellige ruimte en geniet van een kopje koffie
              van RAF Koffie uit Sint-Amandsberg, verse taart van Mozaïek, lokale
              wijn of een aperitief. Takeaway is ook mogelijk.
            </p>
            <div className="tag-row">
              <span className="tag">Koffie &amp; Thee</span>
              <span className="tag">Verse Taart</span>
              <span className="tag">Aperitief</span>
              <span className="tag">IJsjes</span>
              <span className="tag">Takeaway</span>
              <span className="tag">Lokale Wijn</span>
            </div>
          </div>

          <div className="offer-card gifts" data-reveal data-delay="3">
            <span className="offer-big-num">02</span>
            <div className="offer-icon">🎁</div>
            <h3>Cadeauwinkel</h3>
            <p>
              Ontdek een zorgvuldig samengesteld assortiment van handgemaakte en
              lokale producten. Elk stuk heeft een verhaal — en wij vertellen het
              je met veel plezier. Het perfecte cadeau vind je hier altijd.
            </p>
            <div className="tag-row">
              <span className="tag">Kaarsen</span>
              <span className="tag">Keramiek</span>
              <span className="tag">Juwelen</span>
              <span className="tag">Knitwear</span>
              <span className="tag">Postkaarten</span>
              <span className="tag">Notitieboekjes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
