import Head from 'next/head'
import AnkerLink from './AnkerLink'

export interface Frage {
  frage: string
  antwort: string
  link?: { href: string; text: string }
}

interface HaeufigeFragenProps {
  fragen: Frage[]
}

// Plain visible text on purpose: search engines and AI assistants quote what they can read here
export default function HaeufigeFragen({ fragen }: HaeufigeFragenProps) {
  const faqDaten = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: fragen.map(({ frage, antwort }) => ({
      '@type': 'Question',
      name: frage,
      acceptedAnswer: { '@type': 'Answer', text: antwort },
    })),
  }

  return (
    <section id="fragen" className="section scroll-mt-16">
      <Head>
        <script
          key="faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqDaten) }}
        />
      </Head>
      <div className="container-custom grid gap-8 lg:grid-cols-12 lg:gap-12">
        <h2 className="section-title lg:col-span-4">Häufige Fragen</h2>
        <div className="lg:col-span-8 border-b border-linie">
          {fragen.map(({ frage, antwort, link }) => (
            <div key={frage} className="border-t border-linie py-6">
              <h3 className="text-lg font-medium text-tinte mb-2">{frage}</h3>
              <p className="fliesstext max-w-2xl">{antwort}</p>
              {link && (
                <AnkerLink href={link.href} className="textlink mt-3">
                  {link.text}
                </AnkerLink>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
