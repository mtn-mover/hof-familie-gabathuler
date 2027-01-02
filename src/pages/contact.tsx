import { useState, FormEvent } from 'react'
import Link from 'next/link'
import Layout from '@/components/Layout'
import Abschluss from '@/components/Abschluss'
import Angaben from '@/components/Angaben'
import { Haken, Schliessen, Telefon } from '@/components/Icons'
import SeitenKopf from '@/components/SeitenKopf'
import {
  ProtectedEmailLink,
  ProtectedPhoneLink,
  useProtectedPhone,
} from '@/components/ProtectedContact'

export default function ContactPage() {
  const { phone, phoneLink } = useProtectedPhone()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    // Honeypot field for spam bots — stays empty for real users
    firma: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', phone: '', message: '', firma: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    }

    setIsSubmitting(false)

    // Reset status after 5 seconds
    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <Layout
      title="Kontakt und Anfahrt"
      description="So erreichen Sie den Hof Familie Gabathuler: St. Luzi 15, 7306 Fläsch, Telefon 079 640 01 83. Fragen zu Rindfleisch und Hofladen beantworten wir gerne."
    >
      <SeitenKopf
        titel="Kontakt"
        bild={{
          src: '/images/farm/Hero.jpg',
          alt: 'Traktor mit Ladewagen auf dem Hof Gabathuler in Fläsch',
          position: 'object-right',
        }}
      >
        <p>Haben Sie Fragen oder möchten Sie bestellen? Wir freuen uns auf Ihre Nachricht.</p>
      </SeitenKopf>

      <section className="section">
        <div className="container-custom grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="section-title mb-3">Schreiben Sie uns</h2>
            <p className="fliesstext mb-8">
              Füllen Sie das Formular aus und wir melden uns so schnell wie möglich bei Ihnen.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="feld-name">
                  Name <span className="text-tinte-matt">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="feld"
                  placeholder="Ihr vollständiger Name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="feld-name">
                  E-Mail <span className="text-tinte-matt">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="feld"
                  placeholder="ihre.email@beispiel.ch"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="feld-name">
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="feld"
                  placeholder="079 123 45 67"
                />
              </div>

              {/* Honeypot — hidden from real users, bots fill it */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="firma">Firma</label>
                <input
                  type="text"
                  id="firma"
                  name="firma"
                  value={formData.firma}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="feld-name">
                  Nachricht <span className="text-tinte-matt">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="feld"
                  placeholder="Ihre Nachricht"
                />
              </div>

              {/* Submit Button */}
              <div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
                  {isSubmitting ? 'Wird gesendet …' : 'Nachricht senden'}
                </button>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <p
                  role="status"
                  className="flex items-center gap-3 rounded-[10px] border border-secondary-600/30 bg-secondary-50 px-4 py-3 text-secondary-700"
                >
                  <Haken />
                  Vielen Dank. Ihre Nachricht wurde gesendet.
                </p>
              )}

              {submitStatus === 'error' && (
                <p
                  role="alert"
                  className="flex items-center gap-3 rounded-[10px] border border-red-700/30 bg-red-50 px-4 py-3 text-red-800"
                >
                  <Schliessen />
                  Es gab ein Problem. Bitte versuchen Sie es erneut.
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-5">
            <h2 className="section-title mb-3">Direkt erreichen</h2>
            <p className="fliesstext mb-8">Für Bestellungen rufen Sie uns am besten an.</p>
            <Angaben
              zeilen={[
                { name: 'Telefon', wert: <ProtectedPhoneLink className="textlink" /> },
                { name: 'E-Mail', wert: <ProtectedEmailLink className="textlink" /> },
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
                  name: 'Hofladen',
                  wert: (
                    <>
                      Täglich 24 Stunden offen
                      <br />
                      Selbstbedienung, Twint oder bar
                    </>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 md:pb-24">
        <div className="container-custom">
          <h2 className="section-title mb-8">So finden Sie uns</h2>
          <div className="h-[400px] rounded-xl overflow-hidden border border-linie bg-ton">
            <iframe
              src="https://maps.google.com/maps?q=St.+Luzi+15,+7306+Fl%C3%A4sch,+Schweiz&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Standort Hof Familie Gabathuler, St. Luzi 15, 7306 Fläsch"
            />
          </div>
        </div>
      </section>

      <Abschluss
        titel="Möchten Sie direkt bestellen?"
        text="Rufen Sie uns an, wir beraten Sie gerne persönlich."
      >
        {phoneLink && (
          <a href={`tel:${phoneLink}`} className="btn-primary">
            <Telefon />
            {phone}
          </a>
        )}
        <Link href="/bestellen" className="btn-secondary">
          Online bestellen
        </Link>
      </Abschluss>
    </Layout>
  )
}
