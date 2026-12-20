import Image from 'next/image'
import FadeIn from './FadeIn'
import { BUTON_LISTA, LINK_LUNAR, MEMBERSHIP_DESCHIS, NOTA_INCHIS } from './membershipConfig'

export default function Hero() {
  return (
    <section id="hero" className="noise-layer">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container">
        <div className="hero-inner">
          <div className="hero-text-col">
            <FadeIn className="hero-pills">
              <span className="pill-badge"><span className="pill-dot" />12 Module</span>
              <span className="pill-badge"><span className="pill-dot" />24 Sesiuni Live</span>
              <span className="pill-badge"><span className="pill-dot" />Garanție 14 Zile</span>
            </FadeIn>

            <FadeIn as="p" delay={1} className="hero-anxiety">
              Trăiești în anxietate financiară?
            </FadeIn>

            <FadeIn as="h1" delay={2} className="gradient-text">
              Fă pace cu banii tăi
            </FadeIn>

            <FadeIn as="p" delay={3} className="hero-subtitle">
              12 luni de transformare profundă. De la anxietate financiară la prosperitate
              sustenabilă, prin siguranță interioară.
            </FadeIn>

            <FadeIn delay={3} className="cta-group">
              <a href={LINK_LUNAR} className="btn btn-gold">
                {MEMBERSHIP_DESCHIS ? 'Vreau să încep transformarea' : BUTON_LISTA}
              </a>
            </FadeIn>

            <FadeIn as="p" delay={3} className="guarantee-note">
              {MEMBERSHIP_DESCHIS ? 'Garanție 14 zile. Rambursare completă, fără condiții.' : NOTA_INCHIS}
            </FadeIn>
          </div>

          <FadeIn delay={2} className="hero-photo-col">
            <Image
              src="/daniela-bostan.jpg"
              alt="Daniela Bostan — EFT Practitioner & Matrix Reimprinting Specialist"
              width={340}
              height={420}
              priority
              style={{ objectFit: 'cover', objectPosition: 'top' }}
            />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
