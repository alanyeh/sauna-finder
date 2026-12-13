import { Link } from 'react-router-dom';
import { COUNTRY_GROUPS } from '../lib/cities';

export default function BrowseCities() {
  return (
<nav aria-labelledby="browse-cities-heading" className="site-content-gutter page-section border-t border-light-border pt-8">
        <h2 id="browse-cities-heading" className="section-heading mb-6">Browse all cities</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {COUNTRY_GROUPS.map(country => (
            <div key={country.code}>
              <h3 className="font-sans text-sm font-semibold mb-3">{country.name}</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-3">
                {country.cities.map(city => (
                  <li key={city.slug}><Link to={`/city/${city.slug}`} className="font-sans text-sm text-warm-gray hover:text-charcoal hover:underline">{city.fullName}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
  );
}
