'use client'

import { trackAffiliateClick } from '@/lib/analytics'
import { amazonBookUrl } from '@/lib/amazon'

interface Book {
  title: string
  author: string
  why: string
}

interface Props {
  books: Book[]
  /** Short heading, e.g. "Para llevar mejor las ventas" */
  heading?: string
}

// Amazon requires an explicit disclosure next to the links, and no prices may
// be shown without the Product Advertising API, so none are displayed.
export function AmazonBooks({ books, heading = 'Libros recomendados' }: Props) {
  if (!books?.length) return null
  return (
    <aside className="not-prose my-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">
      <p className="font-bold text-gray-900 text-base">📚 {heading}</p>
      <ul className="mt-3 space-y-3">
        {books.map((b) => (
          <li key={b.title} className="text-sm text-gray-700">
            <a
              href={amazonBookUrl(b.title, b.author)}
              rel="sponsored nofollow noopener noreferrer"
              target="_blank"
              data-affiliate="amazon"
              onClick={() => trackAffiliateClick('amazon', amazonBookUrl(b.title, b.author), b.title)}
              className="font-semibold text-blue-700 hover:underline"
            >
              {b.title}
            </a>{' '}
            <span className="text-gray-500">— {b.author}.</span> {b.why}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-gray-500">
        Como afiliado de Amazon, PymesTools obtiene ingresos por las compras adscritas. El precio
        para ti no cambia.
      </p>
    </aside>
  )
}
