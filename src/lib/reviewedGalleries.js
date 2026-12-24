import galleries from './reviewedGalleries.json' with { type: 'json' };

export function applyGalleryReview(sauna) {
  const review = galleries[sauna.id];
  const current = sauna.photos?.length ? sauna.photos : [sauna.photo_url].filter(Boolean);
  // A subsequent editorial cover change takes precedence over this review.
  if (!review || current[0] !== review.originalCover) return sauna;
  const first = review.add || [];
  const promoted = current.includes(review.promote) ? [review.promote] : [];
  const photos = [...new Set([...first, ...promoted, ...current])]
    .filter(url => !review.remove?.includes(url));
  return photos.length ? { ...sauna, photos, photo_url: photos[0] } : sauna;
}
