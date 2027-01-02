import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Menu, Schliessen } from './Icons'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Über uns' },
  { href: '/hofladen', label: 'Hofladen' },
  { href: '/contact', label: 'Kontakt' },
]

const fokus = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-600'

export default function Header() {
  const router = useRouter()
  const [istOffen, setIstOffen] = useState(false)

  const istAktiv = (href: string) =>
    href === '/' ? router.pathname === '/' : router.pathname.startsWith(href)

  // Close the mobile menu after a page change
  useEffect(() => {
    const schliessen = () => setIstOffen(false)
    router.events.on('routeChangeStart', schliessen)
    return () => router.events.off('routeChangeStart', schliessen)
  }, [router.events])

  return (
    <header className="sticky top-0 z-50 bg-papier border-b border-linie">
      <div className="container-custom">
        <nav
          className="flex items-center justify-between h-16 lg:h-[72px]"
          aria-label="Hauptnavigation"
        >
          {/* Plain wordmark until the logo of the farm is ready */}
          <Link href="/" className={`rounded ${fokus}`} aria-label="Hof Gabathuler, zur Startseite">
            <span className="block font-serif text-lg leading-6 text-tinte">Hof Gabathuler</span>
            <span className="block text-[13px] leading-4 text-tinte-matt">Fläsch, Graubünden</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={istAktiv(href) ? 'page' : undefined}
                className={`h-9 px-3 pt-0.5 inline-flex items-center rounded-lg text-[15px] transition-colors duration-150 ${fokus} ${
                  istAktiv(href)
                    ? 'text-tinte underline decoration-secondary-600 decoration-2 underline-offset-8'
                    : 'text-tinte-weich hover:text-tinte hover:bg-ton'
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/bestellen"
              aria-current={istAktiv('/bestellen') ? 'page' : undefined}
              className={`ml-3 h-9 px-4 pt-0.5 inline-flex items-center justify-center rounded-lg text-[15px] font-medium border transition-colors duration-150 hover:bg-ton ${fokus} ${
                istAktiv('/bestellen')
                  ? 'border-secondary-600 text-secondary-600'
                  : 'border-tinte/25 text-tinte'
              }`}
            >
              Bestellen
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIstOffen(!istOffen)}
            className={`md:hidden -mr-2 w-11 h-11 inline-flex items-center justify-center rounded-lg text-tinte hover:bg-ton transition-colors duration-150 ${fokus}`}
            aria-expanded={istOffen}
            aria-controls="mobile-menu"
            aria-label={istOffen ? 'Menü schliessen' : 'Menü öffnen'}
          >
            {istOffen ? <Schliessen /> : <Menu />}
          </button>
        </nav>
      </div>

      {istOffen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute inset-x-0 top-full bg-papier border-y border-linie"
        >
          <ul className="container-custom py-3 auftritt">
            {[...navItems, { href: '/bestellen', label: 'Bestellen' }].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setIstOffen(false)}
                  aria-current={istAktiv(href) ? 'page' : undefined}
                  className={`flex items-center h-12 rounded-lg text-[17px] ${fokus} ${
                    istAktiv(href)
                      ? 'text-tinte underline decoration-secondary-600 decoration-2 underline-offset-8'
                      : 'text-tinte-weich'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
