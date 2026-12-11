import { Link } from 'react-router-dom';
import { getCityFullName } from '../lib/cities';
import { LOCAL_GUIDES, guidePath, guideVenues } from '../lib/localGuides';

const intros = {
  nyc: 'Compare sauna visits across New York City and nearby New Jersey. Choose a neighborhood first, then check whether you want a bathing pass, a timed sauna session or a private studio. Addresses and access rules matter more than the venue name alone.',
  detroit: 'Compare Detroit sauna visits in the North End, Islandview and Brush Park with studios farther out in Clarkston and Rochester Hills. The Schvitz offers public bathing hours, Islandview has wood-fired saunas, and BASK pairs communal sauna with cold plunges. Check each venue’s schedule before traveling.',
};
export default function CityLocalIntro({ citySlug, saunas }) {
  if (!intros[citySlug]) return null;
  const guides = LOCAL_GUIDES.filter(guide => guide.city === citySlug && guideVenues(guide, saunas).length >= 3);
  return <section className="sidebar-gutter py-5 border-b border-light-border" aria-label={`${getCityFullName(citySlug)} sauna planning`}>
    <h2 className="listing-title mb-2">Plan a sauna visit in {getCityFullName(citySlug)}</h2>
    <p className="text-sm leading-6 text-warm-gray">{intros[citySlug]}</p>
    <p className="text-xs text-warm-gray mt-3">Prices and opening times can change. Look for dated access checks and confirm availability on the official website.</p>
    {guides.length > 0 && <nav aria-label="Local sauna comparisons" className="mt-3 space-y-2">{guides.map(guide => <Link className="block text-sm underline" to={guidePath(guide)} key={guide.slug}>{guide.title}: compare prices and access</Link>)}</nav>}
  </section>;
}
