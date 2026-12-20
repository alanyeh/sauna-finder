// The homepage receives discoverable listings from SaunaDataContext.
// Use creation time so a price or photo edit never counts as a new listing.
export function recentlyAdded(saunas) {
  return saunas
    .map(sauna => ({ sauna, created: Date.parse(sauna.created_at) }))
    .filter(item => Number.isFinite(item.created))
    .sort((a, b) => b.created - a.created || b.sauna.id - a.sauna.id)
    .slice(0, 12)
    .map(item => item.sauna);
}
