import type { Metadata } from 'next'
import TestHero from '@/components/TestHero'
import TestBeneficii from '@/components/TestBeneficii'
import TestCta from '@/components/TestCta'
import TestTestimoniale from '@/components/TestTestimoniale'
import TestPoveste from '@/components/TestPoveste'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'

// Titlul lung e pentru Google; cel scurt e pentru rețele sociale. Facebook taie
// titlul unei previzualizări din comentariu pe la 30 de caractere, iar linkurile
// se distribuie tocmai în comentarii — un titlu lung s-ar tăia fix unde contează.
const title = 'Testul Rănilor Financiare — test gratuit, 5 minute'
const shortTitle = 'Testul Rănilor Financiare'
const description =
  'Descoperă în doar 5 minute ce anume îți sabotează relația cu banii – și care este primul pas spre abundență și stabilitate financiară.'
const shortDescription = 'Află care dintre cele 6 răni financiare te blochează acum.'

const url = '/rani-financiare.html'
const ogImage = '/og-test-rani-financiare-v2.png'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title: shortTitle,
    description: shortDescription,
    url,
    type: 'website',
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: shortTitle,
    description: shortDescription,
    images: [ogImage],
  },
}

// Brandul nou (paleta din 2026-10-07, aplicată aici pe 2026-11-26): fildeș–șampanie, ciocolată pe titluri și
// butoane, auriu doar pe litere și linii. Stilurile sunt doar pentru pagina asta (clasa .tema-test), ca
// paginile care folosesc aceleași componente comune din globals.css să rămână neatinse. Textele și pozele
// sunt cele de dinainte.
const css = `
.tema-test{--violet-deep:#3E3226;--violet-dark:#3E3226;--violet-deepest:#3E3226;--gold:#A8814F;--cream:#FAF6EE;
  --bg-off:#F4EBDD;--text:#3E3226;--text-mid:#6B5A4A;--text-light:#6B5A4A;--border:rgba(168,129,79,.22);--border-light:rgba(168,129,79,.22);
  --bronz:#6E4A26;--auriu-satin:linear-gradient(115deg,#6B4C2A 0%,#9C7442 30%,#C9A46A 50%,#94703F 70%,#6B4C2A 100%);
  background:#FAF6EE;color:#3E3226}
.tema-test h1,.tema-test h2,.tema-test h3{font-weight:500;color:#3E3226}
.tema-test .section-label,.tema-test .story-eyebrow{color:var(--bronz);font-weight:500;letter-spacing:.16em;font-size:.75rem}

.tema-test #test-hero{background:linear-gradient(170deg,#FBF7F0 0%,#EFE3CF 100%)}
.tema-test #test-hero .hero-bg{background:radial-gradient(ellipse at 85% 20%,rgba(216,191,167,.45) 0%,transparent 55%),radial-gradient(ellipse at 5% 90%,rgba(234,220,205,.7) 0%,transparent 55%)}
.tema-test #test-hero .hero-grid{background-image:radial-gradient(rgba(62,50,38,.05) 1px,transparent 1px)}
.tema-test .pill-badge{border-color:rgba(168,129,79,.35);background:rgba(255,253,248,.7);color:#3E3226}
.tema-test .pill-dot{background:#A8814F}
.tema-test .hero-anxiety{color:#8A6A4F}
.tema-test #test-hero h1.gradient-text{background:var(--auriu-satin);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-bottom:.08em}
.tema-test .hero-subtitle{color:#6B5A4A}
.tema-test .hero-byline{font-family:var(--font-poppins),sans-serif;color:var(--bronz);font-weight:400;letter-spacing:.04em}
.tema-test .hero-photo-col img{border-radius:200px 200px 24px 24px;border:0;box-shadow:0 30px 60px -30px rgba(62,50,38,.4)}

.tema-test .btn-gold{background:#3E3226;color:#FAF6EE;border-radius:999px;padding:18px 32px;font-weight:500;font-size:.8125rem;
  letter-spacing:.14em;text-transform:uppercase;box-shadow:inset 0 0 0 1px rgba(230,207,162,.35)}
.tema-test .btn-gold:hover{background:#8A6A4F;box-shadow:inset 0 0 0 1px rgba(230,207,162,.5),0 14px 30px -16px rgba(62,50,38,.6)}

.tema-test .benefit-num{border-color:#A8814F;color:var(--bronz)}
.tema-test .benefit-item p{color:#3E3226}

.tema-test #test-cta{background:linear-gradient(170deg,#EDE0CC 0%,#E4D3BC 100%)!important}
.tema-test #test-cta h2,.tema-test #test-closing h2{color:#3E3226!important}
.tema-test #test-cta p,.tema-test #test-closing p{color:#6B5A4A!important}

.tema-test #test-testimoniale{background:#FAF6EE}
.tema-test .testi-card{background:linear-gradient(160deg,#FFFDF8 0%,#FAF6EE 100%);border:1px solid rgba(168,129,79,.22);border-top:2px solid #C9A46A;border-radius:28px;box-shadow:0 24px 50px -40px rgba(62,50,38,.5)}
.tema-test .testi-star{background:#C9A46A}
.tema-test .testi-theme{color:var(--bronz);font-weight:500}
.tema-test .testi-quote{color:#3E3226;font-size:1.125rem}
.tema-test .testi-quote::before{color:#A8814F;opacity:.5}
.tema-test .testi-attr{font-family:var(--font-poppins),sans-serif;font-weight:400;color:#6B5A4A}

.tema-test .founder-story{background:rgba(255,253,248,.85);border:1px solid rgba(168,129,79,.22);border-radius:34px;box-shadow:0 30px 70px -40px rgba(62,50,38,.45)}
.tema-test .founder-story-header{border-bottom-color:rgba(168,129,79,.25)}
.tema-test .founder-photo img{border-radius:24px;border:0;box-shadow:0 20px 40px -24px rgba(62,50,38,.45)}
.tema-test .founder-photo-caption span{font-family:var(--font-poppins),sans-serif;color:#6B5A4A}
.tema-test .story-highlight{color:#6E4A26}

.tema-test #test-closing{background:linear-gradient(170deg,#FBF7F0 0%,#EFE3CF 100%)!important}

.tema-test #nota-legala{background:#EFE3CF;border:0}
.tema-test #nota-legala p{font-family:var(--font-poppins),sans-serif;font-size:13px;line-height:1.6;color:#566375}
.tema-test footer{background:#3E3226;border:0}
.tema-test footer p{font-family:var(--font-poppins),sans-serif;color:#EADCCD}
.tema-test footer a,.tema-test .footer-nav a,.tema-test .footer-legal a{font-family:var(--font-poppins),sans-serif;color:#FAF6EE}
.tema-test #cookie-banner{background:#FAF6EE;border:1px solid #D8BFA7;box-shadow:0 12px 32px -14px rgba(62,50,38,.45)}
.tema-test #cookie-banner p{font-family:var(--font-poppins),sans-serif;color:#3E3226}
.tema-test .cookie-accept{background:#3E3226;color:#FAF6EE}
.tema-test .cookie-accept:hover{background:#2A2119}
.tema-test .cookie-decline{background:transparent;border:1px solid #8A6A4F;color:#3E3226}
`

export default function TestRaniFinanciarePage() {
  return (
    <main className="tema-test">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <TestHero />
      <TestBeneficii />
      <TestCta />
      <TestTestimoniale />
      <TestPoveste />
      <Footer
        disclaimer="Acest test este un instrument de autoevaluare și reflecție, cu scop informativ și educațional. Nu constituie consultanță financiară, psihologică sau terapeutică individuală, iar rezultatele nu înlocuiesc opinia unui specialist. Interpretările și recomandările sunt orientative și pot varia în funcție de contextul personal al fiecărei persoane."
      />
      <CookieBanner />
    </main>
  )
}
