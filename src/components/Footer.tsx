import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { ProtectedEmailLink, ProtectedPhoneLink } from './ProtectedContact'

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Über uns' },
  { href: '/hofladen', label: 'Hofladen' },
  { href: '/bestellen', label: 'Bestellen' },
  { href: '/contact', label: 'Kontakt' },
]

const link =
  'text-primary-200 hover:text-white transition-colors duration-150 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-200'

// The pages are prerendered at build time, so a year in the HTML is outdated after
// New Year and breaks hydration. Only the browser fills in the year.
const subscribe = () => () => {}
const getYear = () => `${new Date().getFullYear()} `
const getServerYear = () => ''

export default function Footer() {
  const currentYear = useSyncExternalStore(subscribe, getYear, getServerYear)

  return (
    <footer className="bg-primary-900 text-primary-200 text-[15px] leading-6">
      <div className="container-custom py-12 md:py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Link href="/" className={`font-serif text-lg !text-white ${link}`}>
            Hof Gabathuler
          </Link>
          <p className="mt-3 max-w-xs">
            Rindfleisch aus Mutterkuhhaltung, direkt vom Hof in Fläsch.
          </p>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-medium text-white mb-3">Kontakt</h3>
          <address className="not-italic">
            St. Luzi 15
            <br />
            7306 Fläsch
            <br />
            Graubünden, Schweiz
          </address>
          <p className="mt-3">
            <ProtectedPhoneLink className={link} />
            <br />
            <ProtectedEmailLink className={link} />
          </p>
        </div>

        <nav className="lg:col-span-2" aria-label="Fussnavigation">
          <h3 className="font-medium text-white mb-3">Seiten</h3>
          <ul className="space-y-1">
            {quickLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h3 className="font-medium text-white mb-3">Hofladen</h3>
          <p>
            Täglich, 24 Stunden
            <br />
            Selbstbedienung
            <br />
            Twint oder bar
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
          {/* No year here: a prerendered year no longer matches the browser after New Year */}
          <p>© {currentYear}Hof Familie Gabathuler. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <Link href="/impressum" className={link}>
              Impressum
            </Link>
            <Link href="/datenschutz" className={link}>
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
