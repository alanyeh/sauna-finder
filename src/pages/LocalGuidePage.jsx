import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSaunaData } from '../contexts/SaunaDataContext';
import { LOCAL_GUIDES, guidePath, guideVenues } from '../lib/localGuides';
import { saunaPath } from '../lib/saunaRoutes';
import { getCityFullName } from '../lib/cities';
import { trackFinderEvent } from '../lib/finderShop';
import { formatCheckedDate } from '../lib/localSearch';
import SEO from '../components/SEO';
import KommaNav from '../components/KommaNav';
import KommaFooter from '../components/KommaFooter';
import SpaAdmissionComparison from '../components/SpaAdmissionComparison';
import VenueComparison from '../components/VenueComparison';

const SITE = 'https://sauna-finder.kommasauna.com';
export default function LocalGuidePage() {
  const { guideSlug } = useParams();
  const { saunas, loading } = useSaunaData();
  const guide = LOCAL_GUIDES.find(item => item.slug === guideSlug);
  const venues = useMemo(() => guide ? guideVenues(guide, saunas) : [], [guide, saunas]);
  useEffect(() => { if (guide) trackFinderEvent('finder_local_guide_view', { guide: guide.slug, city: guide.city }); }, [guide]);
  if (loading) return <p className="p-8" role="status">Loading guide…</p>;
  if (!guide) return <><SEO title="Guide not found" description="Browse sauna destinations and local guides." path={`/guides/${guideSlug}`} noindex /><main className="p-8"><h1>Guide not found</h1><Link to="/">Browse saunas</Link></main></>;
  const path = guidePath(guide);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: guide.title, description: guide.description, url: SITE + path },
    { '@type': 'ItemList', name: guide.title, numberOfItems: venues.length, itemListElement: venues.map((row, i) => ({ '@type': 'ListItem', position: i + 1, name: row.name, url: SITE + saunaPath(row) })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Sauna Finder', item: SITE }, { '@type': 'ListItem', position: 2, name: getCityFullName(guide.city), item: `${SITE}/city/${guide.city}` }, { '@type': 'ListItem', position: 3, name: guide.title, item: SITE + path }] },
  ] };
  return <><SEO title={`${guide.title} — Prices & Access`} description={guide.description} path={path} jsonLd={schema} noindex={venues.length < 3} />
    <KommaNav /><main className="max-w-6xl mx-auto px-5 md:px-8 py-10">
      <nav aria-label="Breadcrumb" className="text-sm mb-6"><Link to="/">Sauna Finder</Link> / <Link to={`/city/${guide.city}`}>{getCityFullName(guide.city)}</Link></nav>
      <h1 className="text-3xl md:text-4xl mb-5">{guide.title}</h1>
      <p className="max-w-3xl body-copy mb-5">{guide.intro}</p>
      <p className="text-sm text-warm-gray mb-6">By KOMMA Sauna Finder · Guide sources reviewed {formatCheckedDate(guide.reviewed)}. Listed prices include their recorded check dates where available.</p>
      <Link to={`/city/${guide.city}`} className="ui-button ui-button-primary mb-8">Explore the {getCityFullName(guide.city)} map</Link>
      <h2 className="content-heading">Choose the right visit</h2>
      <div className="max-w-3xl space-y-4 mb-8">{guide.advice.map(text => <p className="body-copy" key={text}>{text}</p>)}</div>
      <h2 className="content-heading">Compare {venues.length} venues</h2>
      <p className="text-sm text-warm-gray mb-4">{guide.visits ? 'Adult admission, lowest price first. Hours are local to Los Angeles.' : 'Prices are recorded options, not live quotes. Conditions, availability and taxes can vary. Confirm details with the venue before booking.'}</p>
      {guide.visits ? <SpaAdmissionComparison venues={venues} visits={guide.visits} /> : <VenueComparison saunas={venues} />}
      {guide.sources && <section className="mt-10 max-w-3xl"><h2 className="content-heading">How this guide is compiled</h2><p className="body-copy">Listings come from the Sauna Finder directory. We use recorded addresses and amenities to select this comparison, show access restrictions, and link to the operator. Missing information is left unconfirmed. This is a comparison, not a ranking based on personal visits.</p>
        <ul className="mt-4 space-y-2">{guide.sources.map(([label, url]) => <li key={url}><a className="text-sm underline" href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
      </section>}
      <nav className="mt-10" aria-label="Related local guides">{LOCAL_GUIDES.filter(other => other.slug !== guide.slug).map(other => <Link key={other.slug} className="block underline py-2" to={guidePath(other)}>{other.title}</Link>)}</nav>
    </main><KommaFooter /></>;
}
