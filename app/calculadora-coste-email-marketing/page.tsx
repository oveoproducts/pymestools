import type { Metadata } from 'next'
import Link from 'next/link'
import brand from '@/data/brand.json'
import { EMAIL_SOURCES, EMAIL_TIERS, emailCosts } from '@/lib/email-cost'
import { brandedTitle } from '@/lib/seo/meta-title'
import { Calculator } from './Calculator'

const URL = `${brand.siteUrl}/calculadora-coste-email-marketing`

export const metadata: Metadata = {
  title: brandedTitle('Cuánto cuesta el email marketing: calculadora'),
  description:
    'Compara el precio mensual y anual de GetResponse, Mailchimp y ActiveCampaign según el tamaño de tu lista, con precios comprobados en la web oficial de cada proveedor.',
  alternates: { canonical: URL },
}

export default function CalculadoraCosteEmailPage() {
  const latest = EMAIL_SOURCES.map((s) => s.checked).sort().at(-1)!
  const eur = (n: number) => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  // Cuota más baja de cada tramo: anual si el proveedor la publica; si no, mensual.
  const cheapest = EMAIL_TIERS.map((tier) => {
    const rows = [...emailCosts(tier, 'annual'), ...emailCosts(tier, 'monthly')]
    const best = rows.filter((r) => r.monthly !== null).sort((a, b) => a.monthly! - b.monthly!)[0]
    return { tier, ...best }
  })
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: URL,
    name: 'Calculadora de coste de email marketing para pymes',
    dateModified: latest,
    inLanguage: 'es',
    publisher: { '@id': `${brand.siteUrl}/#organization` },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Calculadora: cuánto cuesta el email marketing según tu lista</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            En email marketing el precio depende de cuántos contactos tienes, y el «desde» de la web casi nunca es lo
            que pagarás. Elige el tamaño de tu lista y te mostramos el coste de cada plan de GetResponse, Mailchimp y
            ActiveCampaign, con precios que comprobamos en su web oficial.
          </p>
        </header>

        <Calculator />

        <section className="mt-10 text-gray-600 leading-relaxed space-y-3">
          <h2 className="text-lg font-bold text-gray-900">¿Cuánto cuesta el email marketing en España?</h2>
          <p>
            Si solo cuentas el programa de envío, para una lista pequeña puede costar poco más de 10 € al mes, y sube
            con cada tramo de contactos. Esta es la cuota más baja entre las tres herramientas que comparamos:
          </p>
          <ul className="list-disc pl-5">
            {cheapest.map((r) => (
              <li key={r.tier}>
                <strong>{r.tier.toLocaleString('es-ES', { useGrouping: true })} contactos:</strong> desde {eur(r.monthly!)} €/mes sin IVA
                ({r.tool} {r.plan})
              </li>
            ))}
          </ul>
          <p>
            Las cuotas más bajas suelen exigir pago anual. Además, cuenta el tiempo de escribir y diseñar los envíos o
            lo que te cobre quien lo haga por ti: eso no está en estas cifras.
          </p>
        </section>

        <section className="mt-10 text-sm text-gray-600 leading-relaxed space-y-3">
          <h2 className="text-lg font-bold text-gray-900">Cómo se calcula</h2>
          <p>
            Leemos en la web de cada proveedor el precio de cada plan para 1.000, 5.000 y 10.000 contactos y lo
            mostramos tal como lo publican, en euros. El total anual es el precio mensual por 12. No sumamos IVA,
            complementos, SMS ni recargos por pasarte del límite de contactos o de envíos, y comparamos solo los
            planes de entrada y de gama media; los planes a medida (Enterprise, Premium) no entran. Los tramos
            intermedios no se interpolan porque cada proveedor los escalona de forma distinta.
          </p>
          <p>
            <strong>Brevo no aparece</strong> porque cobra por emails enviados al mes, no por contactos, así que no se
            puede comparar con esta tabla. Mira su{' '}
            <Link href="/email-marketing/review-brevo" className="text-blue-600 hover:underline">review de Brevo</Link>{' '}
            y, para decidir entre todas,{' '}
            <Link href="/email-marketing/getresponse-vs-mailchimp" className="text-blue-600 hover:underline">GetResponse vs Mailchimp</Link>.
            ¿Ves una cifra que ya no coincide? Escríbenos a{' '}
            <a href={`mailto:hola@${brand.domain}`} className="underline">hola@{brand.domain}</a>.
          </p>
        </section>
      </div>
    </>
  )
}
