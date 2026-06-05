export function InfoSection() {
  return (
    <div className="info-wrap">
      <section id="bezoek">
        <div className="info">
          {/* Hours */}
          <div data-reveal-left>
            <div className="info-ey">Openingsuren</div>
            <h2>Wanneer ben<br />je welkom?</h2>
            {[
              { day: 'Maandag',   time: 'Gesloten',       open: false },
              { day: 'Dinsdag',   time: 'Gesloten',       open: false },
              { day: 'Woensdag',  time: '8:30 – 17:30',   open: true  },
              { day: 'Donderdag', time: '8:30 – 17:30',   open: true  },
              { day: 'Vrijdag',   time: '8:30 – 17:30',   open: true  },
              { day: 'Zaterdag',  time: '8:30 – 17:30',   open: true  },
              { day: 'Zondag',    time: 'Gesloten',        open: false },
            ].map(({ day, time, open }) => (
              <div key={day} className={`hour-row ${open ? 'open' : 'closed'}`}>
                <span className="day">{day}</span>
                <span className="time">{time}</span>
              </div>
            ))}
            <p className="info-note">
              Takeaway is steeds mogelijk · Feestdagen kunnen afwijken
            </p>
          </div>

          {/* Location */}
          <div data-reveal-right>
            <div className="info-ey">Locatie</div>
            <h2>Dicht bij jou<br />in de buurt</h2>
            <div className="addr-block">
              <p>
                Je vindt Sierra in het centrum van Oostakker, op een steenworp
                van de bakkerij.
              </p>
              <strong>Gentstraat 423</strong>
              <p>9041 Oostakker, Gent</p>
              <p style={{ marginTop: '0.6rem' }}>
                <a
                  href="https://maps.google.com/?q=Gentstraat+423,+9041+Oostakker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="addr-link"
                >
                  Open in Google Maps →
                </a>
              </p>
            </div>
            <div className="map-ph">[ Google Maps ]</div>
            <p className="info-note">Gratis parkeren aanwezig in de buurt</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export function InstaSection() {
  return (
    <section className="insta">
      <div className="sec-eyebrow" data-reveal>Volg onze journey</div>
      <h2 className="sec-title" data-reveal data-delay="1">
        We zijn al op <em>Instagram</em>
      </h2>
      <div className="ig-grid" data-reveal data-delay="2">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="ig-cell" />
        ))}
      </div>
      <p className="ig-handle" data-reveal data-delay="3">
        @sierra.oostakker
      </p>
      <p className="ig-sub" data-reveal data-delay="4">
        Volg onze verbouwing en beleef de opening mee!
      </p>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <a href="/" className="ft-logo">
        Sierra
        <sub className="ft-logo-sub">Koffie &amp; Cadeaus</sub>
      </a>
      <small>
        © 2026 Sierra · Gentstraat 423, 9041 Oostakker · Alle rechten voorbehouden
      </small>
      <div className="ft-links">
        <a href="https://instagram.com/sierra.oostakker" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <a href="#">Facebook</a>
        <a href="mailto:hallo@sierra-oostakker.be">Contact</a>
      </div>
    </footer>
  )
}
