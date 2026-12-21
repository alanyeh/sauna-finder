import { ACCESS_LABELS, validSource } from '../lib/saunaQuality';
export default function AccessDetails({ sauna, compact = false }) {
  if (compact) {
    const restrictions = ['members_only', 'guests_only', 'treatment'];
    const privateAccess = /private (?:spa|sauna|bookings|sessions)/i.test(sauna.access_notes || '');
    if (!restrictions.includes(sauna.access_policy) && (!privateAccess || sauna.amenities?.includes('private'))) return null;
    return <p className="text-xs leading-5 text-warm-gray">{privateAccess ? 'Private bookings' : ACCESS_LABELS[sauna.access_policy]}</p>;
  }
  if (!sauna.access_policy || sauna.access_policy === 'unknown') return null;
  if (sauna.access_policy === 'public' && !sauna.access_notes) return null;
  return <div className="my-3 border-l-2 border-accent-blue pl-3">
    {sauna.access_policy !== 'public' && <p className="text-sm font-medium">{ACCESS_LABELS[sauna.access_policy]}</p>}
    {sauna.access_notes && <p className="text-sm text-warm-gray mt-1">{sauna.access_notes}</p>}
    {validSource(sauna.access_source_url) && <a href={sauna.access_source_url} rel="noopener noreferrer"
      onClick={event=>event.stopPropagation()} className="text-sm underline text-warm-gray">Access details ↗</a>}
  </div>;
}
