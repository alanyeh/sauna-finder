import { ACCESS_LABELS, isMobileSauna } from '../lib/saunaQuality';
import { saunaPath } from '../lib/saunaRoutes';
import { venueEvent } from '../lib/finderAnalytics';
import { Link } from 'react-router-dom';
import { CITY_CONFIG } from '../lib/cities';
import { cityCamera, selectionForCity } from '../lib/mapCamera';
import { createPortal } from 'react-dom';
import { Component, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import PhotoCarousel from './PhotoCarousel';

const MAP_ID = 'sauna_finder_map';
const VENUE_HOVER_ZOOM = 17;

// Browser key — restricted by HTTP referrer + to the Maps JavaScript / Geocoding
// APIs in the Google Cloud Console. Set in .env.local (and Vercel env vars).
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function MapController({ selectedSauna, hoverPosition, cityCenter, citySlug }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(cityCenter);
    map.setZoom(cityCamera(citySlug).zoom);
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
      map.setZoom(2);
    }
  }, [selectedSauna, map, citySlug, cityCenter]);

  useEffect(() => {
    if (!map || !hoverPosition) return;
    const { lat, lng } = hoverPosition;
    // Let the highlight appear immediately without zooming past cards as the pointer moves.
    const timer = setTimeout(() => {
      if (map.getZoom() < VENUE_HOVER_ZOOM) {
        // Start the zoom at the venue, even if the overview was centered elsewhere.
        map.setCenter({ lat, lng });
        map.setZoom(VENUE_HOVER_ZOOM);
      } else {
        map.panTo({ lat, lng });
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [map, hoverPosition]);

  return null;
}

function MapControls({ expanded, onToggleExpand }) {
  const map = useMap();
  const zoom = delta => {
    if (map) map.setZoom(Math.max(2, Math.min(22, (map.getZoom() ?? 12) + delta)));
  };
  return <div className="sauna-map-controls" onClick={event => event.stopPropagation()}>
    <button type="button" className="sauna-map-expand" aria-label={expanded ? 'Close expanded map' : 'Expand map'} aria-expanded={expanded} onClick={onToggleExpand}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {expanded ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />}
      </svg>
    </button>
    <div className="sauna-map-zoom">
      <button type="button" aria-label="Zoom in" disabled={!map} onClick={() => zoom(1)}>+</button>
      <button type="button" aria-label="Zoom out" disabled={!map} onClick={() => zoom(-1)}>−</button>
    </div>
  </div>;
}

function SaunaMarker({ sauna, highlighted, onClick }) {
  if (sauna.lat == null || sauna.lng == null) return null;
  return (
    <AdvancedMarker
      title={sauna.name}
      anchorLeft="-50%"
      anchorTop="-50%"
      zIndex={highlighted ? 1000 : 1}
      position={{ lat: sauna.lat, lng: sauna.lng }}
      onClick={() => onClick(sauna)}
    >
      <div className={`sauna-map-dot ${highlighted ? 'is-highlighted' : ''}`} />
    </AdvancedMarker>
  );
}

function SaunaPreview({ sauna, onClose }) {
  const map = useMap();
  const maps = useMapsLibrary('maps');
  const [container] = useState(() => document.createElement('div'));
  const { lat, lng } = sauna;

  // Only an explicit selection or dismissal should open or close the native popup.
  useEffect(() => {
    if (!map || !maps) return;
    const popup = new maps.InfoWindow({
      position: { lat, lng },
      content: container,
      maxWidth: 340,
      pixelOffset: new window.google.maps.Size(0, -36),
      headerDisabled: true,
    });
    const listener = popup.addListener('close', onClose);
    popup.open({ map });
    return () => {
      listener.remove();
      popup.close();
    };
  }, [map, maps, lat, lng, container, onClose]);

  const photos = sauna.photos?.length ? sauna.photos : sauna.photo_url ? [sauna.photo_url] : [];
  const reviewCount = sauna.rating_count ?? sauna.ratingCount;
  return createPortal(
    <div className="sauna-map-popup w-[320px] max-w-[calc(100vw-64px)] overflow-hidden font-sans text-charcoal">
      {photos.length > 0 && (
        <div className="relative">
          <PhotoCarousel
            photos={photos}
            alt={sauna.name}
            sizes="(max-width: 383px) calc(100vw - 64px), 320px"
            loading="eager"
          />
          <button
            onClick={onClose}
            className="absolute top-2 right-2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-black/40 text-white text-sm hover:bg-black/60 transition-colors"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      )}
      {!sauna.photos?.length && !sauna.photo_url && <button onClick={onClose} aria-label="Close" className="float-right m-2 w-7 h-7">✕</button>}
      <div className="p-3 font-sans">
        <div className="flex items-start justify-between gap-3 mb-1">
          <Link to={saunaPath(sauna)} className="min-w-0 text-base font-medium text-charcoal leading-snug hover:underline">{sauna.name}</Link>
          {sauna.rating != null && <span className="shrink-0 text-[13px] whitespace-nowrap"><span className="text-accent-blue">★</span> {sauna.rating}{reviewCount != null && <span className="text-charcoal"> ({reviewCount.toLocaleString()})</span>}</span>}
        </div>
        {sauna.types?.length > 0 && <p className="text-sm text-charcoal mb-2">{sauna.types.join(', ')}</p>}
        {sauna.opening_notice && <p className="text-sm font-medium mb-2">{sauna.opening_notice}</p>}
        {sauna.access_policy && sauna.access_policy !== 'unknown' && sauna.access_policy !== 'public' && <p className="text-xs text-charcoal mb-2">{ACCESS_LABELS[sauna.access_policy]}</p>}
        {sauna.address && <p className="font-sans text-xs leading-5 text-charcoal mt-2">{sauna.address}</p>}
      </div>
    </div>,
    container
  );
}

const CITY_CENTERS = Object.fromEntries(Object.entries(CITY_CONFIG).map(([slug, city]) => [slug, city.center]));
const CITY_LABELS = Object.fromEntries(Object.entries(CITY_CONFIG).map(([slug, city]) => [slug, city.fullName]));

function CityMarker({ citySlug, center, count, label, highlighted, onClick }) {
  return (
    <AdvancedMarker
      position={center}
      zIndex={highlighted ? 1000 : 1}
      onClick={() => onClick(citySlug)}
    >
      <div className="flex flex-col items-center cursor-pointer group">
        <div className={`w-10 h-10 rounded-full text-white flex items-center justify-center text-sm font-bold border-2 border-white shadow-lg transition-transform ${highlighted ? 'scale-125 bg-[#007bb8] ring-4 ring-accent-blue/25' : 'bg-accent-blue group-hover:scale-110'}`}>
          {count}
        </div>
        <span className="mt-1 text-xs font-medium text-charcoal bg-white/90 px-2 py-0.5 rounded shadow-sm">
          {label}
        </span>
      </div>
    </AdvancedMarker>
  );
}

class MapErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <div className="w-full h-full flex items-center justify-center bg-cream p-6 text-center" role="status">
        <p>The map couldn’t load. You can still browse saunas in list view.</p>
      </div>;
    }
    return this.props.children;
  }
}

export default function SaunaMap(props) {
  return <MapErrorBoundary key={props.citySlug}><SaunaMapContent {...props} /></MapErrorBoundary>;
}

function SaunaMapContent({ saunas, selectedSauna: requestedSelection, hoveredSauna, onSaunaSelect, citySlug, disableInfoWindow = false, showPreview = true, onCityClick }) {
  const closePreview = useCallback(() => onSaunaSelect(null), [onSaunaSelect]);
  const selectedSauna = selectionForCity(requestedSelection, citySlug);
  const [showVenueDots, setShowVenueDots] = useState(false);
  const showCities = citySlug === 'all' && !selectedSauna && !showVenueDots;
  const hoveredPin = hoveredSauna?.lat != null && hoveredSauna.lng != null ? hoveredSauna : null;
  const highlightedId = hoveredPin?.id ?? selectedSauna?.id;
  const dialogRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const toggleExpand = () => {
    if (dialogRef.current.open) {
      dialogRef.current.close();
      setExpanded(false);
    }
    else {
      dialogRef.current.showModal();
      setExpanded(true);
    }
  };
  const center = CITY_CENTERS[citySlug] || CITY_CENTERS.nyc;
  const defaultZoom = cityCamera(citySlug).zoom;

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

  if (citySlug !== 'all' && saunas.length > 0 && saunas.every(isMobileSauna)) {
    return (
      <section className="flex h-full w-full items-center justify-center bg-cream p-6 text-center">
        <div className="max-w-sm">
          <h2 className="section-heading">Mobile saunas in {CITY_LABELS[citySlug]}</h2>
          <p className="my-3 text-sm text-warm-gray">Locations vary by booking or event. Check with the operator for the address.</p>
          {saunas.map(sauna => <Link className="block py-2 underline" key={sauna.id} to={saunaPath(sauna)}>{sauna.name}</Link>)}
        </div>
      </section>
    );
  }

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
    <dialog ref={dialogRef} className="sauna-map-frame" role={expanded ? 'dialog' : 'region'} aria-modal={expanded || undefined} aria-label="Sauna map" onCancel={() => setExpanded(false)} onClose={() => setExpanded(false)}>
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} version="quarterly">
      <Map
        mapId={MAP_ID}
        defaultCenter={center}
        defaultZoom={defaultZoom}
        disableDefaultUI={false}
        zoomControl={false}
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        gestureHandling="greedy"
        onZoomChanged={citySlug === 'all' ? event => setShowVenueDots(event.detail.zoom >= 10) : undefined}
        onClick={() => onSaunaSelect(null)}
      >
        <MapController selectedSauna={selectedSauna} hoverPosition={selectedSauna ? null : hoveredPin} cityCenter={center} citySlug={citySlug} />
        {showCities ? (
          Object.entries(cityCounts).map(([slug, count]) => (
            CITY_CENTERS[slug] && (
              <CityMarker
                key={slug}
                citySlug={slug}
                center={CITY_CENTERS[slug]}
                count={count}
                label={CITY_LABELS[slug] || slug}
                highlighted={hoveredSauna?.city_slug === slug}
                onClick={onCityClick || (() => {})}
              />
            )
          ))
        ) : (
          saunas.map(sauna => (
            <SaunaMarker
              key={sauna.id}
              sauna={sauna}
              highlighted={highlightedId === sauna.id}
              onClick={sauna => {
                if (sauna) venueEvent('finder_venue_select', sauna, 'map_pin');
                onSaunaSelect(sauna);
              }}
            />
          ))
        )}
        {selectedSauna?.lat != null && selectedSauna.lng != null && showPreview && !disableInfoWindow && (
          <SaunaPreview key={selectedSauna.id} sauna={selectedSauna} onClose={closePreview} />
        )}
      </Map>
      <MapControls expanded={expanded} onToggleExpand={toggleExpand} />
    </APIProvider>
    </dialog>
  );
}
