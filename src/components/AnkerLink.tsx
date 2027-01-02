import type { ComponentProps, MouseEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

type AnkerLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'onClick'> & { href: string }

// Next jumps straight to a section when the link leads to another page.
// This link opens the page at the top and then glides down to the section.
export default function AnkerLink({ href, ...rest }: AnkerLinkProps) {
  const router = useRouter()
  const [pfad, anker] = href.split('#')

  const gleiten = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (!anker || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    const neueSeite = pfad !== '' && pfad !== router.pathname
    if (!(await router.push(href, undefined, { scroll: false }))) return
    if (neueSeite) window.scrollTo({ top: 0, behavior: 'instant' })
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() =>
      document.getElementById(anker)?.scrollIntoView({ behavior: ruhig ? 'instant' : 'smooth' })
    )
  }

  return <Link href={href} onClick={gleiten} {...rest} />
}
