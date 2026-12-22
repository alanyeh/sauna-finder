import { validSource } from '../lib/saunaQuality';
import { venueActionProps } from '../lib/finderAnalytics';
import { formatPrice, formatPriceRange } from '../lib/pricing';
import AccessDetails from './AccessDetails';
import { useRef, useState, useMemo, useCallback } from 'react';
import PhotoCarousel from './PhotoCarousel';
import { amenityLabels } from '../lib/amenities';

function distanceBetween(a, b) {
  const dx = a.lat - b.lat;
  const dy = a.lng - b.lng;
  return dx * dx + dy * dy;
}

export default function BottomSheet({
  selectedSauna,
  onClose,
  user,
  isFavorite,
  onToggleFavorite,
  saunas = [],
  onNavigate,
}) {
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const [animClass, setAnimClass] = useState('animate-slide-up');

  // Sort other saunas by distance from selected
  const sortedByDistance = useMemo(() => {
    if (!selectedSauna || saunas.length < 2) return [];
    return saunas
      .filter(s => s.id !== selectedSauna.id && s.lat != null && s.lng != null)
      .sort((a, b) => distanceBetween(a, selectedSauna) - distanceBetween(b, selectedSauna));
  }, [selectedSauna, saunas]);

  // Build ordered list: [selected, ...sorted by distance]
  const orderedList = useMemo(() => {
    if (!selectedSauna) return [];
    return [selectedSauna, ...sortedByDistance];
  }, [selectedSauna, sortedByDistance]);

  const navigate = useCallback((direction) => {
    if (orderedList.length < 2 || !onNavigate) return;
    const currentIdx = orderedList.findIndex(s => s.id === selectedSauna.id);
    const nextIdx = direction === 'left'
      ? currentIdx + 1
      : currentIdx - 1;
    // Don't loop — stop at the ends
    if (nextIdx < 0 || nextIdx >= orderedList.length) return;
    const nextSauna = orderedList[nextIdx];

    // Animate out
    const outClass = direction === 'left' ? 'animate-slide-out-left' : 'animate-slide-out-right';
    setAnimClass(outClass);

    setTimeout(() => {
      onNavigate(nextSauna);
      // Animate in from opposite side
      const inClass = direction === 'left' ? 'animate-slide-in-right' : 'animate-slide-in-left';
      setAnimClass(inClass);
    }, 200);
  }, [orderedList, selectedSauna, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = touchStartX.current - e.changedTouches[0].clientX;
    const dy = touchStartY.current - e.changedTouches[0].clientY;
    touchStartX.current = null;
    touchStartY.current = null;

    // Only trigger if horizontal swipe is dominant and exceeds threshold
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      navigate(dx > 0 ? 'left' : 'right');
    }
  };

  if (!selectedSauna) return null;

  const sauna = selectedSauna;
  const hasBooking = validSource(sauna.booking_url);
  const photos = sauna.photos || (sauna.photo_url ? [sauna.photo_url] : []);

  return (
    <div
      className={`absolute left-3 right-3 z-40 bg-white rounded-sm bottom-sheet-shadow overflow-hidden ${animClass}`}
      style={{ bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))' }}
      role="dialog"
      aria-label={`Details for ${sauna.name}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-2 right-2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 text-white text-sm hover:bg-black/60 transition-colors"
        aria-label="Close"
      >
        ✕
      </button>

      <div className="overflow-y-auto scrollbar-hide" style={{ maxHeight: '60vh' }}>
        {/* Photo carousel */}
        {photos.length > 0 && (
          <PhotoCarousel photos={photos} alt={sauna.name} sizes="100vw" loading="eager" />
        )}

        <div className="px-3 py-3">
          {/* Name + favorite */}
          <div className="flex items-start justify-between">
            <h2 className="text-base font-medium text-charcoal">
              {sauna.name}
            </h2>
            {user && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite();
                }}
                className={`text-lg leading-none transition-colors flex-shrink-0 ml-2 ${
                  isFavorite ? 'text-accent-blue' : 'text-light-border hover:text-accent-blue'
                }`}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                {isFavorite ? '♥' : '♡'}
              </button>
            )}
          </div>

          {/* Types */}
          {sauna.types?.length > 0 && (
            <p className="text-sm text-warm-gray capitalize mt-0.5">
              {sauna.types.join(', ')}
            </p>
          )}

      <AccessDetails sauna={sauna} />
          {/* Rating + price */}
          <div className="flex items-center gap-2 mt-1.5">
            {sauna.rating != null && (
              <div className="flex items-center gap-1 text-sm">
                <span className="text-accent-blue">★</span>
                <span className="font-medium">{sauna.rating}</span>
                {sauna.ratingCount != null && (
                  <span className="text-warm-gray text-sm">
                    ({sauna.ratingCount.toLocaleString()})
                  </span>
                )}
              </div>
            )}
            {(sauna.single_visit || sauna.price) && (
              <span className="text-sm font-medium text-charcoal">
                {sauna.single_visit ? `${formatPrice(sauna.single_visit.price, sauna.city_slug)} ${sauna.single_visit.basis} · ${sauna.single_visit.duration}` : formatPriceRange(sauna.price, sauna.city_slug)}
              </span>
            )}
          </div>

          {/* Amenities */}
          {sauna.amenities?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {sauna.amenities.filter(a => amenityLabels[a]).map(amenity => (
                <span
                  key={amenity}
                  className="amenity-badge"
                >
                  {amenityLabels[amenity]}
                </span>
              ))}
            </div>
          )}

          {/* CTA buttons */}
          <div className="flex gap-2 mt-3">
            {(hasBooking || validSource(sauna.website_url)) && (
              <a
                {...venueActionProps(hasBooking ? 'booking' : 'website', sauna, 'map_sheet')} href={hasBooking ? sauna.booking_url : sauna.website_url}
                rel="noopener noreferrer"
                className="ui-button flex-1"
              >
                {hasBooking ? 'View sessions' : 'Visit Website'}
              </a>
            )}
            <a
              {...venueActionProps('directions', sauna, 'map_sheet')} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sauna.name + ' ' + sauna.address)}`}
              rel="noopener noreferrer"
              className="ui-button ui-button-primary flex-1"
            >
              View on Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
