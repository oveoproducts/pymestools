import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
]

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
  // Cada par reunifica dos reviews de la misma herramienta que competían
  // entre sí por la misma búsqueda (auditoría de tráfico, 2026-09-05) — la
  // página más débil se retira (status: unpublished en Supabase) y su URL
  // se redirige a la que ya tenía mejor posición, para no perder el enlace
  // ni repartir autoridad entre dos páginas del mismo tema.
  async redirects() {
    return [
      {
        source: '/email-marketing/como-conectar-activecampaign-con-sage',
        destination: '/email-marketing',
        permanent: true,
      },
      {
        source: '/email-marketing/como-conectar-brevo-con-factorial',
        destination: '/email-marketing',
        permanent: true,
      },
      {
        source: '/email-marketing/como-conectar-brevo-con-sage',
        destination: '/email-marketing',
        permanent: true,
      },
      {
        source: '/email-marketing/como-conectar-getresponse-con-holded',
        destination: '/email-marketing',
        permanent: true,
      },
      {
        source: '/email-marketing/como-conectar-getresponse-con-sage',
        destination: '/email-marketing',
        permanent: true,
      },
      {
        source: '/automatizacion/como-conectar-holded-con-crm',
        destination: '/automatizacion',
        permanent: true,
      },
      {
        source: '/hosting/como-conectar-hostinger-con-sage',
        destination: '/hosting',
        permanent: true,
      },
      {
        source: '/crm/como-conectar-hubspot-con-holded',
        destination: '/crm',
        permanent: true,
      },
      {
        source: '/crm/como-conectar-hubspot-con-sage',
        destination: '/crm',
        permanent: true,
      },
      {
        source: '/automatizacion/como-conectar-make-con-holded',
        destination: '/automatizacion',
        permanent: true,
      },
      {
        source: '/automatizacion/como-conectar-make-con-sage',
        destination: '/automatizacion',
        permanent: true,
      },
      {
        source: '/productividad/como-conectar-notion-con-sage',
        destination: '/productividad',
        permanent: true,
      },
      {
        source: '/facturacion/como-conectar-quipu-con-factorial',
        destination: '/facturacion',
        permanent: true,
      },
      {
        source: '/facturacion/como-conectar-quipu-con-holded',
        destination: '/facturacion',
        permanent: true,
      },
      {
        source: '/facturacion/como-conectar-quipu-con-sage',
        destination: '/facturacion',
        permanent: true,
      },
      {
        source: '/automatizacion/como-conectar-tidio-con-holded',
        destination: '/automatizacion',
        permanent: true,
      },
      {
        source: '/automatizacion/como-conectar-tidio-con-sage',
        destination: '/automatizacion',
        permanent: true,
      },
      {
        source: '/crm/como-conectar-zoho-crm-con-holded',
        destination: '/crm',
        permanent: true,
      },
      {
        source: '/crm/como-conectar-zoho-crm-con-sage',
        destination: '/crm',
        permanent: true,
      },
      {
        source: '/email-marketing/como-conectar-getresponse-con-factorial',
        destination: '/email-marketing',
        permanent: true,
      },
      {
        source: '/email-marketing/como-conectar-activecampaign-con-factorial',
        destination: '/email-marketing',
        permanent: true,
      },
      {
        source: '/hosting/como-conectar-hostinger-con-factorial',
        destination: '/hosting',
        permanent: true,
      },
      {
        source: '/crm/como-conectar-hubspot-con-factorial',
        destination: '/crm',
        permanent: true,
      },
      {
        source: '/crm/como-conectar-zoho-crm-con-factorial',
        destination: '/crm',
        permanent: true,
      },
      {
        source: '/automatizacion/como-conectar-tidio-con-factorial',
        destination: '/automatizacion',
        permanent: true,
      },
      {
        source: '/productividad/como-conectar-notion-con-factorial',
        destination: '/productividad',
        permanent: true,
      },
      {
        source: '/email-marketing/review-brevo',
        destination: '/email-marketing/brevo-review-espanol-pymes',
        permanent: true,
      },
      {
        source: '/crm/hubspot-review-espanol-pymes',
        destination: '/crm/review-hubspot-crm',
        permanent: true,
      },
      {
        source: '/gestion-proyectos/review-notion-pymes',
        destination: '/productividad/notion-opiniones-2026',
        permanent: true,
      },
      {
        source: '/email-marketing/alternativas-activecampaign',
        destination: '/email-marketing/alternativas-a-activecampaign-en-espanol',
        permanent: true,
      },
      {
        source: '/crm/zoho-crm-review-espanol-pymes',
        destination: '/crm/review-zoho-crm',
        permanent: true,
      },
      {
        source: '/email-marketing/activecampaign-review-espanol-pymes',
        destination: '/email-marketing/review-activecampaign',
        permanent: true,
      },
      // Auditoría SEO 2026-11-13: duplicados de intención con casi 0 impresiones.
      {
        source: '/crm/zoho-crm-opiniones-2026',
        destination: '/crm/review-zoho-crm',
        permanent: true,
      },
      {
        source: '/crm/alternativas-zoho-crm',
        destination: '/crm/alternativas-a-zoho-crm-en-espanol',
        permanent: true,
      },
      {
        source: '/crm/hubspot-crm-gratis-guia',
        destination: '/crm/hubspot-gratis-pymes-espana',
        permanent: true,
      },
      {
        source: '/productividad/notion-review-espanol-pymes',
        destination: '/productividad/notion-opiniones-2026',
        permanent: true,
      },
      {
        source: '/email-marketing/alternativas-a-getresponse-en-espanol',
        destination: '/email-marketing/alternativas-getresponse',
        permanent: true,
      },
    ]
  },
}

export default nextConfig;
