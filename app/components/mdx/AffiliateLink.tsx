import { supabase } from '@/lib/db/client'
import { WEBSITE_URLS } from '@/lib/website-urls'
import { AffiliateAnchor } from '@/app/components/AffiliateAnchor'

interface Props {
  programSlug: string
  articleSlug: string
  label: string
}


export async function AffiliateLink({ programSlug, articleSlug, label }: Props) {
  const { data: program } = await supabase
    .from('affiliate_programs')
    .select('affiliate_url, name, active')
    .eq('slug', programSlug)
    .single()

  const fallbackUrl = WEBSITE_URLS[programSlug] ?? program?.affiliate_url ?? undefined
  const affiliateUrl = program?.affiliate_url

  // /api/r itself also checks `active` and redirects to the homepage if
  // it's false — checking it here too so an inactive program (e.g. one
  // that stopped accepting affiliates) falls back to a direct link
  // instead of silently producing a button that bounces to the homepage.
  const isAffiliate = !!affiliateUrl && program?.active === true
  // Affiliate clicks go through /api/r so they're logged and the merchant URL
  // stays server-side (swappable for a real referral link without touching
  // content). Non-affiliate tools link straight to their official site.
  const url = isAffiliate
    ? `/api/r/${programSlug}/${articleSlug}`
    : fallbackUrl

  if (!url) return null

  const toolName = program?.name ?? programSlug
  const buttonLabel = label || (isAffiliate ? `Probar ${toolName} gratis` : `Ver ${toolName}`)

  // Only real affiliate links are tracked; direct links stay plain anchors.
  const Anchor = isAffiliate ? AffiliateAnchor : 'a'
  const anchorProps = isAffiliate
    ? { program: programSlug, label: articleSlug }
    : { target: '_blank', rel: 'nofollow noopener noreferrer', 'data-affiliate': programSlug }

  return (
    <div className="not-prose my-8 rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-bold text-gray-900 text-base">
            {isAffiliate ? `🚀 Prueba ${toolName}` : `🔗 ${toolName}`}
          </p>
          <p className="text-sm text-gray-500">
            {isAffiliate
              ? 'Enlace de afiliado · Consulta precios y condiciones en la web oficial'
              : 'Visita la web oficial para ver precios y planes actualizados'}
          </p>
        </div>
        <Anchor
          {...(anchorProps as { program: string; label: string })}
          href={url}
          className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-bold text-sm transition-all no-underline shadow-md hover:shadow-lg active:scale-95
            bg-blue-600 hover:bg-blue-700 text-white"
        >
          {buttonLabel}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </Anchor>
      </div>
    </div>
  )
}
