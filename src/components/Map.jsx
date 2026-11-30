import AccessDetails from './AccessDetails';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { APIProvider, Map, AdvancedMarker, InfoWindow, useMap } from '@vis.gl/react-google-maps';
import PhotoCarousel from './PhotoCarousel';
import { amenityLabels } from '../lib/amenities';

const MAP_ID = 'sauna_finder_map';

// Browser key — restricted by HTTP referrer + to the Maps JavaScript / Geocoding
// APIs in the Google Cloud Console. Set in .env.local (and Vercel env vars).
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function MapController({ selectedSauna, cityCenter, citySlug }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(cityCenter);
    map.setZoom(citySlug === 'all' ? 4 : citySlug === 'park-city' ? 10 : 12);
  }, [cityCenter, citySlug, map]);

  useEffect(() => {
    if (!map) return;
    if (selectedSauna && selectedSauna.lat != null && selectedSauna.lng != null) {
      map.panTo({ lat: selectedSauna.lat, lng: selectedSauna.lng });
      // Only zoom in if not already zoomed (avoids jarring snap when swiping between saunas)
      if (map.getZoom() < 14) {
        map.setZoom(15);
      }
      // On mobile, offset the center upward so the marker isn't hidden behind the bottom sheet
      if (window.innerWidth < 768) {
        // Positive dy shifts the map down, moving the marker up on screen
        // Use ~30% of viewport height to clear the bottom sheet
        const offsetY = Math.round(window.innerHeight * 0.15);
        map.panBy(0, offsetY);
      }
    } else if (citySlug === 'all') {
      map.panTo(cityCenter);
      map.setZoom(4);
    }
  }, [selectedSauna, map, citySlug, cityCenter]);

  return null;
}

function SaunaMarker({ sauna, isSelected, onClick, disableInfoWindow }) {
  const handleClick = useCallback(() => {
    onClick(sauna);
  }, [onClick, sauna]);

  if (sauna.lat == null || sauna.lng == null) return null;

  return (
    <>
      <AdvancedMarker
        position={{ lat: sauna.lat, lng: sauna.lng }}
        onClick={handleClick}
      >
        <div className={`w-4 h-4 rounded-full border-2 border-white transition-all ${
          isSelected ? 'bg-accent-blue scale-125' : 'bg-accent-blue hover:scale-110'
        }`} />
      </AdvancedMarker>

      {isSelected && !disableInfoWindow && (
        <InfoWindow
          position={{ lat: sauna.lat, lng: sauna.lng }}
          onCloseClick={() => onClick(null)}
          headerDisabled
        >
          <div className="min-w-[280px] overflow-hidden">
            {(sauna.photos || sauna.photo_url) && (
              <div className="relative">
                <PhotoCarousel
                  photos={sauna.photos || (sauna.photo_url ? [sauna.photo_url] : [])}
                  alt={sauna.name}
                  hideCounter
                />
                <button
                  onClick={() => onClick(null)}
                  className="absolute top-2 right-2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 text-white text-sm hover:bg-black/60 transition-colors"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            )}
            <div className="px-0 py-4 font-sans">
              <h3 className="text-base font-medium mb-1.5 text-charcoal">
                {sauna.name}
              </h3>
              {sauna.types && sauna.types.length > 0 && (
                <p className="text-xs text-warm-gray mb-2 capitalize font-sans">
                  {sauna.types.join(', ')}
                </p>
              )}
              <AccessDetails sauna={sauna} />
              {sauna.rating != null && (
                <div className="flex items-center gap-1.5 mb-2 text-[13px] font-sans">
                  <span className="text-accent-blue">★</span>
                  <span className="font-medium">{sauna.rating}</span>
                  {sauna.ratingCount != null && (
                    <span className="text-warm-gray text-xs">
                      ({sauna.ratingCount.toLocaleString()})
                    </span>
                  )}
                </div>
              )}
              {sauna.amenities && sauna.amenities.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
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
              <div className="flex gap-2 font-sans">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sauna.name + ' ' + sauna.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-button ui-button-primary flex-1"
                >
                  View on Maps
                </a>
                {sauna.website_url && (
                  <a
                    href={sauna.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-button flex-1"
                  >
                    View Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

const CITY_CENTERS = {
  nyc: { lat: 40.68, lng: -73.97 },
  sf: { lat: 37.77, lng: -122.42 },
  chicago: { lat: 41.88, lng: -87.63 },
  seattle: { lat: 47.61, lng: -122.33 },
  la: { lat: 34.052, lng: -118.291 },
  'san-diego': { lat: 32.83, lng: -117.15 },
  minneapolis: { lat: 44.963, lng: -93.272 },
  portland: { lat: 45.523, lng: -122.676 },
  denver: { lat: 39.7392, lng: -104.9903 },
  'park-city': { lat: 40.7, lng: -111.68 },
  austin: { lat: 30.2672, lng: -97.7431 },
  houston: { lat: 29.7604, lng: -95.3698 },
  'detroit': { lat: 42.365, lng: -83.04 },
  'grand-marais': { lat: 47.75125, lng: -90.33004 },
  'durham': { lat: 36.00401, lng: -78.89959 },
  'greenville': { lat: 34.85468, lng: -82.40934 },
  vancouver: { lat: 49.2827, lng: -123.1207 },
  toronto: { lat: 43.6532, lng: -79.3832 },
  all: { lat: 39.5, lng: -98.35 },
};

const CITY_LABELS = {
  nyc: 'NYC',
  sf: 'SF',
  chicago: 'Chicago',
  seattle: 'Seattle',
  la: 'LA',
  'san-diego': 'San Diego',
  minneapolis: 'Minneapolis',
  portland: 'Portland',
  denver: 'Denver',
  'park-city': 'Park City & Salt Lake City',
  austin: 'Austin',
  houston: 'Houston',
  'detroit': 'Detroit',
  'grand-marais': 'Grand Marais',
  'durham': 'Durham',
  'greenville': 'Greenville',
  vancouver: 'Vancouver',
  toronto: 'Toronto',
};

function CityMarker({ citySlug, center, count, label, onClick }) {
  return (
    <AdvancedMarker
      position={center}
      onClick={() => onClick(citySlug)}
    >
      <div className="flex flex-col items-center cursor-pointer group">
        <div className="w-10 h-10 rounded-full bg-accent-blue text-white flex items-center justify-center text-sm font-bold border-2 border-white shadow-lg group-hover:scale-110 transition-transform">
          {count}
        </div>
        <span className="mt-1 text-xs font-medium text-charcoal bg-white/90 px-2 py-0.5 rounded shadow-sm">
          {label}
        </span>
      </div>
    </AdvancedMarker>
  );
}

export default function SaunaMap({ saunas, selectedSauna, onSaunaSelect, citySlug, disableInfoWindow = false, onCityClick }) {
  const center = CITY_CENTERS[citySlug] || CITY_CENTERS.nyc;
  const [defaultZoom] = useState(citySlug === 'all' ? 4 : citySlug === 'park-city' ? 10 : 12);

  const cityCounts = useMemo(() => {
    if (citySlug !== 'all') return null;
    const counts = {};
    saunas.forEach(s => {
      const slug = s.city_slug;
      if (slug && slug !== 'all') {
        counts[slug] = (counts[slug] || 0) + 1;
      }
    });
    return counts;
  }, [saunas, citySlug]);

  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-cream">
        <div className="text-center max-w-md px-8">
          <h3 className="text-xl font-serif mb-3">Google Maps API Key Required</h3>
          <p className="text-sm text-warm-gray mb-4">
            To display the map, set <code className="text-xs">VITE_GOOGLE_MAPS_API_KEY</code> in:
          </p>
          <code className="block bg-white px-4 py-2 rounded text-xs text-left border border-light-border mb-4">
            .env.local
          </code>
          <p className="text-xs text-warm-gray">
            See <code className="text-xs">.env.example</code>. Get your API key at <a href="https://console.cloud.google.com/google/maps-apis" className="text-accent-blue" target="_blank" rel="noopener noreferrer">Google Cloud Console</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <Map
        mapId={MAP_ID}
        defaultCenter={center}
        defaultZoom={defaultZoom}
        disableDefaultUI={false}
        zoomControl={true}
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        gestureHandling="greedy"
        onClick={() => onSaunaSelect(null)}
      >
        <MapController selectedSauna={selectedSauna} cityCenter={center} citySlug={citySlug} />
        {citySlug === 'all' && cityCounts && !selectedSauna ? (
          Object.entries(cityCounts).map(([slug, count]) => (
            CITY_CENTERS[slug] && (
              <CityMarker
                key={slug}
                citySlug={slug}
                center={CITY_CENTERS[slug]}
                count={count}
                label={CITY_LABELS[slug] || slug}
                onClick={onCityClick || (() => {})}
              />
            )
          ))
        ) : (
          saunas.map(sauna => (
            <SaunaMarker
              key={sauna.id}
              sauna={sauna}
              isSelected={selectedSauna?.id === sauna.id}
              onClick={onSaunaSelect}
              disableInfoWindow={disableInfoWindow}
            />
          ))
        )}
      </Map>
    </APIProvider>
  );
}
