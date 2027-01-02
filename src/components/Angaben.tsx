import type { ReactNode } from 'react'

// Label and value in rows with hairlines, like the notices in the farm shop
export default function Angaben({
  zeilen,
  className = '',
}: {
  zeilen: { name: string; wert: ReactNode }[]
  className?: string
}) {
  return (
    <dl className={`border-t border-linie ${className}`}>
      {zeilen.map(({ name, wert }) => (
        <div key={name} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 border-b border-linie leading-6">
          <dt className="text-tinte-matt">{name}</dt>
          <dd className="text-tinte">{wert}</dd>
        </div>
      ))}
    </dl>
  )
}

// Short points without icon tiles: heading on the left, points on the right
export function Punkte({
  titel,
  punkte,
}: {
  titel: string
  punkte: { title: string; description: string }[]
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <h2 className="section-title lg:col-span-4">{titel}</h2>
      <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12 gap-y-8">
        {punkte.map(({ title, description }) => (
          <li key={title} className="border-t border-linie pt-4">
            <h3 className="text-lg font-medium text-tinte mb-1">{title}</h3>
            <p className="fliesstext">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
