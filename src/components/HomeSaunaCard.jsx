import SaunaImage, { PhotoCredit } from './SaunaImage';
import { Link } from 'react-router-dom';
import { venueEvent } from '../lib/finderAnalytics';
import { getCityFullName } from '../lib/cities';
import { saunaPath } from '../lib/saunaRoutes';

export default function HomeSaunaCard({ sauna, recent = false }) {
  const photos = sauna.photos || [];
  const primaryPhoto = photos[0];
  const reviewCount = sauna.rating_count ?? sauna.ratingCount;
  const subtitle = [recent && getCityFullName(sauna.city_slug), sauna.types?.[0]].filter(Boolean).join(' · ');
  const trackSelection = () => venueEvent('finder_venue_select', sauna, recent ? 'recently_added' : 'homepage_card');

  return (
    <Link
      to={recent ? saunaPath(sauna) : `/city/${sauna.city_slug}`}
      state={recent ? undefined : { selectedSaunaId: sauna.id }}
      onClick={trackSelection}
      onAuxClick={event => { if (event.button === 1) trackSelection(); }}
      className="flex-shrink-0 w-[64vw] sm:w-[40vw] md:w-[280px] lg:w-[280px] snap-start group hover:no-underline"
    >
      <div className="relative w-full aspect-[8/5] md:aspect-[3/2] rounded-none overflow-hidden bg-light-border mb-3 md:mb-4">
        {primaryPhoto ? (
          <SaunaImage
            src={primaryPhoto}
            sizes="(max-width: 639px) 64vw, (max-width: 767px) 40vw, 280px"
            alt={sauna.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-warm-gray text-sm">
            No photo
          </div>
        )}
        <PhotoCredit src={primaryPhoto} overlay />
      </div>

      <div className="space-y-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="listing-title text-base line-clamp-2">
            {sauna.name}
          </h3>
          {sauna.rating != null && (
            <div className="flex items-center gap-1 flex-shrink-0 text-sm leading-6">
              <span className="text-accent-blue">★</span>
              <span className="font-medium">{sauna.rating}</span>
              {reviewCount != null && (
                <span className="text-warm-gray ml-0.5">
                  ({reviewCount.toLocaleString('en-US')})
                </span>
              )}
            </div>
          )}
        </div>

        {subtitle && (
          <p className="text-sm leading-6 text-warm-gray truncate">
            {subtitle}
          </p>
        )}
        {sauna.opening_notice && <p className="text-sm text-charcoal">{sauna.opening_notice}</p>}

      </div>
    </Link>
  );
}
