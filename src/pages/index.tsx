import Image from 'next/image'
import Link from 'next/link'
import AnkerLink from '@/components/AnkerLink'
import Layout from '@/components/Layout'
import Angaben from '@/components/Angaben'
import Bild, { Fotoalbum, type Foto } from '@/components/Bild'
import { PfeilRechts } from '@/components/Icons'

const angebote = [
  {
    title: 'Hofladen',
    description:
      'Rindfleisch, Würste, Alpkäse, Eier und Kartoffeln, je nach Saison. Das Lädeli steht direkt auf dem Hof.',
    href: '/hofladen',
    linkText: 'Zum Hofladen',
    bild: { src: '/images/2026/bratwuerste.jpg', alt: 'Rindsbratwürste vom Hof' },
    breite: 'md:col-span-5',
  },
  {
    title: 'Mutterkuhhaltung',
    description:
      'Die Kälber wachsen bei ihren Müttern auf und sind von April bis November auf der Weide.',
    href: '/about#mutterkuhhaltung',
    linkText: 'So leben unsere Tiere',
    bild: { src: '/images/2026/kalb-trinkt.jpg', alt: 'Kalb trinkt bei der Mutterkuh' },
    breite: 'md:col-span-4',
  },
  {
    title: 'Ackerbau',
    description:
      'Brotweizen ohne Pflanzenschutzmittel, Mais für die Tiere und Kartoffeln für den Hofladen.',
    href: '/about#ackerbau',
    linkText: 'Unsere Kulturen',
    bild: { src: '/images/2026/weizenfeld.jpg', alt: 'Weizenfeld in Fläsch' },
    breite: 'md:col-span-3',
  },
]

const fotos: Foto[] = [
  { src: '/images/2026/kuehe-st-luzisteig.jpg', alt: 'Unsere Kühe unterwegs auf der St. Luzisteig' },
  { src: '/images/2026/maehdrescher.jpg', alt: 'Getreideernte im Abendlicht', quer: true },
  { src: '/images/farm/Viele Kuehe.jpg', alt: 'Unsere Kuhherde auf der Weide', quer: true },
  { src: '/images/2026/mutterkuh-mit-kalb.jpg', alt: 'Mutterkuh mit ihrem Kalb' },
  { src: '/images/farm/Kuehe auf Alp.jpg', alt: 'Kühe auf der Alp mit Bergpanorama', quer: true },
  { src: '/images/2026/alpkaese.jpg', alt: 'Alpkäse im Käsekeller', quer: true },
  { src: '/images/2026/reben-im-herbst.jpg', alt: 'Reife Trauben im Rebberg' },
  { src: '/images/farm/Acker3.jpg', alt: 'Kartoffelpflanzen auf dem Feld', quer: true },
  { src: '/images/hofladen/Hofladen von innen.jpg', alt: 'Unser Hofladen von innen', quer: true },
]

export default function Home() {
  return (
    <Layout>
      {/* Hero: the headline sits in the empty sky of the photo, on small screens above it */}
      <section className="relative overflow-hidden lg:h-[calc(100svh-72px)] lg:min-h-[600px] lg:max-h-[880px]">
        <div className="container-custom relative z-10 pt-12 pb-10 lg:pt-20">
          <div className="auftritt max-w-[36rem]">
            <h1 className="text-[2.5rem] leading-[1.08] sm:text-[3.25rem] lg:text-[4rem] lg:leading-[1.05] tracking-[-0.025em] font-normal text-tinte">
              Rindfleisch <br className="hidden sm:block" />
              ab Hof in Fläsch
            </h1>
            <p className="mt-5 max-w-md lg:max-w-[23rem] xl:max-w-[30rem] text-lg leading-7 text-tinte lg:mt-6">
              Im Lädeli Tag und Nacht mit Selbstbedienung, oder als Mischpaket auf Bestellung. Von der
              Familie Gabathuler in der Bündner Herrschaft.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/bestellen" className="btn-primary">
                Fleisch bestellen
              </Link>
              <Link href="/hofladen" className="btn-secondary">
                Zum Hofladen
              </Link>
            </div>
          </div>
        </div>
        <div className="relative h-[72vw] max-h-[560px] lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
          <Image
            src="/images/hero/Hero.jpg"
            alt="Traktor mit Ladewagen auf den Feldern in Fläsch"
            fill
            className="object-cover object-[42%_100%] lg:object-[50%_100%]"
            priority
            quality={90}
            sizes="100vw"
          />
          <div className="himmel hidden lg:block absolute inset-0" />
        </div>
      </section>

      {/* What the farm offers */}
      <section className="section">
        <div className="container-custom">
          <h2 className="section-title mb-8 md:mb-12">Vom Stall und vom Feld ins Lädeli</h2>
          <div className="grid gap-10 md:grid-cols-12 md:gap-6">
            {angebote.map(({ title, description, href, linkText, bild, breite }) => (
              <div key={title} className={breite}>
                <Bild
                  {...bild}
                  format="aspect-[4/3] md:aspect-auto md:h-[320px] lg:h-[400px]"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                <h3 className="mt-5 mb-1 text-lg font-medium text-tinte">{title}</h3>
                <p className="fliesstext">{description}</p>
                <AnkerLink href={href} className="textlink mt-3">
                  {linkText}
                  <PfeilRechts />
                </AnkerLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family */}
      <section className="pb-16 md:pb-24">
        <div className="container-custom grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <Bild
            src="/images/family/Familie Gabathuler.JPG"
            alt="Familie Gabathuler auf ihrem Hof in Fläsch"
            format="aspect-[3/2]"
            sizes="(max-width: 1024px) 100vw, 700px"
            className="lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <h2 className="section-title mb-5">Seit 1784 im Cadluzi, heute in 7.&nbsp;Generation</h2>
            <div className="fliesstext space-y-4">
              <p>
                Seit Generationen bewirtschaften wir unseren Hof in Fläsch mit Respekt für die Natur.
                Seit dem 1. Januar 2027 führt ihn Jann Gabathuler.
              </p>
              <p>
                Die Kälber grasen mit ihren Müttern auf unseren Wiesen mit Blick auf die Bündner
                Bergwelt. Diese natürliche Aufzucht schmeckt man.
              </p>
            </div>
            <AnkerLink href="/about#geschichte" className="btn-secondary mt-8">
              Unsere Geschichte
            </AnkerLink>
          </div>
        </div>
      </section>

      {/* Farm shop */}
      <section className="bg-ton">
        <div className="container-custom section grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="section-title mb-5">Das Lädeli ist Tag und Nacht offen</h2>
            <p className="fliesstext mb-8">
              Sie nehmen die Produkte, schreiben sie mit dem Preis ins Einkaufsheft und bezahlen den
              Betrag. Einen Termin brauchen Sie nicht.
            </p>
            <Angaben
              zeilen={[
                { name: 'Offen', wert: 'Täglich, 24 Stunden' },
                { name: 'Bezahlen', wert: 'Twint oder bar' },
                {
                  name: 'Adresse',
                  wert: (
                    <address className="not-italic">
                      Familie Gabathuler
                      <br />
                      St. Luzi 15, 7306 Fläsch
                    </address>
                  ),
                },
                {
                  name: 'Telefon',
                  wert: (
                    <a href="tel:+41796400183" className="textlink">
                      079 640 01 83
                    </a>
                  ),
                },
              ]}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/hofladen" className="btn-primary">
                Mehr zum Hofladen
              </Link>
              <Link href="/contact" className="btn-secondary">
                Kontakt aufnehmen
              </Link>
            </div>
          </div>
          <Bild
            src="/images/hofladen/Hero.jpg"
            alt="Unser Hofladen in Fläsch, das Selbstbedienungslädeli vor der Scheune"
            format="aspect-[4/5]"
            position="object-bottom"
            sizes="(max-width: 1024px) 100vw, 560px"
            className="order-first lg:order-none lg:col-span-6"
          />
        </div>
      </section>

      {/* Photos */}
      <section className="section">
        <div className="container-custom">
          <h2 className="section-title mb-8 md:mb-12">Durchs Jahr auf dem Hof</h2>
          <Fotoalbum fotos={fotos} />
        </div>
      </section>
    </Layout>
  )
}
