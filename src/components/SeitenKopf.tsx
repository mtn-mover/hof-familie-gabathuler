import type { ReactNode } from 'react'
import Bild from './Bild'

interface SeitenKopfProps {
  titel: string
  children?: ReactNode
  bild?: { src: string; alt: string; legende?: string; position?: string }
}

// Title on calm paper, photo next to it: never text on top of faces or the shop sign
export default function SeitenKopf({ titel, children, bild }: SeitenKopfProps) {
  return (
    <section className={bild ? 'pt-10 md:pt-12' : 'pt-12 md:pt-20'}>
      <div
        className={`container-custom ${
          bild ? 'grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center' : ''
        }`}
      >
        <div className="lg:col-span-5 auftritt">
          <h1 className="text-[clamp(1.625rem,8.6vw,2.25rem)] leading-[1.1] md:text-[3.25rem] md:leading-[1.08] tracking-[-0.02em] font-normal text-tinte">
            {titel}
          </h1>
          {children && (
            <div className="mt-5 max-w-xl text-lg leading-[1.75rem] text-tinte-weich space-y-2">
              {children}
            </div>
          )}
        </div>
        {bild && (
          <Bild
            {...bild}
            priority
            format="aspect-[3/2]"
            sizes="(max-width: 1024px) 100vw, 700px"
            className="lg:col-span-7"
          />
        )}
      </div>
    </section>
  )
}
