import { Link } from 'react-router-dom';
import { LOCAL_GUIDES, guidePath, guideVenues } from '../lib/localGuides';

export default function CityLocalIntro({ citySlug, saunas = [] }) {
  const guides = LOCAL_GUIDES.filter(guide => guide.city === citySlug && guideVenues(guide, saunas).length >= 3);
  if (!guides.length) return null;
  return <nav aria-label="Local sauna comparisons" className="mt-8 md:mt-10 pt-8 border-t border-light-border">
    <h2 className="content-heading">Local Sauna Guides</h2>
    <div className="space-y-3">{guides.map(guide => <Link className="block text-sm underline" to={guidePath(guide)} key={guide.slug}>{guide.title}</Link>)}</div>
    <p className="text-xs text-warm-gray mt-4">Confirm current prices, opening times and booking requirements on the venue’s official website.</p>
  </nav>;
}
