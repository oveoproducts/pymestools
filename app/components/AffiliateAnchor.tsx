'use client'

import { trackAffiliateClick } from '@/lib/analytics'

// `noreferrer` is part of the contract with /api/r: the route only forwards to
// the merchant's affiliate URL when the request is same-origin with no Referer.
export function AffiliateAnchor({
  program,
  label,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { program: string; label: string }) {
  const track = () => trackAffiliateClick(program, props.href ?? '', label)
  return (
    <a
      {...props}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      data-affiliate={program}
      onClick={track}
      onAuxClick={(e) => {
        if (e.button === 1) track()
      }}
    >
      {children}
    </a>
  )
}
