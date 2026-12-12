'use client'

import { useState } from 'react'

export default function AanvraagFormulier() {
  const [status, setStatus] = useState<'leeg' | 'bezig' | 'klaar'>('leeg')
  const [fout, setFout] = useState<string | null>(null)

  async function verstuur(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('bezig')
    setFout(null)
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      // De aanvraag wordt een lead in het salesportaal (demo.vorzaiq.com), onder product Webdesign.
      const res = await fetch('https://demo.vorzaiq.com/api/webdesign/aanvraag', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(json.error ?? 'Versturen mislukt')
      setStatus('klaar')
    } catch (err) {
      setFout(err instanceof Error ? err.message : 'Versturen mislukt')
      setStatus('leeg')
    }
  }

  if (status === 'klaar') {
    return (
      <div className="mt-8 border border-emerald-200 bg-emerald-50 rounded-xl p-6 text-gray-800">
        <p className="font-semibold">Dank u wel, uw aanvraag is binnen.</p>
        <p className="mt-1 text-sm text-gray-600">U krijgt binnen een paar dagen een voorbeeld per mail.</p>
      </div>
    )
  }

  const input = 'w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300'
  return (
    <form onSubmit={verstuur} className="mt-8 grid gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="text-sm text-gray-700">Uw naam*<input name="naam" required className={`${input} mt-1`} /></label>
        <label className="text-sm text-gray-700">Bedrijfsnaam*<input name="bedrijf" required className={`${input} mt-1`} /></label>
        <label className="text-sm text-gray-700">E-mailadres*<input name="email" type="email" required className={`${input} mt-1`} /></label>
        <label className="text-sm text-gray-700">Telefoon<input name="telefoon" className={`${input} mt-1`} /></label>
      </div>
      <label className="text-sm text-gray-700">Huidige website, als u die heeft<input name="site" placeholder="www.uwbedrijf.nl" className={`${input} mt-1`} /></label>
      <label className="text-sm text-gray-700">Wat moet er zeker op uw website?<textarea name="bericht" rows={4} className={`${input} mt-1`} /></label>
      {/* Onzichtbaar voor mensen, bots vullen het in. */}
      <input name="website_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {fout && <p className="text-sm text-red-600">{fout}</p>}
      <button disabled={status === 'bezig'} className="justify-self-start font-medium text-white bg-gray-900 hover:bg-gray-700 disabled:opacity-60 px-5 py-3 rounded-lg">
        {status === 'bezig' ? 'Bezig met versturen…' : 'Vraag mijn gratis voorbeeld aan'}
      </button>
      <p className="text-xs text-gray-500">We gebruiken uw gegevens alleen om u het voorbeeld te sturen.</p>
    </form>
  )
}
