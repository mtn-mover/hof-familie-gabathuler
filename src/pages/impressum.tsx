import Layout from '@/components/Layout'
import SeitenKopf from '@/components/SeitenKopf'
import { ProtectedEmailLink, ProtectedPhoneLink } from '@/components/ProtectedContact'

export default function ImpressumPage() {
  return (
    <Layout title="Impressum" description="Impressum von Hof Familie Gabathuler in Fläsch.">
      <SeitenKopf titel="Impressum" />

      <section className="pt-10 pb-16 md:pt-12 md:pb-24">
        <div className="container-custom">
          <div className="fliesstext space-y-10 max-w-2xl">
            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">
                Betreiber dieser Website
              </h2>
              <p>
                Hof Familie Gabathuler
                <br />
                St. Luzi 15
                <br />
                7306 Fläsch
                <br />
                Schweiz
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">Kontakt</h2>
              <p>
                Telefon:{' '}
                <ProtectedPhoneLink className="textlink" />
                <br />
                E-Mail:{' '}
                <ProtectedEmailLink className="textlink" />
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">Haftungsausschluss</h2>
              <p>
                Die Inhalte dieser Website wurden mit grösstmöglicher Sorgfalt erstellt. Für die
                Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir jedoch keine
                Gewähr. Preisangaben sind unverbindlich; massgebend ist der bei der Auslieferung
                ermittelte Preis nach tatsächlichem Gewicht.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">Urheberrecht</h2>
              <p>
                Die auf dieser Website veröffentlichten Inhalte und Bilder unterliegen dem
                Urheberrecht. Eine Verwendung ausserhalb dieser Website ist nur mit vorheriger
                schriftlicher Zustimmung gestattet.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
