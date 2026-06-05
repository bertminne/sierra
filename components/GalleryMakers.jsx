export function GallerySection() {
  return (
    <div className="gallery" id="sfeer">
      <div className="gallery-header" data-reveal>
        <div className="sec-eyebrow" style={{ textAlign: 'center' }}>
          Een blik in de zaak
        </div>
        <h2 className="sec-title" style={{ textAlign: 'center' }}>
          Ontworpen door <em>Studio Mowk</em>
        </h2>
      </div>

      <div className="gallery-grid" data-reveal data-delay="1">
        <div className="gallery-item">
          <div className="gallery-fill g1" />
          <span className="gallery-label">De bar</span>
        </div>
        <div className="gallery-item">
          <div className="gallery-fill g2" />
          <span className="gallery-label">Sfeer</span>
        </div>
        <div className="gallery-item">
          <div className="gallery-fill g3" />
          <span className="gallery-label">Koffiehoek</span>
        </div>
        <div className="gallery-item">
          <div className="gallery-fill g4" />
          <span className="gallery-label">Rekken</span>
        </div>
        <div className="gallery-item">
          <div className="gallery-fill g5" />
          <span className="gallery-label">Kinderhoek</span>
        </div>
      </div>
    </div>
  )
}

export function MakersSection() {
  return (
    <section id="makers" className="makers">
      <div className="makers-inner">
        <div className="sec-eyebrow" data-reveal>Onze makers</div>
        <h2 className="sec-title" data-reveal data-delay="1">
          Elk product heeft een <em>verhaal</em>
        </h2>
        <p
          className="sec-text"
          data-reveal
          data-delay="2"
          style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}
        >
          We werken samen met lokale en Vlaamse makers die hun hart steken in
          wat ze creëren. Kom hen persoonlijk ontmoeten tijdens onze
          makers-evenementen.
        </p>

        <div className="makers-grid">
          <div className="maker-card" data-reveal data-delay="2">
            <div className="maker-img"><div className="m1" /></div>
            <div className="maker-lbl">Kaarsen</div>
            <div className="maker-name">Bika Candles</div>
            <div className="maker-desc">
              Handgegoten kaarsen met oog voor detail en geur. Elk stuk uniek.
            </div>
          </div>

          <div className="maker-card" data-reveal data-delay="3">
            <div className="maker-img"><div className="m2" /></div>
            <div className="maker-lbl">Koffie</div>
            <div className="maker-name">RAF Koffie</div>
            <div className="maker-desc">
              Eigen branderij in Sint-Amandsberg. Karakter in elke slok.
            </div>
          </div>

          <div className="maker-card" data-reveal data-delay="4">
            <div className="maker-img"><div className="m3" /></div>
            <div className="maker-lbl">Taarten</div>
            <div className="maker-name">Mozaïek Oostakker</div>
            <div className="maker-desc">
              Lokaal maatwerkbedrijf dat met liefde en vakmanschap bakt voor Sierra.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
