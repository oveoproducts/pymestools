// Precios por tamaño de lista de las herramientas de email marketing que cobran
// por contactos. Solo cifras leídas en la web oficial el día `checked`, en
// euros al mes tal como las publica cada proveedor.
// Brevo no entra: cobra por emails enviados, no por contactos.

export const EMAIL_TIERS = [1000, 5000, 10000] as const
export type EmailTier = (typeof EMAIL_TIERS)[number]
export type EmailBilling = 'annual' | 'monthly'

export interface EmailPlan {
  tool: string
  plan: string
  /** €/mes por tramo de contactos, con facturación anual. */
  annual?: Record<EmailTier, number>
  /** €/mes por tramo de contactos, pagando mes a mes. */
  monthly?: Record<EmailTier, number>
  note?: string
}

export interface EmailSource {
  tool: string
  checked: string
  source: string
  article: { href: string; label: string }
  note?: string
}

export const EMAIL_SOURCES: EmailSource[] = [
  {
    tool: 'GetResponse', checked: '2026-12-06', source: 'https://www.getresponse.com/es/pricing',
    article: { href: '/email-marketing/getresponse-opiniones-2026', label: 'Opiniones de GetResponse' },
    note: 'Anual: con el 18 % de descuento que muestra su web. Mensual: precio de lista.',
  },
  {
    tool: 'Mailchimp', checked: '2026-12-06', source: 'https://mailchimp.com/es/pricing/marketing/',
    article: { href: '/email-marketing/review-mailchimp', label: 'Review de Mailchimp' },
    note: 'Solo mostramos el precio mensual de lista. Su web anuncia un 15 % de descuento durante 12 meses a partir de 10.000 contactos, que no incluimos. El plan Premium (desde 325,55 €/mes) no entra.',
  },
  {
    tool: 'ActiveCampaign', checked: '2026-12-06', source: 'https://www.activecampaign.com/es/pricing',
    article: { href: '/email-marketing/review-activecampaign', label: 'Review de ActiveCampaign' },
    note: 'Su web muestra los precios cobrados anualmente. El plan Enterprise no entra.',
  },
]

export const EMAIL_PLANS: EmailPlan[] = [
  { tool: 'GetResponse', plan: 'Starter',
    annual: { 1000: 13.12, 5000: 39.36, 10000: 56.58 }, monthly: { 1000: 16, 5000: 48, 10000: 69 } },
  { tool: 'GetResponse', plan: 'Marketer',
    annual: { 1000: 44.28, 5000: 67.24, 10000: 81.18 }, monthly: { 1000: 54, 5000: 82, 10000: 99 } },
  { tool: 'GetResponse', plan: 'Creator',
    annual: { 1000: 50.84, 5000: 77.08, 10000: 93.48 }, monthly: { 1000: 62, 5000: 94, 10000: 114 } },
  { tool: 'Mailchimp', plan: 'Essentials',
    monthly: { 1000: 24.65, 5000: 69.76, 10000: 102.32 },
    note: 'Tramos de su web: 501-1.500, 2.501-5.000 y 5.001-10.000 contactos' },
  { tool: 'Mailchimp', plan: 'Standard',
    monthly: { 1000: 41.86, 5000: 93.01, 10000: 125.57 },
    note: 'Tramos de su web: 501-1.500, 2.501-5.000 y 5.001-10.000 contactos' },
  { tool: 'ActiveCampaign', plan: 'Starter',
    annual: { 1000: 15, 5000: 79, 10000: 149 } },
  { tool: 'ActiveCampaign', plan: 'Plus',
    annual: { 1000: 49, 5000: 145, 10000: 189 } },
  { tool: 'ActiveCampaign', plan: 'Pro',
    annual: { 1000: 79, 5000: 205, 10000: 375 } },
]

export interface EmailRow {
  tool: string
  plan: string
  monthly: number | null
  yearly: number | null
  note?: string
}

export function emailCosts(tier: EmailTier, billing: EmailBilling): EmailRow[] {
  return EMAIL_PLANS.map((p) => {
    const m = p[billing]?.[tier] ?? null
    return { tool: p.tool, plan: p.plan, monthly: m, yearly: m === null ? null : Math.round(m * 12 * 100) / 100, note: p.note }
  }).sort((a, b) => (a.monthly ?? Infinity) - (b.monthly ?? Infinity))
}
