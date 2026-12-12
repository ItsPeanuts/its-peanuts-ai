import type { Metadata } from 'next'
import Image from 'next/image'
import AanvraagFormulier from './AanvraagFormulier'
import PublicNav from '@/components/PublicNav'
import PublicFooter from '@/components/PublicFooter'

// Publieke one-pager voor VorzaIQ Webdesign op vorzaiq.com/webdesign (geen nieuw domein nodig).
// De webdesign-mails uit het salesportaal verwijzen hiernaar. Prijzen: dezelfde als in het portaal
// (companies.pricing_info). Het formulier post naar het salesportaal, waar het een lead wordt.

export const metadata: Metadata = {
  title: 'Een nette website voor uw bedrijf | VorzaIQ Webdesign',
  description: 'Websites voor ondernemers met een verouderde of nog geen website. Werkt op de telefoon, beveiligd en goed te vinden. Vanaf 500 euro eenmalig.',
  alternates: { canonical: 'https://www.vorzaiq.com/webdesign' },
}

const VOORBEELDEN = [
  { naam: 'Autohandel De Cock', soort: 'Klantwebsite, autobedrijf in Kapelle', url: 'https://www.autohandeldecock.nl', beeld: '/webdesign/autohandeldecock.jpg' },
  { naam: 'VorzaPDF', soort: 'Eigen product, online pdf-tools', url: 'https://vorzapdf.com', beeld: '/webdesign/vorzapdf.jpg' },
  { naam: 'Lisa Recruit', soort: 'Eigen product, AI-recruiter', url: 'https://lisarecruit.com', beeld: '/webdesign/lisarecruit.jpg' },
  { naam: 'VorzaIQ', soort: 'Eigen product, vacaturesite', url: 'https://www.vorzaiq.com', beeld: '/webdesign/vorzaiq.jpg' },
]

const PAKKETTEN = [
  { naam: 'Instap', voor: 'Een nette one-pager', prijs: '500', maand: '29', punten: ['Eén pagina met uw diensten, foto’s en contact', 'Werkt op telefoon, tablet en computer', 'Goed vindbaar in Google'] },
  { naam: 'Standaard', voor: 'Een bedrijfssite met meerdere pagina’s', prijs: '1.000 tot 1.250', maand: '29', punten: ['Diensten, projecten, reviews en contact', 'Alles uit Instap', 'Ruimte voor meer tekst en foto’s'], uitgelicht: true },
  { naam: 'Uitgebreid', voor: 'Zelf foto’s en teksten beheren', prijs: '1.750 tot 2.500', maand: '39 tot 49', punten: ['Alles uit Standaard', 'Eigen beheeromgeving', 'Zelf nieuws, projecten of aanbod plaatsen'] },
]

export default function WebdesignPagina() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <PublicNav />

      <section className="max-w-5xl mx-auto px-5 pt-16 pb-14">
        <Image src="/brand/vorzaiq-webdesign-logo.svg" alt="VorzaIQ Webdesign" width={230} height={64} priority className="mb-8 h-14 w-auto" />
        <p className="text-sm font-medium text-violet-600">Voor ondernemers met een verouderde of nog geen website</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 max-w-3xl leading-tight">
          Een nette website voor uw bedrijf, binnen een week.
        </h1>
        <p className="mt-5 text-lg text-gray-600 max-w-2xl">
          Werkt goed op de telefoon, is beveiligd en goed te vinden in Google. U regelt niets technisch: hosting,
          domein, beveiliging en kleine wijzigingen zitten in één vast maandbedrag.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#aanvraag" className="font-medium text-white bg-gray-900 hover:bg-gray-700 px-5 py-3 rounded-lg">Vraag een gratis voorbeeld aan</a>
          <a href="#voorbeelden" className="font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 px-5 py-3 rounded-lg">Bekijk voorbeelden</a>
        </div>
        <p className="mt-4 text-sm text-gray-500">Het voorbeeld kost u niets en u zit nergens aan vast.</p>
      </section>

      <section id="voorbeelden" className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-5 py-14">
          <h2 className="text-2xl font-bold text-gray-900">Eerder gemaakt</h2>
          <p className="mt-2 text-gray-600">Een klantwebsite en onze eigen sites, allemaal zelf ontworpen en gebouwd.</p>
          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            {VOORBEELDEN.map(v => (
              <a key={v.naam} href={v.url} target="_blank" rel="noopener noreferrer"
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-[16/10] relative bg-gray-100 overflow-hidden">
                  <Image src={v.beeld} alt={`Website van ${v.naam}`} fill sizes="(min-width: 640px) 480px, 100vw" className="object-cover object-top group-hover:scale-[1.02] transition-transform" />
                </div>
                <div className="px-4 py-3">
                  <p className="font-semibold text-gray-900">{v.naam}</p>
                  <p className="text-sm text-gray-500">{v.soort}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 pt-14">
        <div className="border border-gray-200 rounded-xl p-6 sm:p-8 grid sm:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p className="text-sm font-semibold text-violet-600">Ook maatwerk</p>
            <h2 className="mt-1 text-xl font-bold text-gray-900">Urenportaal voor een bemiddelaar van zzp&apos;ers</h2>
            <p className="mt-2 text-gray-600 max-w-2xl">
              Elke week krijgen de zzp&apos;ers een persoonlijke link om hun uren in te vullen, zonder account. De
              opdrachtgever keurt de uren met één klik goed of af, het kantoor ziet alles op één plek en zet het met
              een druk op de knop in Excel. Een website is vaak pas het begin: ook zulke portalen bouwen we.
            </p>
          </div>
          <a href="#aanvraag" className="justify-self-start font-medium text-gray-900 bg-gray-100 hover:bg-gray-200 px-4 py-2.5 rounded-lg whitespace-nowrap">Vertel wat u nodig heeft</a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 py-14">
        <h2 className="text-2xl font-bold text-gray-900">Zo werkt het</h2>
        <ol className="mt-6 grid sm:grid-cols-3 gap-6">
          {[
            ['Vraag een voorbeeld aan', 'Laat hieronder weten wie u bent. Heeft u al een website, noem die dan.'],
            ['U krijgt een voorbeeld', 'Binnen een paar dagen ziet u hoe uw nieuwe homepage eruit kan zien.'],
            ['Bevalt het, dan staat hij live', 'Binnen een week staat uw website online, op uw eigen domein.'],
          ].map(([titel, tekst], i) => (
            <li key={titel} className="border border-gray-200 rounded-xl p-5">
              <span className="text-sm font-semibold text-violet-600">Stap {i + 1}</span>
              <p className="mt-1 font-semibold text-gray-900">{titel}</p>
              <p className="mt-1 text-sm text-gray-600">{tekst}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-5 py-14">
          <h2 className="text-2xl font-bold text-gray-900">Pakketten</h2>
          <p className="mt-2 text-gray-600">Alle bedragen exclusief btw.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {PAKKETTEN.map(p => (
              <div key={p.naam} className={`bg-white rounded-xl p-6 border ${p.uitgelicht ? 'border-gray-900' : 'border-gray-200'}`}>
                <p className="font-semibold text-gray-900">{p.naam}</p>
                <p className="text-sm text-gray-500">{p.voor}</p>
                <p className="mt-4 text-3xl font-bold text-gray-900">€ {p.prijs}</p>
                <p className="text-sm text-gray-500">eenmalig, plus € {p.maand} per maand, excl. btw</p>
                <ul className="mt-5 space-y-2 text-sm text-gray-700">
                  {p.punten.map(pt => <li key={pt} className="flex gap-2"><span className="text-emerald-600">✓</span>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-600 max-w-3xl">
            Het maandbedrag is alles-in: hosting, domein, SSL-beveiliging, back-ups, updates en kleine wijzigingen.
            Het domein staat op uw naam en de website wordt na volledige betaling uw eigendom. Een eigen mailbox kan
            vanaf 5 euro per maand per adres.
          </p>
        </div>
      </section>

      <section id="aanvraag" className="max-w-3xl mx-auto px-5 py-16">
        <h2 className="text-2xl font-bold text-gray-900">Vraag een gratis voorbeeld aan</h2>
        <p className="mt-2 text-gray-600">We maken een voorbeeld van uw nieuwe homepage en mailen het u. Daarna beslist u.</p>
        <AanvraagFormulier />
      </section>

      <div className="max-w-5xl mx-auto px-5 pb-8 flex items-center gap-3 text-sm text-gray-500">
        <Image src="/brand/vorzaiq-webdesign-logo.svg" alt="" width={115} height={32} className="h-8 w-auto" />
        <span>VorzaIQ Webdesign is een dienst van VorzaIQ, KvK 78546338.</span>
      </div>
      <PublicFooter />
    </div>
  )
}
