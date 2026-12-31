import Head from 'next/head'
import Link from 'next/link'

export interface Frage {
  frage: string
  antwort: string
  link?: { href: string; text: string }
}

interface HaeufigeFragenProps {
  fragen: Frage[]
  className?: string
}

// Plain visible text on purpose: search engines and AI assistants quote what they can read here
export default function HaeufigeFragen({ fragen, className = 'bg-white' }: HaeufigeFragenProps) {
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
    <section id="fragen" className={`section scroll-mt-20 ${className}`}>
      <Head>
        <script
          key="faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqDaten) }}
        />
      </Head>
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-10">
          <span className="inline-block text-secondary-600 font-medium text-sm tracking-wider uppercase mb-4">
            Gut zu wissen
          </span>
          <h2 className="section-title">Häufige Fragen</h2>
        </div>
        <div className="divide-y divide-primary-200">
          {fragen.map(({ frage, antwort, link }) => (
            <div key={frage} className="py-6 first:pt-0 last:pb-0">
              <h3 className="font-serif text-xl font-semibold text-primary-800 mb-2">{frage}</h3>
              <p className="text-primary-600 leading-relaxed">{antwort}</p>
              {link && (
                <Link
                  href={link.href}
                  className="inline-block mt-2 font-medium text-secondary-600 hover:text-secondary-700 underline underline-offset-4"
                >
                  {link.text}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
