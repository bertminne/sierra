'use client'
import dynamic from 'next/dynamic'

const DiamondCanvas = dynamic(() => import('./DiamondCanvas'), { ssr: false })

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      {/* Subtle grid background */}
      <div className="hero-bg-grid" />

      {/* 3D Diamond — right half */}
      <div className="hero-canvas-area">
        <DiamondCanvas />
      </div>

      {/* Text content — left half */}
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-line" />
          Koffiebar &amp; Conceptstore · Gentstraat 423, Oostakker
        </div>

        <h1 className="hero-h1">
          Rustig genieten,<br />
          lokaal <em>ontdekken.</em>
        </h1>

        <p className="hero-sub">
          Een warme ontmoetingsplek in het hart van Oostakker. Geniet van
          eerlijke koffie en ontdek unieke, handgemaakte cadeaus van lokale
          makers — alles op één plek.
        </p>

        <div className="hero-btns">
          <a href="#bezoek" className="btn-prim">Vind ons</a>
          <a href="#aanbod" className="btn-ghost">Ontdek Sierra</a>
        </div>

        <div className="hero-stats">
          <div>
            <span className="stat-num">100%</span>
            <span className="stat-lbl">Lokaal &amp; eerlijk</span>
          </div>
          <div>
            <span className="stat-num">Wo–Za</span>
            <span className="stat-lbl">8:30 – 17:30</span>
          </div>
          <div>
            <span className="stat-num">Sept&nbsp;'26</span>
            <span className="stat-lbl">Opening Oostakker</span>
          </div>
        </div>
      </div>

      <div className="scroll-cue">
        <div className="scroll-cue-line" />
        scroll
      </div>
    </section>
  )
}
