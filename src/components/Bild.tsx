import Image from 'next/image'

export interface Foto {
  src: string
  alt: string
  // Landscape 4:3, otherwise portrait 3:4
  quer?: boolean
}

interface BildProps {
  src: string
  alt: string
  // Caption under the photo, as in a photo album
  legende?: string
  // Tailwind classes for the height of the frame
  format?: string
  position?: string
  sizes: string
  priority?: boolean
  className?: string
}

export default function Bild({
  src,
  alt,
  legende,
  format = 'aspect-[4/3]',
  position = '',
  sizes,
  priority = false,
  className = '',
}: BildProps) {
  return (
    <figure className={className}>
      <div className={`bildrahmen relative overflow-hidden rounded-xl bg-ton ${format}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className={`object-cover ${position}`}
          sizes={sizes}
          quality={85}
        />
      </div>
      {legende && (
        // Screen readers already get the same words from the alt text
        <figcaption
          aria-hidden={legende === alt || undefined}
          className="mt-2 text-[13px] leading-5 text-tinte-matt"
        >
          {legende}
        </figcaption>
      )}
    </figure>
  )
}

export function Fotoalbum({ fotos }: { fotos: Foto[] }) {
  return (
    <div className="columns-2 lg:columns-3 gap-4 lg:gap-6">
      {fotos.map(({ src, alt, quer }) => (
        <Bild
          key={src}
          src={src}
          alt={alt}
          legende={alt}
          format={quer ? 'aspect-[4/3]' : 'aspect-[3/4]'}
          sizes="(max-width: 1024px) 50vw, 400px"
          className="mb-6 lg:mb-8 break-inside-avoid"
        />
      ))}
    </div>
  )
}
