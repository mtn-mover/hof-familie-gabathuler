import { useState, useEffect, FormEvent, useMemo } from 'react'
import Layout from '@/components/Layout'
import HaeufigeFragen, { type Frage } from '@/components/HaeufigeFragen'
import { Haken, Plus, Schliessen } from '@/components/Icons'
import SeitenKopf from '@/components/SeitenKopf'
import { portionsGramm, portionsgroessen, standardPortion } from '@/lib/portionen'
import type { Termin } from './api/termine'
import type { Preise } from './api/preise'
import type { Bestellung } from './api/bestellen'

const fleischstuecke = [
  { key: 'siedfleisch', label: 'Siedfleisch' },
  { key: 'gehacktes', label: 'Gehacktes' },
  { key: 'geschnetzeltes', label: 'Geschnetzeltes' },
  { key: 'voressen', label: 'Voressen' },
  { key: 'braten', label: 'Braten' },
  { key: 'fleischvogelPlaetzli', label: 'Fleischvögel Plätzli' },
  { key: 'saftplaetzli', label: 'Saftplätzli' },
  { key: 'plaetzli', label: 'Plätzli' },
  { key: 'steak', label: 'Steak' },
  { key: 'huft', label: 'Huft' },
  { key: 'filet', label: 'Filet' },
  { key: 'leber', label: 'Leber' },
]

const fragen: Frage[] = [
  {
    frage: 'Woher stammt das Rindfleisch?',
    antwort:
      'Von unserem eigenen Hof in Fläsch, mitten in der Bündner Herrschaft. Die Kälber wachsen bei ihren Müttern auf. Von April bis November sind die Tiere auf der Weide rund ums Dorf und auf dem Fläscherberg. Das Fleisch stammt von zehn bis dreizehn Monate alten Jungtieren.',
    link: { href: '/about#mutterkuhhaltung', text: 'Mehr zu unserer Mutterkuhhaltung' },
  },
  {
    frage: 'Was ist in einem Mischpaket?',
    antwort:
      'Gehacktes, Geschnetzeltes, Siedfleisch, Voressen, Braten, Plätzli, Steak und Huft/Filet. Mischpakete gibt es mit 10, 15 oder 20 kg. Die ungefähren Mengen sehen Sie im Formular, sobald Sie eine Grösse wählen.',
  },
  {
    frage: 'Kann ich auch nur einzelne Stücke bestellen?',
    antwort:
      'Ja, mit oder ohne Mischpaket. Sie wählen das Fleischstück, die Portionengrösse von 150 bis 1000 g und die Anzahl Portionen.',
  },
  {
    frage: 'Wohin liefern Sie?',
    antwort:
      'Im Umkreis von 20 km um Fläsch, zum Beispiel nach Maienfeld, Jenins, Malans, Landquart, Bad Ragaz und Sargans. Wer weiter weg wohnt, holt die Bestellung bei uns auf dem Hof ab.',
  },
  {
    frage: 'Wann bekomme ich mein Fleisch?',
    antwort:
      'Zum Termin, den Sie im Formular wählen. Wir schlachten nur wenige Male im Jahr, darum gibt es feste Termine. Dazwischen finden Sie Rindfleisch je nach Vorrat im Hofladen.',
    link: { href: '/hofladen', text: 'Zum Hofladen' },
  },
  {
    frage: 'Kommt das Fleisch frisch oder gefroren?',
    antwort:
      'Frisch und vakuumiert, abgepackt in den Portionengrössen, die Sie bestellt haben.',
  },
  {
    frage: 'Wie bezahle ich die Bestellung?',
    antwort: 'Bar oder mit Twint, gleich wie im Hofladen.',
  },
  {
    frage: 'Was kostet das Fleisch?',
    antwort:
      'Die aktuellen Preise pro Kilo stehen im Formular. Der endgültige Preis kann je nach tatsächlichem Gewicht leicht abweichen.',
  },
]

// Base amounts for 10kg package (in kg)
const mischpaketInhalt10kg = [
  { kg: 1.7, name: 'Gehacktes' },
  { kg: 1.2, name: 'Geschnetzeltes' },
  { kg: 1.3, name: 'Siedfleisch' },
  { kg: 1.8, name: 'Voressen' },
  { kg: 2.0, name: 'Braten' },
  { kg: 0.8, name: 'Plätzli' },
  { kg: 0.6, name: 'Steak' },
  { kg: 0.6, name: 'Huft/Filet' },
]

const bratenOptionen = ['Braten', 'Plätzli für Fleischvögel', 'Saftplätzli']

type EinzelItem = {
  fleischstueck: string
  portionen: number
  portionsgroesse: string
}

export default function BestellenPage() {
  const [termine, setTermine] = useState<Termin[]>([])
  const [preise, setPreise] = useState<Preise | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  // Honeypot field for spam bots — stays empty for real users
  const [firma, setFirma] = useState('')

  // Einzelbestellungen state - dynamic list
  const [einzelItems, setEinzelItems] = useState<EinzelItem[]>([])

  // Form state
  const [formData, setFormData] = useState<Bestellung>({
    name: '',
    adresse: '',
    plzOrt: '',
    telefon: '',
    email: '',
    mitteilung: '',
    liefertermin: '',
    mischpaketGroesse: '',
    portionsgroesse: '',
    mehrGehacktes: false,
    bratenAufteilung: [],
    einzelbestellungen: [],
  })

  // Load termine and preise
  useEffect(() => {
    const loadData = async () => {
      try {
        const [termineRes, preiseRes] = await Promise.all([
          fetch('/api/termine'),
          fetch('/api/preise'),
        ])
        const termineData = await termineRes.json()
        const preiseData = await preiseRes.json()

        setTermine(termineData.termine || [])
        setPreise(preiseData.preise || null)
      } catch (error) {
        console.error('Error loading data:', error)
      }
      setIsLoading(false)
    }
    loadData()
  }, [])

  // Sync einzelItems to formData
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      einzelbestellungen: einzelItems.filter((item) => item.portionen > 0),
    }))
  }, [einzelItems])

  // Calculate totals
  const totals = useMemo(() => {
    if (!preise) return { mischpaket: 0, einzelstuecke: 0, gesamt: 0 }

    // Mischpaket total
    const mischpaketKg = formData.mischpaketGroesse ? parseInt(formData.mischpaketGroesse) : 0
    const mischpaketTotal = mischpaketKg * preise.mischpaketProKg

    // Einzelstücke total
    let einzelTotal = 0
    einzelItems.forEach((item) => {
      if (item.portionen > 0) {
        const fleischItem = fleischstuecke.find((f) => f.label === item.fleischstueck)
        if (fleischItem) {
          const pricePerKg =
            preise.einzelpreise[fleischItem.key as keyof typeof preise.einzelpreise] || 0
          const totalKg = (item.portionen * (portionsGramm(item.portionsgroesse) ?? 0)) / 1000
          einzelTotal += totalKg * pricePerKg
        }
      }
    })

    return {
      mischpaket: mischpaketTotal,
      einzelstuecke: einzelTotal,
      gesamt: mischpaketTotal + einzelTotal,
    }
  }, [formData.mischpaketGroesse, einzelItems, preise])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const hasEinzelbestellung = einzelItems.some((item) => item.fleischstueck && item.portionen > 0)
    if (!formData.mischpaketGroesse && !hasEinzelbestellung) {
      setSubmitStatus('error')
      setErrorMessage('Bitte wählen Sie ein Mischpaket oder mindestens ein Fleischstück aus.')
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const res = await fetch('/api/bestellen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, firma }),
      })

      const data = await res.json()

      if (res.ok) {
        setSubmitStatus('success')
        // Reset form
        setFormData({
          name: '',
          adresse: '',
          plzOrt: '',
          telefon: '',
          email: '',
          mitteilung: '',
          liefertermin: '',
          mischpaketGroesse: '',
          portionsgroesse: '',
          mehrGehacktes: false,
          bratenAufteilung: [],
          einzelbestellungen: [],
        })
        setEinzelItems([])
        setFirma('')
      } else {
        setSubmitStatus('error')
        setErrorMessage(data.error || 'Ein Fehler ist aufgetreten')
      }
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('Verbindungsfehler. Bitte versuchen Sie es später erneut.')
    }

    setIsSubmitting(false)
  }

  const updateField = (field: keyof Bestellung, value: string | boolean | string[]) => {
    setFormData({ ...formData, [field]: value })
  }

  const toggleBratenOption = (option: string) => {
    const current = formData.bratenAufteilung || []
    if (current.includes(option)) {
      updateField(
        'bratenAufteilung',
        current.filter((o) => o !== option)
      )
    } else {
      updateField('bratenAufteilung', [...current, option])
    }
  }

  // Einzelbestellung handlers
  const addEinzelItem = () => {
    setEinzelItems([
      ...einzelItems,
      { fleischstueck: '', portionen: 1, portionsgroesse: standardPortion },
    ])
  }

  const updateEinzelItem = (index: number, field: keyof EinzelItem, value: string | number) => {
    const updated = [...einzelItems]
    updated[index] = { ...updated[index], [field]: value }
    setEinzelItems(updated)
  }

  const removeEinzelItem = (index: number) => {
    setEinzelItems(einzelItems.filter((_, i) => i !== index))
  }

  const getItemPrice = (fleischstueck: string) => {
    if (!preise) return 0
    const fleischItem = fleischstuecke.find((f) => f.label === fleischstueck)
    if (!fleischItem) return 0
    return preise.einzelpreise[fleischItem.key as keyof typeof preise.einzelpreise] || 0
  }

  const calculateItemTotal = (item: EinzelItem) => {
    const pricePerKg = getItemPrice(item.fleischstueck)
    return ((item.portionen * (portionsGramm(item.portionsgroesse) ?? 0)) / 1000) * pricePerKg
  }

  // Success message
  if (submitStatus === 'success') {
    return (
      <Layout title="Bestellung gesendet" description="Ihre Bestellung wurde erfolgreich gesendet">
        <section className="section min-h-[60vh]">
          <div className="container-custom max-w-3xl" role="status">
            <h1 className="section-title mb-4">Ihre Bestellung ist bei uns</h1>
            <p className="fliesstext mb-8 max-w-xl">
              Vielen Dank für Ihre Bestellung. Sie erhalten in Kürze eine Bestätigungsmail. Wir werden
              uns bei Ihnen melden.
            </p>
            <button onClick={() => setSubmitStatus('idle')} className="btn-secondary">
              Neue Bestellung
            </button>
          </div>
        </section>
      </Layout>
    )
  }

  return (
    <Layout
      title="Rindfleisch bestellen ab Hof"
      description="Rindfleisch aus Mutterkuhhaltung online bestellen: Mischpakete mit 10, 15 oder 20 kg oder einzelne Stücke. Abholung in Fläsch oder Lieferung im Umkreis von 20 km."
    >
      <SeitenKopf titel="Rindfleisch bestellen">
        <p>Frisches Rindfleisch aus Mutterkuhhaltung, direkt vom Hof.</p>
        <p>Auslieferung im Umkreis von 20 km, ansonsten Abholung auf dem Betrieb.</p>
      </SeitenKopf>

      {/* Form */}
      <section className="pt-10 md:pt-12">
        <div className="container-custom">
          <form onSubmit={handleSubmit}>
            {/* Locked until the page is live, otherwise early input would be lost */}
            <fieldset disabled={isLoading} className="space-y-6 min-w-0 max-w-4xl">
            {/* Liefertermin */}
            <div className="bg-karte border border-linie rounded-2xl p-5 md:p-8">
              <h2 className="font-serif text-[1.375rem] leading-7 text-tinte mb-2">
                Liefertermin <span className="text-tinte-matt">*</span>
              </h2>
              <p className="text-tinte-weich mb-6">Bitte wählen Sie einen Termin aus:</p>
              {isLoading ? (
                <p className="text-tinte-weich">Termine werden geladen …</p>
              ) : termine.filter((t) => t.status === 'aktiv').length === 0 ? (
                <p className="text-tinte-weich">
                  Aktuell sind keine Termine verfügbar. Bitte kontaktieren Sie uns.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {termine.map((termin) => {
                    const isAusverkauft = termin.status === 'ausverkauft'
                    const isSelected = formData.liefertermin === termin.name
                    return (
                      <label
                        key={termin.id}
                        className={`relative flex flex-col items-center justify-center min-h-[56px] px-12 py-3 text-center rounded-[10px] border transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-secondary-600 has-[:focus-visible]:ring-offset-2 ${
                          isAusverkauft
                            ? 'border-linie bg-ton cursor-not-allowed'
                            : isSelected
                              ? 'border-secondary-600 ring-1 ring-secondary-600 bg-secondary-50 cursor-pointer'
                              : 'border-tinte/25 bg-white hover:border-tinte/50 cursor-pointer'
                        }`}
                      >
                        <input
                          type="radio"
                          name="liefertermin"
                          value={termin.name}
                          checked={isSelected}
                          onChange={(e) => updateField('liefertermin', e.target.value)}
                          className="sr-only"
                          required
                          disabled={isAusverkauft}
                        />
                        {/* Radio circle indicator */}
                        <span
                          className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border flex items-center justify-center ${
                            isAusverkauft
                              ? 'border-linie'
                              : isSelected
                                ? 'border-secondary-600 bg-secondary-600'
                                : 'border-tinte/40 bg-white'
                          }`}
                        >
                          {isSelected && !isAusverkauft && (
                            <span className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </span>
                        <span
                          className={`font-medium ${
                            isAusverkauft ? 'text-tinte-matt line-through' : 'text-tinte'
                          }`}
                        >
                          {termin.name}
                        </span>
                        {isAusverkauft && (
                          <span className="text-sm text-tinte-matt">
                            ausverkauft
                          </span>
                        )}
                      </label>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Mischpaket */}
            <div className="bg-karte border border-linie rounded-2xl p-5 md:p-8">
              <h2 className="font-serif text-[1.375rem] leading-7 text-tinte mb-2">Mischpaket</h2>
              <p className="text-tinte-weich mb-6">
                Wählen Sie eine Paketgrösse aus:
                {preise && ` (CHF ${preise.mischpaketProKg.toFixed(2)}/kg)`}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {['10', '15', '20'].map((size) => {
                  const isSelected = formData.mischpaketGroesse === size
                  return (
                    <label
                      key={size}
                      className={`relative flex flex-col items-center p-5 text-center rounded-[10px] border cursor-pointer transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-secondary-600 has-[:focus-visible]:ring-offset-2 ${
                        isSelected
                          ? 'border-secondary-600 ring-1 ring-secondary-600 bg-secondary-50'
                          : 'border-tinte/25 bg-white hover:border-tinte/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="mischpaketGroesse"
                        value={size}
                        checked={isSelected}
                        onChange={(e) => updateField('mischpaketGroesse', e.target.value)}
                        className="sr-only"
                      />
                      {/* Checkmark when selected */}
                      {isSelected && (
                        <Haken className="absolute top-4 right-4 text-secondary-600" />
                      )}
                      <span className="font-serif text-2xl leading-8 text-tinte">{size} kg</span>
                      {preise && (
                        <span className="text-tinte-weich tabular-nums">
                          CHF {(parseInt(size) * preise.mischpaketProKg).toFixed(0)}
                        </span>
                      )}
                    </label>
                  )
                })}
              </div>

              {formData.mischpaketGroesse && (
                <>
                  {/* Inhalt - Dynamic based on package size */}
                  <div className="border-t border-linie pt-5 my-6">
                    <h3 className="font-medium text-tinte mb-3">
                      Inhalt {formData.mischpaketGroesse}kg-Paket (ca.)
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-[15px] text-tinte-weich tabular-nums">
                      {mischpaketInhalt10kg.map((item) => {
                        const multiplier = parseInt(formData.mischpaketGroesse || '10') / 10
                        const amount = (item.kg * multiplier).toFixed(1)
                        return (
                          <div key={item.name}>
                            <span className="text-tinte">{amount} kg</span> {item.name}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Portionsgrösse Dropdown */}
                  <div className="mb-6">
                    <label className="feld-name">
                      Gewünschte Portionsgrösse
                    </label>
                    <select
                      value={formData.portionsgroesse}
                      onChange={(e) => updateField('portionsgroesse', e.target.value)}
                      className="feld max-w-xs"
                    >
                      <option value="">Bitte wählen</option>
                      {portionsgroessen.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <p className="text-sm text-tinte-matt mt-2">
                      Frei wählbar von 150 bis 1000 g. Richtwert: 250 g reichen für 2 Personen.
                    </p>
                  </div>

                  {/* Sonderwünsche - Improved Display */}
                  <div className="border-t border-linie pt-5">
                    <h3 className="font-medium text-tinte mb-4">Sonderwünsche (optional)</h3>

                    <div className="space-y-4">
                      {/* Sonderwunsch 1: Mehr Gehacktes */}
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.mehrGehacktes}
                          onChange={(e) => updateField('mehrGehacktes', e.target.checked)}
                          className="w-5 h-5 mt-0.5 accent-secondary-600"
                        />
                        <div>
                          <span className="text-tinte">Mehr Gehacktes</span>
                          <p className="text-sm text-tinte-matt">
                            Anstelle von Siedfleisch mehr Gehacktes
                          </p>
                        </div>
                      </label>

                      {/* Sonderwunsch 2: Braten aufteilen */}
                      <div>
                        <div className="mb-3">
                          <span className="text-tinte">Braten aufteilen</span>
                          <p className="text-sm text-tinte-matt">
                            Wählen Sie, wie der Braten aufgeteilt werden soll
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {bratenOptionen.map((option) => (
                            <label
                              key={option}
                              className={`flex items-center gap-2 h-11 px-3 rounded-lg border bg-white cursor-pointer transition-colors duration-150 ${
                                formData.bratenAufteilung?.includes(option)
                                  ? 'border-secondary-600 text-tinte'
                                  : 'border-tinte/25 hover:border-tinte/50 text-tinte-weich'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={formData.bratenAufteilung?.includes(option) || false}
                                onChange={() => toggleBratenOption(option)}
                                className="w-4 h-4 accent-secondary-600"
                              />
                              <span className="text-sm">{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Einzelbestellungen - New Dropdown-based Design */}
            <div className="bg-karte border border-linie rounded-2xl p-5 md:p-8">
              <h2 className="font-serif text-[1.375rem] leading-7 text-tinte mb-2">
                Einzelne Fleischstücke (optional)
              </h2>
              <p className="text-tinte-weich mb-6">
                Zusätzlich oder anstelle eines Mischpakets
              </p>

              {/* Added items */}
              {einzelItems.length > 0 && (
                <div className="space-y-3 mb-6">
                  {einzelItems.map((item, index) => {
                    const itemTotal = item.fleischstueck ? calculateItemTotal(item) : 0

                    return (
                      <div
                        key={index}
                        className="rounded-[10px] p-4 border border-linie bg-papier"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                          {/* Fleischstück Dropdown */}
                          <div className="sm:col-span-4">
                            <label className="feld-name">
                              Fleischstück
                            </label>
                            <select
                              value={item.fleischstueck}
                              onChange={(e) =>
                                updateEinzelItem(index, 'fleischstueck', e.target.value)
                              }
                              className="feld"
                            >
                              <option value="">Bitte wählen</option>
                              {fleischstuecke.map((f) => (
                                <option key={f.key} value={f.label}>
                                  {f.label}{' '}
                                  {preise &&
                                    `(CHF ${preise.einzelpreise[f.key as keyof typeof preise.einzelpreise]?.toFixed(2)}/kg)`}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Portionen */}
                          <div className="sm:col-span-2">
                            <label className="feld-name">
                              Anzahl
                            </label>
                            <input
                              type="number"
                              min="1"
                              value={item.portionen}
                              onFocus={(e) => e.target.select()}
                              onChange={(e) => {
                                const val = e.target.value
                                if (val === '') {
                                  updateEinzelItem(index, 'portionen', 0)
                                } else {
                                  updateEinzelItem(index, 'portionen', parseInt(val) || 1)
                                }
                              }}
                              onBlur={(e) => {
                                if (!e.target.value || parseInt(e.target.value) < 1) {
                                  updateEinzelItem(index, 'portionen', 1)
                                }
                              }}
                              className="feld"
                            />
                          </div>

                          {/* Portionsgrösse */}
                          <div className="sm:col-span-3">
                            <label className="feld-name">
                              Portionsgrösse
                            </label>
                            <select
                              value={item.portionsgroesse}
                              onChange={(e) =>
                                updateEinzelItem(index, 'portionsgroesse', e.target.value)
                              }
                              className="feld"
                            >
                              {portionsgroessen.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Price & Remove */}
                          <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-3">
                            {item.fleischstueck && (
                              <span className="font-medium text-tinte tabular-nums">
                                CHF {itemTotal.toFixed(2)}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => removeEinzelItem(index)}
                              className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-tinte-weich hover:bg-ton transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-600"
                              title="Entfernen"
                              aria-label="Fleischstück entfernen"
                            >
                              <Schliessen />
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Add Button */}
              <button
                type="button"
                onClick={addEinzelItem}
                className="btn-secondary w-full sm:w-auto"
              >
                <Plus />
                Fleischstück hinzufügen
              </button>
            </div>

            {/* Total */}
            {totals.gesamt > 0 && (
              <div className="bg-ton rounded-2xl p-5 md:p-8 tabular-nums">
                <h2 className="font-serif text-[1.375rem] leading-7 text-tinte mb-4">
                  Geschätztes Total
                </h2>
                <div className="space-y-2">
                  {totals.mischpaket > 0 && (
                    <div className="flex justify-between gap-4 text-tinte-weich">
                      <span>Mischpaket ({formData.mischpaketGroesse} kg)</span>
                      <span>CHF {totals.mischpaket.toFixed(2)}</span>
                    </div>
                  )}
                  {totals.einzelstuecke > 0 && (
                    <div className="flex justify-between gap-4 text-tinte-weich">
                      <span>Einzelne Fleischstücke</span>
                      <span>CHF {totals.einzelstuecke.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t border-linie pt-3 mt-3">
                    <div className="flex justify-between gap-4 text-lg font-medium text-tinte">
                      <span>Total (ca.)</span>
                      <span>CHF {totals.gesamt.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-tinte-matt mt-4">
                  Der endgültige Preis kann je nach tatsächlichem Gewicht leicht abweichen.
                </p>
              </div>
            )}

            {/* Kundendaten */}
            <div className="bg-karte border border-linie rounded-2xl p-5 md:p-8">
              <h2 className="font-serif text-[1.375rem] leading-7 text-tinte mb-6">Ihre Daten</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="feld-name">
                    Name <span className="text-tinte-matt">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="feld"
                  />
                </div>
                <div>
                  <label className="feld-name">
                    E-Mail <span className="text-tinte-matt">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="feld"
                  />
                </div>
                <div>
                  <label className="feld-name">Adresse</label>
                  <input
                    type="text"
                    value={formData.adresse}
                    onChange={(e) => updateField('adresse', e.target.value)}
                    className="feld"
                  />
                </div>
                <div>
                  <label className="feld-name">
                    PLZ / Ort
                  </label>
                  <input
                    type="text"
                    value={formData.plzOrt}
                    onChange={(e) => updateField('plzOrt', e.target.value)}
                    className="feld"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="feld-name">Telefon</label>
                  <input
                    type="tel"
                    value={formData.telefon}
                    onChange={(e) => updateField('telefon', e.target.value)}
                    className="feld"
                  />
                </div>
                {/* Honeypot — hidden from real users, bots fill it */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="firma">Firma</label>
                  <input
                    type="text"
                    id="firma"
                    name="firma"
                    value={firma}
                    onChange={(e) => setFirma(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="feld-name">
                    Mitteilung (optional)
                  </label>
                  <textarea
                    value={formData.mitteilung || ''}
                    onChange={(e) => updateField('mitteilung', e.target.value)}
                    placeholder="Haben Sie besondere Wünsche oder Anmerkungen?"
                    rows={3}
                    className="feld"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div>
              <p className="text-sm text-tinte-matt mb-4">
                Auslieferung im Umkreis von 20 km, ansonsten Abholung auf dem Betrieb.
              </p>
              {submitStatus === 'error' && <p role="alert" className="text-red-800 mb-4">{errorMessage}</p>}
              <button
                type="submit"
                disabled={isSubmitting || termine.filter((t) => t.status === 'aktiv').length === 0}
                className="btn-primary w-full sm:w-auto sm:px-8"
              >
                {isSubmitting ? 'Wird gesendet …' : 'Bestellung absenden'}
              </button>
              <p className="text-sm text-tinte-matt mt-4">
                Sie erhalten eine Bestätigungsmail nach dem Absenden.
              </p>
            </div>
            </fieldset>
          </form>
        </div>
      </section>

      <HaeufigeFragen fragen={fragen} />
    </Layout>
  )
}
