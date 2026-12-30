/**
 * meta-title.ts
 * Builds a meta title that fits Google's display width.
 *
 * The previous implementation hard-sliced at 55 chars and appended an ellipsis,
 * so 26 published pages shipped titles like
 *   "Cómo implementar un CRM en tu pyme sin errores: guía pa… (2026)"
 * Google renders that verbatim — a broken title on a page that already ranks.
 * Shorten by dropping whole parts, never by cutting a word in half.
 */

export const META_TITLE_MAX = 60

/**
 * Removes years from a title. Titles carry no year (owner, 2026-12-30): it
 * goes stale every January.
 */
export function stripYear(title: string): string {
  return title
    // The preposition goes with it, or "…para pymes en 2026" ends in "en".
    .replace(/\s*[([]?(?:\b(?:en|de|del|para)\s+)?\b20\d{2}\b[)\]]?/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([:,.?])/g, '$1')
    .replace(/[\s:–-]+$/, '')
    .trim()
}

/** Applies stripYear to the title lines of an MDX file's frontmatter only. */
export function stripFrontmatterYear(mdx: string): string {
  return mdx.replace(/^---\n[\s\S]*?\n---/, (fm) =>
    fm.replace(/^(?:title|meta_title):.*$/gm, (line) => stripYear(line)),
  )
}

/** Words that must not be left dangling at the end of a truncated title. */
const TRAILING_STOPWORDS =
  /\s+\b(a|al|ante|con|contra|de|del|desde|el|en|entre|hacia|hasta|la|las|lo|los|para|por|según|sin|sobre|tras|un|una|unos|unas|y|o|u|e|que|más)\b[\s:,.–-]*$/i

/** Truncates at a word boundary. Used only when every structural option fails. */
function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  let out = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s:,–-]+$/, '')
  // "…para pymes en España" cut at 60 leaves "…para pymes en", which reads as
  // an error in the SERP. Drop dangling function words until it reads cleanly.
  let prev = ''
  while (prev !== out) {
    prev = out
    out = out.replace(TRAILING_STOPWORDS, '')
  }
  return out.replace(/[\s:,–-]+$/, '')
}

/**
 * Returns the longest candidate that fits, dropping the subtitle before
 * cutting anything else. Never includes a year.
 */
export function buildMetaTitle(title: string): string {
  const clean = stripYear(title)
  const beforeColon = stripYear(clean.split(/[:–]/)[0] ?? clean)

  // Dropping the subtitle only helps when what remains still describes the
  // page. "TicketBAI: qué es y obligaciones…" would otherwise collapse to the
  // bare product name, which says nothing to someone scanning results.
  const MIN_STANDALONE = 25

  if (clean.length <= META_TITLE_MAX) return clean
  if (beforeColon.length >= MIN_STANDALONE && beforeColon.length <= META_TITLE_MAX) return beforeColon

  return truncateAtWord(clean, META_TITLE_MAX)
}

const BRAND_SUFFIX = ' | PymesTools'

/**
 * Value for Next's `metadata.title`. The root layout template appends
 * " | PymesTools", which pushed 158 of 208 rendered <title>s past 60
 * characters (Google truncates them). Keep the brand only when the whole title
 * still fits; otherwise render the title on its own via `absolute`.
 */
export function brandedTitle(title: string): string | { absolute: string } {
  return title.length + BRAND_SUFFIX.length <= META_TITLE_MAX ? title : { absolute: title }
}
