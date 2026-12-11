import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { COUNTRY_GROUPS } from '../lib/cities';
import { nearestVenues } from '../lib/localSearch';
import { saunaPath } from '../lib/saunaRoutes';
import { trackFinderEvent } from '../lib/finderShop';

export default function NearbySaunas({ saunas, location }) {
  const [query, setQuery] = useState('');
  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? COUNTRY_GROUPS.flatMap(group => group.cities).filter(city => `${city.fullName} ${city.label} ${city.slug}`.toLowerCase().includes(needle)).slice(0, 8) : [];
  }, [query]);
  const nearby = useMemo(() => nearestVenues(saunas, location).slice(0, 6), [saunas, location]);
  const hasLocation = Number.isFinite(location.lat) && Number.isFinite(location.lng);
  return <section className="site-content-gutter pb-8" aria-labelledby="nearby-heading">
    <h2 id="nearby-heading" className="sr-only">Find nearby saunas</h2>
    <p className="body-copy text-warm-gray mb-4 max-w-2xl">Compare sauna locations, listed prices, day passes and cold plunges. Choose a city or use your location to find venues nearby.</p>
    <div className="flex flex-wrap gap-3 items-end">
      <div className="w-full sm:w-80"><label htmlFor="sauna-city-search" className="block text-sm mb-2">Search by city or region</label><input id="sauna-city-search" className="ui-field w-full" type="search" placeholder="New York, Detroit, Alaska…" value={query} onChange={event => setQuery(event.target.value)} /></div>
      <button className="ui-button ui-button-primary" disabled={location.loading} onClick={() => { trackFinderEvent('finder_nearby_request', { placement: 'homepage' }); location.requestLocation(); }}>{location.loading ? 'Finding your location…' : 'Use my location'}</button>
    </div>
    {query.trim() && <div className="mt-3" aria-live="polite">{matches.length ? <ul className="flex flex-wrap gap-3">{matches.map(city => <li key={city.slug}><Link className="ui-button" to={`/city/${city.slug}`}>{city.fullName}</Link></li>)}</ul> : <p className="text-sm text-warm-gray">No matching destination yet. Browse the cities below.</p>}</div>}
    {location.error && <p role="status" className="text-sm mt-3">{location.error}</p>}
    {hasLocation && <div className="mt-6" aria-live="polite">
      <h3 className="listing-title mb-2">{nearby.length ? 'Closest listed saunas' : 'No listed saunas within 50 miles'}</h3>
      <p className="text-sm text-warm-gray mb-3">{nearby.length ? 'Sorted by straight-line distance, not travel time. Check access before visiting.' : 'Our directory does not cover every location. Browse another city below.'}</p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{nearby.map(sauna => <li key={sauna.id} className="border border-light-border rounded-sm p-4"><Link className="font-medium underline" to={saunaPath(sauna)}>{sauna.name}</Link><p className="text-sm text-warm-gray mt-1">{(sauna.distanceKm / 1.609344).toFixed(1)} miles · {sauna.neighborhood || sauna.address}</p></li>)}</ul>
    </div>}
  </section>;
}
