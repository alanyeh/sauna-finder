// The homepage receives discoverable listings from SaunaDataContext.
// Use creation time so a price or photo edit never counts as a new listing.
export function recentlyAdded(saunas, limit = 12) {
  return saunas
    .map(sauna => ({ sauna, created: Date.parse(sauna.created_at) }))
    .filter(item => Number.isFinite(item.created))
    .sort((a, b) => b.created - a.created || b.sauna.id - a.sauna.id)
    .slice(0, limit)
    .map(item => item.sauna);
}

// The NYC map also covers nearby suburbs. Use the borough ZIPs for the NYC row.
export function newNycSaunas(saunas, limit) {
  const inCity = saunas.filter(sauna => sauna.city_slug === 'nyc'
    && /\b(?:NY|New York)\s+(?:10[0-4]|11[1-4]|116)\d{2}\b/i.test(sauna.address || ''));
  return recentlyAdded(inCity, limit);
}
