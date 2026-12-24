import { listingPrice } from './pricing.js';
import recommendedCovers from './recommendedCovers.json' with { type: 'json' };

// Use the initial slide displayed by SaunaCard, including legacy single-photo listings.
const coverPhoto = sauna => sauna.photos ? sauna.photos[0] : sauna.photo_url;

function visitPriority(sauna) {
  if (/^coming\b/i.test(sauna.opening_notice || '')) return 4;
  if (['members_only', 'guests_only'].includes(sauna.access_policy)) return 3;
  if (sauna.access_policy === 'treatment') return 2;
  if (['public', 'day_pass'].includes(sauna.access_policy) || listingPrice(sauna)) return 0;
  return 1;
}

export function recommendedSaunas(saunas) {
  if (saunas.length < 2) return saunas;
  const reviewed = saunas.filter(sauna => sauna.rating > 0 && sauna.rating <= 5 && sauna.rating_count > 0);
  const average = reviewed.length
    ? reviewed.reduce((sum, sauna) => sum + Number(sauna.rating), 0) / reviewed.length
    : 0;
  // Start at the local average with the weight of 20 reviews. As reviews
  // accumulate, the venue's own rating has more influence.
  const ranked = saunas.map(sauna => {
    const count = sauna.rating > 0 && sauna.rating <= 5 ? Math.max(0, Number(sauna.rating_count) || 0) : 0;
    const score = count ? (average * 20 + sauna.rating * count) / (20 + count) : average;
    return { sauna, priority: visitPriority(sauna), score, count };
  }).sort((a, b) => a.priority - b.priority || b.score - a.score || b.count - a.count
    || a.sauna.name.localeCompare(b.sauna.name) || a.sauna.id - b.sauna.id);

  // Match the reviewed cover itself so a gallery change drops its editorial preference.
  const modern = ranked.filter(({ sauna, priority }) =>
    priority === ranked[0].priority && priority <= 1 && sauna.types?.includes('Modern Sauna')
    && coverPhoto(sauna));
  const reviewedCover = ({ sauna }) => recommendedCovers[sauna.id] === coverPhoto(sauna);
  modern.sort((a, b) => Number(reviewedCover(b)) - Number(reviewedCover(a)));
  const featured = new Set(modern.slice(0, 2));
  const categories = new Set([...featured].flatMap(({ sauna }) => sauna.types));
  for (const entry of ranked.slice(0, 8)) {
    if (entry.priority !== ranked[0].priority || featured.size === 3) break;
    const category = entry.sauna.types?.[0];
    if (featured.size === 0 || (category && !categories.has(category))) {
      featured.add(entry);
      categories.add(category);
    }
  }
  return [...featured, ...ranked.filter(entry => !featured.has(entry))].map(entry => entry.sauna);
}
