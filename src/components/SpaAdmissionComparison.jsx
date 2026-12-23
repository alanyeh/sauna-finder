import { Link } from 'react-router-dom';
import { venueActionProps } from '../lib/finderAnalytics';
import { formatPrice } from '../lib/pricing';
import { saunaPath } from '../lib/saunaRoutes';

export default function SpaAdmissionComparison({ venues, visits }) {
  return <ul className="divide-y divide-light-border border-y border-light-border">
    {venues.map(venue => {
      const visit = visits[venue.id];
      return <li key={venue.id} className="grid gap-3 py-5 md:grid-cols-[1fr_1fr_1.4fr] md:gap-6">
        <div>
          <h3 className="font-medium"><Link className="underline" to={saunaPath(venue)}>{venue.name}</Link></h3>
          <p className="mt-1 text-sm">{venue.neighborhood}</p>
          <p className="mt-1 text-sm text-warm-gray">{venue.address}</p>
        </div>
        <div className="space-y-2">
          {visit.rates.map(rate => <p key={rate.price}>
            <strong>{formatPrice(rate.price, venue.city_slug, rate.currency)}</strong> per person · {rate.duration}
            <span className="block text-sm text-warm-gray">{rate.description}</span>
          </p>)}
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium">{visit.hours}</p>
          <p>{visit.description}</p>
          <p className="flex flex-wrap gap-x-4">
            <a className="underline py-1" {...venueActionProps('website', venue, 'local_guide')} href={visit.source}>Operator pricing</a>
            {visit.hoursSource && <a className="underline py-1" {...venueActionProps('website', venue, 'local_guide')} href={visit.hoursSource}>Opening hours</a>}
            {visit.booking && <a className="underline py-1" {...venueActionProps('booking', venue, 'local_guide')} href={visit.booking}>Book a visit</a>}
          </p>
        </div>
      </li>;
    })}
  </ul>;
}
