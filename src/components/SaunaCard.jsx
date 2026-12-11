import { formatCheckedDate } from '../lib/localSearch';
import { venueActionProps } from '../lib/finderAnalytics';
import { formatPrice, formatPriceRange } from '../lib/pricing';
import AccessDetails from './AccessDetails';
import { Link, useNavigate } from 'react-router-dom';
import { saunaPath } from '../lib/saunaRoutes';
import { amenityLabels } from '../lib/amenities';
import PhotoCarousel from './PhotoCarousel';

export default function SaunaCard({ sauna, isSelected, user, isFavorite, onToggleFavorite, isAdmin, onEdit }) {
  const navigate = useNavigate();
  const path = saunaPath(sauna);
  const openDetails = event => {
    if (event.defaultPrevented || event.target.closest('a, button, input, select, textarea') || window.getSelection()?.toString()) return;
    if (event.metaKey || event.ctrlKey || event.button === 1) {
      window.open(path, '_blank', 'noopener,noreferrer');
    } else {
      navigate(path);
    }
  };
  return (
    <div
      data-sauna-id={sauna.id}
      role="link"
      tabIndex={0}
      aria-label={`View ${sauna.name}`}
      onClick={openDetails}
      onAuxClick={event => { if (event.button === 1) openDetails(event); }}
      onKeyDown={event => {
        if (event.target === event.currentTarget && event.key === 'Enter') {
          event.preventDefault();
          navigate(path);
        }
      }}
      className={`rounded-none border-l-[3px] border-light-border cursor-pointer transition-colors overflow-hidden ${
        isSelected
          ? 'bg-white border-l-accent-blue'
          : 'bg-cream border-l-transparent hover:bg-white'
      }`}
    >
      {(sauna.photos || sauna.photo_url) && (
        <PhotoCarousel
          photos={sauna.photos || (sauna.photo_url ? [sauna.photo_url] : [])}
          alt={sauna.name}
        />
      )}

      <div className="listing-content">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1 basis-[180px] space-y-1">
        <div className="flex items-start justify-between gap-3">
        <h2 className="listing-title">
          <Link to={saunaPath(sauna)} onClick={event => event.stopPropagation()}>{sauna.name}</Link>
        </h2>
        <div className="flex items-center gap-1 flex-shrink-0 ml-2">
          {isAdmin && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="text-warm-gray hover:text-charcoal text-sm leading-none transition-colors"
              aria-label="Edit sauna"
              title="Edit sauna"
            >
              &#9998;
            </button>
          )}
          {user && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite();
              }}
              className={`text-lg leading-none transition-colors ${
                isFavorite ? 'text-accent-blue' : 'text-light-border hover:text-accent-blue'
              }`}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? '♥' : '♡'}
            </button>
          )}
        </div>
      </div>

      {/* Type */}
      <p className="text-sm leading-5 text-warm-gray capitalize">
        {[...(sauna.types || []), ...(sauna.bathingStyles || [])].join(' · ')}
      </p>

      </div>

      {/* Rating and price align with the name and category. */}
      <div className="ml-auto flex shrink-0 flex-col items-end gap-1 text-right">
        {sauna.rating != null && (
          <div className="flex items-center gap-1 text-sm leading-6 whitespace-nowrap">
            <span className="text-accent-blue">★</span>
            <span className="font-medium">{sauna.rating}</span>
            {sauna.ratingCount != null && (
              <span className="text-warm-gray text-sm">
                ({sauna.ratingCount.toLocaleString()})
              </span>
            )}
          </div>
        )}
        {sauna.price && <div className="text-sm leading-5 font-medium text-charcoal">
          {formatPriceRange(sauna.price, sauna.city_slug)}
        </div>}
      </div>

      </div>

      {sauna.neighborhood && <p className="text-sm text-warm-gray">{sauna.neighborhood}</p>}
      {sauna.address && <p className="text-xs text-warm-gray">{sauna.address}</p>}
      {(!sauna.access_policy || sauna.access_policy === 'unknown') && <p className="text-xs text-warm-gray">Confirm public access with the venue.</p>}
      <AccessDetails sauna={sauna} />
      {formatCheckedDate(sauna.access_checked_at) && <p className="text-xs text-warm-gray">Access checked {formatCheckedDate(sauna.access_checked_at)}</p>}

      {/* Pricing */}
      {sauna.pricing_options?.length > 0 && (
      <div className="text-sm leading-5">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-warm-gray">
            {sauna.pricing_options.map((opt, i) => (
              <span key={i}>
                {formatPrice(opt.price, sauna.city_slug, opt.currency)}
                {opt.duration && ` / ${opt.duration}`}
                {opt.description && ` (${opt.description})`}
              </span>
            ))}
          </div>
      </div>
      )}

      {/* Amenities */}
      {sauna.amenities?.length > 0 && (
        <div className="flex flex-wrap gap-2">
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

      {/* Description */}
      {sauna.description && (
        <p className="body-copy text-warm-gray">
          {sauna.description}
        </p>
      )}

      {/* Listing actions */}
      <div className="grid grid-flow-col auto-cols-fr gap-2 pt-1">
        <Link
          to={saunaPath(sauna)}
          onClick={event => event.stopPropagation()}
          className="sauna-card-action sauna-card-action-primary"
          aria-label={`View details for ${sauna.name}`}
        >
          Details
          <svg aria-hidden="true" className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14m-5-5 5 5-5 5" />
          </svg>
        </Link>
        {sauna.website_url && (
          <a
            {...venueActionProps('website', sauna, 'list_card')} href={sauna.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="sauna-card-action"
            aria-label={`Visit ${sauna.name}'s website (opens in a new tab)`}
          >
            Website
            <svg aria-hidden="true" className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        )}
        {sauna.address && (
          <a
            {...venueActionProps('directions', sauna, 'list_card')} href={`https://maps.google.com/?q=${encodeURIComponent(sauna.name + ', ' + sauna.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sauna-card-action"
            aria-label={`Directions to ${sauna.name} on Google Maps (opens in a new tab)`}
          >
            Directions
          </a>
        )}
      </div>
      </div>
    </div>
  );
}
