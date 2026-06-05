export default function AboutSection() {
  return (
    <section id="over">
      <div className="about">
        {/* Visual side */}
        <div className="about-visual" data-reveal-left>
          <div className="about-img-main" />
          <div className="about-img-accent" />
          <div className="about-float">
            <span className="about-float-num">5</span>
            <span className="about-float-lbl">jaar geworteld<br />in Oostakker</span>
          </div>
        </div>

        {/* Text side */}
        <div data-reveal-right>
          <div className="sec-eyebrow">Ons verhaal</div>
          <h2 className="sec-title">
            Een plek die we<br /><em>altijd al misten</em>
          </h2>
          <div className="divider"><i>◆</i></div>
          <p className="sec-text">
            Na vijf jaar wonen in Oostakker merkte ik dat er iets ontbrak: een
            plek waar je rustig een lekkere koffie kan drinken en tegelijk een
            origineel cadeau kan vinden. Die combinatie was er gewoon niet.
          </p>
          <p className="sec-text">
            Ik ken het verhaal achter elke maker die ik verkoop — en dat verhaal
            wil ik doorgeven. Bij Sierra koop je geen zomaar product, je koopt
            een stukje van iemands passie en vakmanschap.
          </p>
          <ul className="vals">
            <li>Lokale makers</li>
            <li>Eerlijke koffie</li>
            <li>Duurzame keuzes</li>
            <li>Persoonlijk advies</li>
            <li>Rust &amp; gezelligheid</li>
            <li>Unieke stukken</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
