import { ReactNode } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Header from './Header'
import Footer from './Footer'

// The bare domain redirects here, so search engines must be given this address
const SITE_URL = 'https://www.hof-gabathuler.ch'

// Business facts for Google & Co. 00:00 to 23:59 is how Google expects "open 24 hours"
const hofladenDaten = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  '@id': `${SITE_URL}/#hofladen`,
  name: 'Hof Familie Gabathuler',
  description:
    'Hofladen mit Selbstbedienung in Fläsch: Rindfleisch aus Mutterkuhhaltung, Würste, Alpkäse, Eier und Kartoffeln direkt ab Hof.',
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  telephone: '+41 79 640 01 83',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'St. Luzi 15',
    postalCode: '7306',
    addressLocality: 'Fläsch',
    addressRegion: 'GR',
    addressCountry: 'CH',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  currenciesAccepted: 'CHF',
  paymentAccepted: 'Bar, TWINT',
}

interface LayoutProps {
  children: ReactNode
  title?: string
  description?: string
}

export default function Layout({
  children,
  title = 'Hofladen und Rindfleisch ab Hof in Fläsch',
  description = 'Rindfleisch aus Mutterkuhhaltung, Würste, Alpkäse, Eier und Kartoffeln direkt ab Hof in Fläsch, Bündner Herrschaft. Hofladen mit Selbstbedienung.',
}: LayoutProps) {
  const fullTitle = `${title} | Hof Familie Gabathuler`

  const { asPath } = useRouter()
  const path = asPath.split(/[?#]/)[0]
  const canonicalUrl = `${SITE_URL}${path}`

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        {/* Open Graph */}
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="de_CH" />
        <meta property="og:site_name" content="Hof Familie Gabathuler" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={`${SITE_URL}/og.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />

        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Familie Gabathuler-Risch" />
        <meta name="geo.region" content="CH-GR" />
        <meta name="geo.placename" content="Fläsch" />

        {/* Canonical */}
        <link rel="canonical" href={canonicalUrl} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hofladenDaten) }}
        />
      </Head>

      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    </>
  )
}
