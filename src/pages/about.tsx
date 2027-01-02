import Link from 'next/link'
import Layout from '@/components/Layout'
import Abschluss from '@/components/Abschluss'
import Angaben, { Punkte } from '@/components/Angaben'
import Bild, { Fotoalbum, type Foto } from '@/components/Bild'
import SeitenKopf from '@/components/SeitenKopf'
import { ProtectedEmailLink } from '@/components/ProtectedContact'

const geschichte = [
  {
    jahr: '1784',
    text: 'Thomas Risch, von Beruf Lehrer, übernahm durch Heirat mit Elsbeth Marugg 1837 den landwirtschaftlichen Betrieb im Cadluzi in Fläsch, der einst 1784 von Amandus Marugg und Eva Sulser erbaut wurde. Bereits damals wurde die betriebliche Existenz durch Viehhaltung, Ackerbau und Weinbau gesichert.',
  },
  {
    jahr: '1996',
    text: 'Fünf Generationen mit dem Familiennamen Risch bewirtschafteten den Betrieb bis zum Jahr 1996, als wieder durch Heirat, von Elsbeth Risch und Josef Gabathuler, der Name der Bewirtschafter änderte.',
  },
  {
    jahr: '2027',
    text: 'Seit dem 1. Januar 2027 führt Jann Gabathuler den Betrieb bereits in 7.\u00a0Generation weiter.',
  },
]

const haltung = [
  { name: 'Weide', wert: 'Im Sommer auf dem Fläscherberg' },
  { name: 'Aufzucht', wert: 'Das Kalb bleibt bei der Mutter' },
  { name: 'Alter', wert: 'Ca. 1 Jahr, natürliche Aufzucht' },
  { name: 'Betrieb', wert: 'Naturnahe Produktion' },
]

const kulturen = [
  {
    title: 'IP Suisse Weizen',
    flaeche: '2–3 Hektar',
    description:
      'Anbau von Brotweizen mit gänzlichem Verzicht auf Pflanzenschutzmittel, also pestizidfreie Produktion.',
    bild: { src: '/images/2026/weizenfeld.jpg', alt: 'Weizenfeld in Fläsch' },
  },
  {
    title: 'Maisanbau',
    flaeche: '2 Hektar',
    description:
      'Für die Ausmast der männlichen Tiere im Winter. Ein Teil wird stehend ab Feld für Berufskollegen verkauft.',
    bild: { src: '/images/2026/maisfeld-jung.jpg', alt: 'Maisfeld in der Bündner Herrschaft' },
  },
  {
    title: 'Kartoffelanbau',
    flaeche: '25 Aren',
    description: 'Für die eigene Direktvermarktung, frische Kartoffeln direkt ab Hof.',
    bild: { src: '/images/2026/kartoffeln-in-der-hand.jpg', alt: 'Frisch geerntete Kartoffeln' },
  },
]

const philosophie = [
  {
    title: 'Qualität vor Quantität',
    description:
      'Wir setzen auf hochwertige Produkte statt Massenproduktion. Jedes Tier erhält die Aufmerksamkeit, die es verdient.',
  },
  {
    title: 'Direktvermarktung ab Hof',
    description: 'Vom Stall direkt auf Ihren Teller, ohne Umwege und ohne Zwischenhändler.',
  },
  {
    title: 'Kurze Wege',
    description:
      'Transparente Produktion und kurze Transportwege sorgen für Frische und schonen die Umwelt.',
  },
  {
    title: 'Respekt für Tiere',
    description:
      'Artgerechte Haltung ist für uns selbstverständlich. Unsere Tiere leben in natürlicher Umgebung.',
  },
]

const fotos: Foto[] = [
  { src: '/images/2026/viehtrieb-wald.jpg', alt: 'Unterwegs mit der Herde' },
  { src: '/images/2026/getreideernte-traktor.jpg', alt: 'Getreideernte mit den Traktoren', quer: true },
  { src: '/images/farm/Kuh mit Mann.jpg', alt: 'Josef Gabathuler mit einer Kuh' },
  { src: '/images/2026/herde-auf-der-weide.jpg', alt: 'Mutterkühe und Kälber auf der Weide', quer: true },
  { src: '/images/2026/herde-unter-felswand.jpg', alt: 'Unsere Herde vor der Felswand' },
  { src: '/images/2026/kartoffelernte.jpg', alt: 'Kartoffelernte auf dem Feld' },
  { src: '/images/2026/kalb-trinkt.jpg', alt: 'Kalb trinkt bei der Mutterkuh', quer: true },
  { src: '/images/2026/strohballen.jpg', alt: 'Strohernte mit Traktor und Ballenwagen' },
]

export default function AboutPage() {
  return (
    <Layout
      title="Unser Hof und seine Geschichte"
      description="Bauernhof in Fläsch seit 1784, heute in 7. Generation: Mutterkuhhaltung, Ackerbau und Weinbau der Familie Gabathuler in der Bündner Herrschaft."
    >
      <SeitenKopf
        titel="Familie Gabathuler"
        bild={{
          src: '/images/family/Familie Gabathuler.JPG',
          alt: 'Familie Gabathuler auf ihrem Hof',
        }}
      >
        <p>Landwirtschaft in der Bündner Herrschaft: Mutterkühe, Ackerbau und Reben in Fläsch.</p>
      </SeitenKopf>

      {/* Family */}
      <section className="section">
        <div className="container-custom grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="section-title mb-5">Jeden Tag mit Tieren und Natur</h2>
            <div className="fliesstext space-y-4 mb-8">
              <p>
                Wir sind die Familie Gabathuler aus Fläsch in der Bündner Herrschaft. An unserem Leben
                auf dem Bauernhof schätzen wir besonders den täglichen Kontakt zu den Tieren und zur
                Natur sowie die abwechslungsreiche Arbeit, die damit verbunden ist.
              </p>
              <p>
                Es ist uns wichtig, die Kreisläufe auf unserem Betrieb zu erhalten und unsere Böden
                sorgfältig, nachhaltig und verantwortungsvoll zu bewirtschaften.
              </p>
            </div>
            <Angaben
              zeilen={[
                { name: 'Adresse', wert: 'St. Luzi 15, 7306 Fläsch' },
                {
                  name: 'Telefon',
                  wert: (
                    <a href="tel:+41796400183" className="textlink">
                      079 640 01 83
                    </a>
                  ),
                },
                { name: 'E-Mail', wert: <ProtectedEmailLink className="textlink" /> },
              ]}
            />
          </div>
          <Bild
            src="/images/family/Familie Gabathuler2.jpg"
            alt="Familie Gabathuler"
            sizes="(max-width: 1024px) 100vw, 560px"
            className="lg:col-span-6"
          />
        </div>
      </section>

      {/* History: the year stands next to the paragraph it belongs to */}
      <section id="geschichte" className="bg-ton scroll-mt-16">
        <div className="container-custom section grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <Bild
            src="/images/2026/hof-cadluzi.jpg"
            alt="Das Bauernhaus im Cadluzi in Fläsch mit Dorfbrunnen"
            legende="Das Bauernhaus im Cadluzi mit Dorfbrunnen"
            format="aspect-[4/5]"
            sizes="(max-width: 1024px) 100vw, 480px"
            className="lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <h2 className="section-title mb-8">Seit 1784 im Cadluzi</h2>
            <ol className="border-b border-linie">
              {geschichte.map(({ jahr, text }) => (
                <li
                  key={jahr}
                  className="border-t border-linie py-6 grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-6"
                >
                  <span className="font-serif text-[1.75rem] leading-8 text-secondary-600 tabular-nums">
                    {jahr}
                  </span>
                  <p className="fliesstext">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Suckler cows */}
      <section id="mutterkuhhaltung" className="section scroll-mt-16">
        <div className="container-custom grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="section-title mb-5">Mutterkuhhaltung in Fläsch</h2>
            <div className="fliesstext space-y-4 mb-8">
              <p>
                Unser Hof liegt in Fläsch, umgeben von der Bündner Bergwelt. Hier betreiben wir
                naturnahe Mutterkuhhaltung, bei der die Kälber bei ihren Müttern aufwachsen.
              </p>
              <p>
                Im Sommer verbringen unsere Tiere die warmen Monate auf der Sommerresidenz
                Fläscherberg. Die frische Bergluft, das saftige Gras und die natürliche
                Bewegungsfreiheit sorgen für gesunde, glückliche Tiere und erstklassiges Fleisch.
              </p>
            </div>
            <Angaben zeilen={haltung} />
          </div>
          <Bild
            src="/images/farm/Kuehe auf Alp.jpg"
            alt="Kühe auf der Alp mit Bergpanorama"
            legende="Kühe auf der Alp mit Bergpanorama"
            sizes="(max-width: 1024px) 100vw, 700px"
            className="lg:col-span-7"
          />
        </div>
      </section>

      {/* Crops */}
      <section id="ackerbau" className="pb-16 md:pb-24 scroll-mt-24">
        <div className="container-custom">
          <h2 className="section-title mb-8 md:mb-12">Was auf unseren Feldern wächst</h2>
          <div className="grid gap-10 md:grid-cols-3 md:gap-6">
            {kulturen.map(({ title, flaeche, description, bild }) => (
              <div key={title}>
                <Bild {...bild} sizes="(max-width: 768px) 100vw, 400px" />
                <div className="mt-5 mb-1 flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-medium text-tinte">{title}</h3>
                  <span className="text-sm text-tinte-matt whitespace-nowrap tabular-nums">
                    {flaeche}
                  </span>
                </div>
                <p className="fliesstext">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vines */}
      <section id="weinbau" className="bg-ton scroll-mt-16">
        <div className="container-custom section grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <Bild
            src="/images/2026/rebberg-flaesch.jpg"
            alt="Rebberge in der Bündner Herrschaft"
            sizes="(max-width: 1024px) 100vw, 700px"
            className="lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <h2 className="section-title mb-5">Trauben aus der Bündner Herrschaft</h2>
            <p className="fliesstext">
              Wir produzieren Trauben der Sorten Blauburgunder, Chardonnay und Completer für Winzer aus
              dem Dorf sowie für die Rutishauser-DiVino SA.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section">
        <div className="container-custom">
          <Punkte titel="Wofür wir stehen" punkte={philosophie} />
        </div>
      </section>

      {/* Photos */}
      <section className="pb-16 md:pb-24">
        <div className="container-custom">
          <h2 className="section-title mb-8 md:mb-12">Bilder von unserem Hof</h2>
          <Fotoalbum fotos={fotos} />
        </div>
      </section>

      <Abschluss
        titel="Lernen Sie uns kennen"
        text="Besuchen Sie unseren Hofladen in Fläsch oder kontaktieren Sie uns für eine Bestellung."
      >
        <Link href="/contact" className="btn-primary">
          Kontakt aufnehmen
        </Link>
        <Link href="/bestellen" className="btn-secondary">
          Fleisch bestellen
        </Link>
      </Abschluss>
    </Layout>
  )
}
