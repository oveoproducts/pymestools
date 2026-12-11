// Amazon Afiliados (amazon.es). The store ID is public by design: it is part of
// every affiliate link. Links are built as search URLs by title and author, so
// they never go stale if a specific edition (ASIN) is withdrawn.
export const AMAZON_TAG = 'oveo2027-21'

export function amazonBookUrl(title: string, author: string): string {
  const q = encodeURIComponent(`${title} ${author}`)
  return `https://www.amazon.es/s?k=${q}&i=stripbooks&tag=${AMAZON_TAG}`
}
