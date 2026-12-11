import { Link } from 'react-router-dom';
import { saunaPath } from '../lib/saunaRoutes';
import { formatPrice } from '../lib/pricing';
import { ACCESS_LABELS } from '../lib/saunaQuality';
import { formatCheckedDate } from '../lib/localSearch';
import { venueActionProps } from '../lib/finderAnalytics';

export default function VenueComparison({ saunas }) {
  return <div className="overflow-x-auto border border-light-border rounded-sm" tabIndex={0} role="region" aria-label="Sauna comparison table">
    <table className="w-full min-w-[680px] text-sm text-left">
      <caption className="sr-only">Compare locations, listed session prices, cold plunges and access rules</caption>
      <thead className="bg-stone-50"><tr>{['Sauna and location', 'Listed prices', 'Cold plunge', 'Access and sources'].map(label => <th key={label} scope="col" className="p-4 font-medium">{label}</th>)}</tr></thead>
      <tbody>{saunas.map(sauna => <tr key={sauna.id} className="border-t border-light-border align-top">
        <th scope="row" className="p-4 font-normal"><Link className="font-medium underline" to={saunaPath(sauna)}>{sauna.name}</Link><p className="mt-1 text-warm-gray">{sauna.neighborhood}</p><p className="mt-1 text-warm-gray">{sauna.address}</p></th>
        <td className="p-4">{sauna.pricing_options?.length ? sauna.pricing_options.map((option, i) => <p key={i} className="mb-2">{formatPrice(option.price, sauna.city_slug, option.currency) || 'Confirm price'}{option.duration ? ` · ${option.duration}` : ''}{option.description && <span className="block text-warm-gray">{option.description}</span>}{formatCheckedDate(option.checked_at) && <span className="block text-xs text-warm-gray">Price checked {formatCheckedDate(option.checked_at)}</span>}</p>) : 'Check official booking page'}</td>
        <td className="p-4">{sauna.amenities?.includes('cold_plunge') ? 'Listed' : 'Not recorded'}</td>
        <td className="p-4">{sauna.access_policy !== 'public' && <p>{ACCESS_LABELS[sauna.access_policy] || 'Confirm access with venue'}</p>}{sauna.access_notes && <p className="mt-2 text-warm-gray">{sauna.access_notes}</p>}{formatCheckedDate(sauna.access_checked_at) && <p className="mt-2 text-xs text-warm-gray">Access checked {formatCheckedDate(sauna.access_checked_at)}</p>}{sauna.website_url && <a className="inline-block underline mt-2" href={sauna.website_url} target="_blank" rel="noopener noreferrer" {...venueActionProps('website', sauna, 'local_guide')}>Official website ↗</a>}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
