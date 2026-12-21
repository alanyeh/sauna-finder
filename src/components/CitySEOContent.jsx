import { Link } from 'react-router-dom';
import { saunaPath } from '../lib/saunaRoutes';
import { isDiscoverableSauna } from '../lib/publicSaunas';
import { formatCheckedDate } from '../lib/localSearch';
import CityLocalIntro from './CityLocalIntro';
import { getCityContent } from '../lib/cityContent';
import { getCityFullName } from '../lib/cities';

import { KOMMA_HATS_URL, isPilotCity } from '../lib/finderShop';

// Use native <details>/<summary> so every FAQ answer is always present in the
// rendered HTML. Crawlers index the collapsed content; the FAQPage JSON-LD
// gives Google/Bing structured data for rich results.
function FAQItem({ q, a, defaultOpen }) {
  return (
    <details
      className="group border-b border-light-border last:border-b-0"
      open={defaultOpen || undefined}
    >
      <summary className="flex items-start justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="font-sans text-base text-charcoal leading-6">
          {q}
        </span>
        <span
          className="flex-shrink-0 text-warm-gray text-xl transition-transform group-open:rotate-45"
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      <p className="pb-4 pr-8 body-copy text-warm-gray">
        {a}
      </p>
    </details>
  );
}

export default function CitySEOContent({ citySlug, saunas }) {
  const content = getCityContent(citySlug);
  const cityFullName = getCityFullName(citySlug);
  const dayTrips = (content.dayTrips || []).map(id => saunas.find(row => row.id === id && isDiscoverableSauna(row))).filter(Boolean);
  const examples = (content.examples || []).map(id => saunas.find(row => row.id === id && isDiscoverableSauna(row))).filter(Boolean);

  return (
    <section className="bg-cream border-t border-light-border">
      {citySlug === 'sf' && (
        <aside className="mx-5 md:mx-6 mt-8 rounded-xl border border-accent-blue/30 bg-accent-blue/5 p-5" aria-label="Upcoming sauna opening">
          <p className="text-sm font-medium text-charcoal">Coming soon · Waitlist open</p>
          <h2 className="font-serif text-xl mt-2">Kasumi — Marina District</h2>
          <p className="text-base text-warm-gray mt-2">Kasumi is accepting waitlist sign-ups for its planned private Finnish sauna and cold plunge studio. It is not yet confirmed open for visits.</p>
          <a href="https://kasumisauna.com/" target="_blank" rel="noopener noreferrer" className="ui-button mt-4">Visit Kasumi’s waitlist</a>
          <p className="text-sm text-warm-gray mt-2">Status checked November 27, 2026.</p>
        </aside>
      )}
      <div className="sidebar-gutter py-8 md:py-10">
        {dayTrips.length > 0 && <nav aria-label="Nordic spa day trips" className="mb-8">
          <h2 className="content-heading">Nordic spa day trips from {cityFullName}</h2>
          <ul className="space-y-3">{dayTrips.map(sauna => <li key={sauna.id}>
            <Link className="underline" to={saunaPath(sauna)}>{sauna.name}</Link>
            <p className="text-sm text-warm-gray">{getCityFullName(sauna.city_slug)} · {sauna.opening_notice}</p>
          </li>)}</ul>
        </nav>}
        <h2 className="content-heading">
          About the Sauna Scene in {cityFullName}
        </h2>
        <div className="space-y-4 mb-8 md:mb-10">
          {content.intro.map((paragraph, i) => (
            <p
              key={i}
              className="body-copy text-charcoal"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {examples.length > 0 && <nav aria-label="Venues mentioned in this guide" className="mb-8">
          <h3 className="font-medium mb-3">Explore the venues in this guide</h3>
          <ul className="space-y-2">{examples.map(sauna => <li key={sauna.id}><Link className="underline text-sm" to={saunaPath(sauna)}>{sauna.name}</Link><span className="block text-sm text-warm-gray">{sauna.address}</span></li>)}</ul>
        </nav>}

        {!isPilotCity(citySlug) && <div className="border border-light-border rounded-sm bg-white p-6 mb-8 md:mb-10">
          <p className="text-xs uppercase tracking-wider text-warm-gray mb-2">
            What to Bring
          </p>
          <h3 className="listing-title mb-3">
            A KOMMA Sauna Hat
          </h3>
          <p className="body-copy text-warm-gray mb-4">
            A sauna hat protects your hair and helps regulate head temperature
            during longer sessions — a staple in Russian and Finnish sauna
            traditions. KOMMA makes a double-layered Japanese cotton sauna
            hat designed for real bathhouse use.
          </p>
          <a
            href={KOMMA_HATS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-charcoal transition-colors"
          >
            Shop KOMMA <span aria-hidden="true">›</span>
          </a>
        </div>}

        <h2 className="content-heading">
          Frequently Asked Questions
        </h2>
        <div>
          {content.faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} defaultOpen={i === 0} />
          ))}
        </div>

        {content.sources && <aside className="mt-8 text-sm" aria-label="Guide sources">
          <h3 className="font-medium mb-2">Sources and editorial notes</h3>
          <p className="text-warm-gray">By KOMMA Sauna Finder · Guide sources checked {formatCheckedDate(content.reviewed)}. This guide compares published information; it is not a ranking based on personal visits. Individual listing verification dates may differ.</p>
          <ul className="mt-3 space-y-2">{content.sources.map(([label, url]) => <li key={url}><a className="underline" href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
        </aside>}
        <CityLocalIntro citySlug={citySlug} saunas={saunas} />


      </div>
    </section>
  );
}
