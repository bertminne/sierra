export default function EventsSection() {
  return (
    <section id="evenementen">
      <div className="events">
        <div data-reveal-left>
          <div className="sec-eyebrow">Meer dan een winkel</div>
          <h2 className="sec-title">
            Een <em>ontmoetingsplek</em> voor de buurt
          </h2>
          <div className="divider"><i>◆</i></div>
          <p className="sec-text">
            Sierra is meer dan een koffiebar of cadeauwinkel. Het is een plek
            waar mensen, verhalen en creativiteit samenkomen. Regelmatig
            organiseren we events en workshops die je dicht bij de makers brengen.
          </p>
          <p className="sec-text">
            Hou onze sociale media in de gaten voor de volgende editie.
          </p>
        </div>

        <div className="event-card" data-reveal-right>
          <div className="event-diamond" />
          <h3>Aankomende events</h3>
          <p>Beleef Sierra van nabij en ontmoet de mensen achter onze producten:</p>
          <ul className="event-list">
            <li>Makers Markt — ontmoet de makers live</li>
            <li>Workshop keramiek voor beginners</li>
            <li>Kaarsen gieten met Bika Candles</li>
            <li>Kerstpop-up met exclusief assortiment</li>
            <li>Proeverij lokale wijnen uit de regio</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
