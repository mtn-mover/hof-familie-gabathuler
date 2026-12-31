// Shared by the order form and the order API so both always agree on the allowed sizes
const MIN_GRAMM = 150
const MAX_GRAMM = 1000
const SCHRITT_GRAMM = 50

export const portionsgroessen: string[] = Array.from(
  { length: (MAX_GRAMM - MIN_GRAMM) / SCHRITT_GRAMM + 1 },
  (_, i) => `${MIN_GRAMM + i * SCHRITT_GRAMM} g`
)

export const standardPortion = '250 g'

// Also reads the labels of pages opened before this change, e.g. "ca. 500g (4 Personen pro Pack)"
export function portionsGramm(value: unknown): number | null {
  if (typeof value !== 'string') return null
  const match = /^(?:ca\. )?(\d{3,4}) ?g(?: |$)/.exec(value)
  if (!match) return null
  const gramm = Number(match[1])
  return portionsgroessen.includes(`${gramm} g`) ? gramm : null
}
