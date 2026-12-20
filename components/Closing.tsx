import FadeIn from './FadeIn'
import { BUTON_LISTA, LINK_ANUAL, LINK_LUNAR, MEMBERSHIP_DESCHIS, NOTA_INCHIS } from './membershipConfig'

export default function Closing() {
  return (
    <section id="closing" className="noise-layer">
      <div className="container">
        <FadeIn as="p" className="closing-text">
          Dacă ai citit până aici, știi deja că problema nu ești tu. Știi că ai muncit. Știi că
          ai încercat. Știi că ceva mai adânc decât disciplina sau strategia te-a ținut în
          același loc.
        </FadeIn>
        <FadeIn as="p" delay={1} className="closing-text">
          Programul acesta îți oferă șansa să devii, în sfârșit, tu, fără tiparele care au decis
          până acum cât îți este permis să ai, să ceri, să primești.
        </FadeIn>
        <FadeIn
          as="p"
          delay={2}
          className="closing-text gradient-text"
          style={{ fontSize: '1.2rem', fontStyle: 'normal', fontWeight: 600 }}
        >
          {MEMBERSHIP_DESCHIS ? 'Locul tău este aici. Momentul potrivit este acum.' : 'Locul tău este aici.'}
        </FadeIn>
        <FadeIn delay={3} className="cta-group centered">
          <a href={LINK_LUNAR} className="btn btn-gold">
            {MEMBERSHIP_DESCHIS ? 'Vreau să încep, 197 RON / lună' : BUTON_LISTA}
          </a>
          {MEMBERSHIP_DESCHIS && (
            <a href={LINK_ANUAL} className="btn btn-outline-light">
              Aleg parcursul complet, 1.970 RON / an
            </a>
          )}
        </FadeIn>
        <FadeIn as="p" delay={3} className="guarantee-note" style={{ textAlign: 'center' }}>
          {MEMBERSHIP_DESCHIS ? 'Garanție 14 zile. Rambursare completă, fără condiții.' : NOTA_INCHIS}
        </FadeIn>
      </div>
    </section>
  )
}
