import { useState, useEffect } from 'react'
import Link from 'next/link'
import Layout from '@/components/Layout'
import Abschluss from '@/components/Abschluss'
import Angaben, { Punkte } from '@/components/Angaben'
import Bild, { Fotoalbum, type Foto } from '@/components/Bild'
import HaeufigeFragen, { type Frage } from '@/components/HaeufigeFragen'
import { Extern } from '@/components/Icons'
import SeitenKopf from '@/components/SeitenKopf'
import type { SaisonalesProdukt } from './api/saisonales'

const angebot = [
  {
    title: 'Rindfleisch',
    description:
      'Mischpakete und einzelne Fleischstücke aus unserer Mutterkuhhaltung, Trockenfleisch und verschiedene Würste',
  },
  {
    title: 'Alpkäse und Alpbutter',
    description: 'Käse und Butter von der Alp, dazu frische Eier vom Hof',
  },
  {
    title: 'Saisonale Produkte',
    description: 'Je nach Saison weitere Hofprodukte wie Kartoffeln',
  },
]

const gruende = [
  {
    title: 'Direktvermarktung',
    description: 'Vom Hof direkt zu Ihnen, ohne Zwischenhändler.',
  },
  {
    title: 'Persönliche Beratung',
    description: 'Wir nehmen uns Zeit für Ihre Fragen.',
  },
  {
    title: 'Regionale Qualität',
    description: 'Produkte aus dem Bündnerland.',
  },
  {
    title: 'Transparenz',
    description: 'Sie wissen, woher Ihr Fleisch kommt.',
  },
]

const fragen: Frage[] = [
  {
    frage: 'Wo kann ich in der Bündner Herrschaft Fleisch direkt vom Bauernhof kaufen?',
    antwort:
      'Bei uns in Fläsch. Auf dem Hof Familie Gabathuler verkaufen wir Rindfleisch aus eigener Mutterkuhhaltung. Im Hofladen nehmen Sie Fleisch, Würste und Trockenfleisch direkt mit. Mischpakete und einzelne Stücke nach Mass bestellen Sie online.',
    link: { href: '/bestellen', text: 'Rindfleisch bestellen' },
  },
  {
    frage: 'Wann ist der Hofladen offen?',
    antwort:
      'Rund um die Uhr, sieben Tage die Woche, auch am Sonntag und an Feiertagen. Der Laden ist mit Selbstbedienung, Sie brauchen keinen Termin.',
  },
  {
    frage: 'Was gibt es im Hofladen zu kaufen?',
    antwort:
      'Je nach Saison Rindfleisch, Rindsbratwürste, Siedwürste, Salsiz, Mostbröckli, Alpkäse, Eier, Kartoffeln und Traubentau. Traubentau ist unsere alkoholfreie Traubenschorle.',
  },
  {
    frage: 'Wie bezahle ich im Hofladen?',
    antwort:
      'Bar oder mit Twint. Sie nehmen die Produkte, schreiben sie mit dem Preis ins Einkaufsheft und bezahlen den Betrag.',
  },
  {
    frage: 'Wo ist der Hofladen und hat es Parkplätze?',
    antwort:
      'Der Hofladen steht direkt auf dem Bauernhof an der St. Luzi 15 in 7306 Fläsch. Parkplätze sind am Hof vorhanden.',
  },
]

const fotos: Foto[] = [
  { src: '/images/hofladen/Hofladen von innen.jpg', alt: 'Der Hofladen von innen' },
  { src: '/images/2026/alpkaese.jpg', alt: 'Alpkäse im Käsekeller', quer: true },
  { src: '/images/hofladen/Hofladen Eier.jpg', alt: 'Frische Eier vom Hof' },
  { src: '/images/hofladen/Hofladen Angebot1.jpg', alt: 'Tiefkühler mit Fleisch, Bratwürsten und Siedwürsten' },
  { src: '/images/2026/bratwuerste.jpg', alt: 'Rindsbratwürste' },
  { src: '/images/hofladen/Hofladen2.JPG', alt: 'Unser Hofladen von aussen', quer: true },
  { src: '/images/hofladen/Hofladen Angebot2.jpg', alt: 'Alpkäse, Trockenfleisch und Eier im Kühlschrank', quer: true },
  { src: '/images/2026/siedwuerste.jpg', alt: 'Siedwürste vom Rind' },
  { src: '/images/hofladen/Hofladen Angebot3.jpg', alt: 'Alpkäse, Mostbröckli, Salsiz und Cadluzi-Eier' },
]

// Name on the left, what it is on the right, as on a handwritten shop board
const zeile = 'border-t border-linie py-6 grid gap-1 md:grid-cols-12 md:gap-12'

export default function HofladenPage() {
  const [saisonales, setSaisonales] = useState<SaisonalesProdukt[]>([])

  useEffect(() => {
    fetch('/api/saisonales')
      .then((res) => res.json())
      .then((data) => setSaisonales(data.saisonales || []))
      .catch(() => {})
  }, [])

  const verfuegbareProdukte = saisonales.filter((p) => p.verfuegbar)

  return (
    <Layout
      title="Hofladen in Fläsch mit Selbstbedienung"
      description="Hofladen in Fläsch, Bündner Herrschaft: Rindfleisch, Würste, Mostbröckli, Alpkäse, Eier und Kartoffeln direkt vom Bauernhof. Bezahlen mit Twint oder bar."
    >
      <SeitenKopf
        titel="Unser Hofladen in Fläsch"
        bild={{
          src: '/images/hofladen/Hero.jpg',
          alt: 'Hofladen der Familie Gabathuler, das Selbstbedienungslädeli vor der Scheune',
          position: 'object-[50%_78%]',
        }}
      >
        <p>Frische Produkte direkt vom Hof, mit Selbstbedienung rund um die Uhr.</p>
      </SeitenKopf>

      {/* Opening hours */}
      <section className="pt-12 md:pt-16">
        <div className="container-custom">
          <h2 className="sr-only">Öffnungszeiten und Bezahlung</h2>
          <dl className="grid sm:grid-cols-3 gap-x-12 border-b border-linie sm:border-b-0">
            {[
              { name: 'Offen', wert: 'Täglich, 24 Stunden' },
              { name: 'Einkaufen', wert: 'Selbstbedienung' },
              { name: 'Bezahlen', wert: 'Twint oder bar' },
            ].map(({ name, wert }) => (
              <div key={name} className="border-t border-linie py-4">
                <dt className="text-sm text-tinte-matt">{name}</dt>
                <dd className="mt-1 font-serif text-xl leading-7 text-tinte">{wert}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Range */}
      <section className="section">
        <div className="container-custom">
          <h2 className="section-title mb-8">Was es im Lädeli gibt</h2>
          <ul className="border-b border-linie">
            {angebot.map(({ title, description }) => (
              <li key={title} className={zeile}>
                <h3 className="md:col-span-5 font-serif text-xl leading-7 text-tinte">{title}</h3>
                <p className="md:col-span-7 fliesstext">{description}</p>
              </li>
            ))}
          </ul>

          {/* Seasonal products come from the admin area */}
          {verfuegbareProdukte.length > 0 && (
            <div className="mt-16">
              <h2 className="section-title mb-8">Aktuell im Angebot</h2>
              <ul className="border-b border-linie">
                {verfuegbareProdukte.map((produkt) => (
                  <li key={produkt.id} className={zeile}>
                    <div className="md:col-span-5">
                      <h3 className="font-serif text-xl leading-7 text-tinte">{produkt.name}</h3>
                      <span className="text-sm font-medium text-secondary-600">Verfügbar</span>
                    </div>
                    {produkt.beschreibung && (
                      <p className="md:col-span-7 fliesstext">{produkt.beschreibung}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Photos */}
      <section className="pb-10 md:pb-16">
        <div className="container-custom">
          <h2 className="section-title mb-8 md:mb-12">Einblicke in unseren Hofladen</h2>
          <Fotoalbum fotos={fotos} />
        </div>
      </section>

      {/* Location */}
      <section className="bg-ton">
        <div className="container-custom section grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <Bild
            src="/images/farm/Hero.jpg"
            alt="Traktor mit Ladewagen auf dem Hof in Fläsch, rechts der Hofladen"
            legende="Auf dem Hof, rechts der Hofladen"
            format="aspect-[3/2]"
            position="object-right"
            sizes="(max-width: 1024px) 100vw, 700px"
            className="lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <h2 className="section-title mb-5">Standort und Anfahrt</h2>
            <div className="fliesstext space-y-4 mb-8">
              <p>
                Unser Hofladen befindet sich direkt auf dem Bauernhof an der St. Luzi 15 in Fläsch. Das
                Dorf liegt im Bündner Rheintal, umgeben von Weinbergen und Bergen.
              </p>
              <p>
                Von der Hauptstrasse aus ist der Hof gut erreichbar. Parkplätze sind direkt am Hof
                vorhanden.
              </p>
            </div>
            <Angaben
              zeilen={[
                {
                  name: 'Adresse',
                  wert: (
                    <address className="not-italic">
                      Familie Gabathuler
                      <br />
                      St. Luzi 15
                      <br />
                      7306 Fläsch
                      <br />
                      Graubünden, Schweiz
                    </address>
                  ),
                },
                {
                  name: 'Karte',
                  wert: (
                    <a
                      href="https://maps.google.com/?q=St.+Luzi+15,+7306+Fläsch"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="textlink"
                    >
                      In Google Maps öffnen
                      <Extern />
                    </a>
                  ),
                },
              ]}
            />
            <Link href="/contact" className="btn-secondary mt-8">
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="pt-16 md:pt-24">
        <div className="container-custom">
          <Punkte titel="Warum beim Bauern kaufen?" punkte={gruende} />
        </div>
      </section>

      <HaeufigeFragen fragen={fragen} />

      <Abschluss
        titel="Möchten Sie den Hof sehen?"
        text="Rufen Sie uns an und vereinbaren Sie einen Termin. Gerne zeigen wir Ihnen unseren Hof und beraten Sie persönlich."
      >
        <a href="tel:+41796400183" className="btn-primary">
          079 640 01 83 anrufen
        </a>
        <Link href="/contact" className="btn-secondary">
          Kontaktformular
        </Link>
      </Abschluss>
    </Layout>
  )
}
