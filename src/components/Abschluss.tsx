import type { ReactNode } from 'react'

// Last block before the footer: one sentence on the left, the actions on the right
export default function Abschluss({
  titel,
  text,
  children,
}: {
  titel: string
  text: string
  children: ReactNode
}) {
  return (
    <section className="bg-ton">
      <div className="container-custom py-12 md:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="section-title mb-3">{titel}</h2>
          <p className="fliesstext">{text}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">{children}</div>
      </div>
    </section>
  )
}
