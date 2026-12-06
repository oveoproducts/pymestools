'use client'

import { useState } from 'react'
import Link from 'next/link'
import { EMAIL_SOURCES, EMAIL_TIERS, emailCosts, type EmailBilling, type EmailTier } from '@/lib/email-cost'

const eur = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 })
const fmt = (iso: string) => new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })

export function Calculator() {
  const [tier, setTier] = useState<EmailTier>(1000)
  const [billing, setBilling] = useState<EmailBilling>('annual')
  const rows = emailCosts(tier, billing)
  const shown = rows.filter((r) => r.monthly !== null)
  const missing = Array.from(new Set(rows.filter((r) => r.monthly === null).map((r) => r.tool))).filter(
    (t) => !shown.some((r) => r.tool === t),
  )

  return (
    <div>
      <div className="rounded-xl border border-gray-200 bg-white p-5 grid gap-5 sm:grid-cols-2">
        <fieldset>
          <legend className="block text-sm font-semibold text-gray-900 mb-1">Contactos en tu lista</legend>
          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
            {EMAIL_TIERS.map((t) => (
              <label key={t} className="flex items-center gap-2">
                <input type="radio" name="tier" checked={tier === t} onChange={() => setTier(t)} />
                {t.toLocaleString('es-ES')}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="block text-sm font-semibold text-gray-900 mb-1">Facturación</legend>
          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
            <label className="flex items-center gap-2"><input type="radio" name="billing" checked={billing === 'annual'} onChange={() => setBilling('annual')} /> Anual (precio al mes)</label>
            <label className="flex items-center gap-2"><input type="radio" name="billing" checked={billing === 'monthly'} onChange={() => setBilling('monthly')} /> Mensual</label>
          </div>
        </fieldset>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-2 font-medium">Herramienta y plan</th>
              <th className="px-4 py-2 font-medium">Al mes</th>
              <th className="px-4 py-2 font-medium">Al año</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={`${r.tool}-${r.plan}`} className="border-t border-gray-100 align-top">
                <td className="px-4 py-2">
                  <p className="font-medium text-gray-900">{r.tool} <span className="font-normal text-gray-600">· {r.plan}</span></p>
                  {r.note && <p className="text-xs text-gray-500">{r.note}</p>}
                </td>
                <td className="px-4 py-2 text-gray-900 font-medium">{eur(r.monthly!)}</td>
                <td className="px-4 py-2 text-gray-900 font-medium">{eur(r.yearly!)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {missing.length > 0 && (
        <p className="mt-3 text-xs text-gray-500">
          Sin precio {billing === 'monthly' ? 'mensual' : 'anual'} verificado en su web: {missing.join(', ')}. Prueba con la otra facturación.
        </p>
      )}

      <ul className="mt-4 space-y-1 text-xs text-gray-500">
        {EMAIL_SOURCES.map((s) => (
          <li key={s.tool}>
            {s.tool}: verificado el {fmt(s.checked)} ·{' '}
            <a href={s.source} rel="nofollow noopener noreferrer" target="_blank" className="underline">fuente oficial</a>
            {' · '}<Link href={s.article.href} className="underline">{s.article.label}</Link>
            {s.note && <span> · {s.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
