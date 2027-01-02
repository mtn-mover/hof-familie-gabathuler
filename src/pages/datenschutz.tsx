import Layout from '@/components/Layout'
import SeitenKopf from '@/components/SeitenKopf'
import { ProtectedEmailLink } from '@/components/ProtectedContact'

export default function DatenschutzPage() {
  return (
    <Layout
      title="Datenschutz"
      description="Datenschutzerklärung von Hof Familie Gabathuler in Fläsch."
    >
      <SeitenKopf titel="Datenschutzerklärung" />

      <section className="pt-10 pb-16 md:pt-12 md:pb-24">
        <div className="container-custom">
          <div className="fliesstext space-y-10 max-w-2xl">
            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">
                Verantwortliche Stelle
              </h2>
              <p>
                Hof Familie Gabathuler
                <br />
                St. Luzi 15
                <br />
                7306 Fläsch
                <br />
                E-Mail:{' '}
                <ProtectedEmailLink className="textlink" />
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">
                Welche Daten wir erheben
              </h2>
              <p>
                Wenn Sie unser Bestell- oder Kontaktformular verwenden, erheben wir die von Ihnen
                angegebenen Daten: Name, Adresse, Telefonnummer, E-Mail-Adresse sowie den Inhalt
                Ihrer Bestellung bzw. Nachricht. Diese Daten verwenden wir ausschliesslich zur
                Bearbeitung Ihrer Bestellung oder Anfrage. Es erfolgt keine Weitergabe zu
                Werbezwecken und kein Verkauf an Dritte.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">
                Cookies und Tracking
              </h2>
              <p>
                Diese Website verwendet keine Analyse- oder Werbe-Cookies und kein
                Besucher-Tracking.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">Dienstleister</h2>
              <p>
                Für den Betrieb der Website setzen wir technische Dienstleister ein, die Daten in
                unserem Auftrag verarbeiten: Vercel (Hosting), Resend (E-Mail-Versand) und Upstash
                (Datenspeicherung). Auf der Kontaktseite ist eine Karte von Google Maps eingebettet;
                beim Aufruf dieser Seite kann Google Daten wie Ihre IP-Adresse erfassen.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">Speicherdauer</h2>
              <p>
                Wir bewahren Ihre Daten nur so lange auf, wie es für die Bearbeitung Ihrer
                Bestellung oder Anfrage sowie zur Erfüllung gesetzlicher Pflichten erforderlich
                ist.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-lg font-medium text-tinte mb-2">Ihre Rechte</h2>
              <p>
                Sie haben jederzeit das Recht auf Auskunft über Ihre bei uns gespeicherten Daten
                sowie auf deren Berichtigung oder Löschung. Wenden Sie sich dazu einfach per E-Mail
                an uns.
              </p>
            </div>

            <p className="text-sm text-tinte-matt">Stand: Juli 2026</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
