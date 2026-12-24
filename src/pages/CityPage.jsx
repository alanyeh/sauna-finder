import { hasSingleVisitPrices } from '../lib/singleVisits.js';
import { isMobileSauna } from '../lib/saunaQuality';
import { formatPriceRange } from '../lib/pricing';
import { sharingPhoto } from '../lib/saunaImages';
import { amenityDescriptions } from '../lib/amenities';
import BrowseCities from '../components/BrowseCities';
import KommaFooter from '../components/KommaFooter';
import { useState, useEffect, useMemo, useRef, useCallback, lazy, Suspense } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import CitySelector from '../components/CitySelector';
import { useSaunaData } from '../contexts/SaunaDataContext';
import { useFilters } from '../hooks/useFilters';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../hooks/useFavorites';
import { isAdmin } from '../lib/admin';
import { getCityFullName } from '../lib/cities';
import SEO from '../components/SEO';
import ClientOnly from '../components/ClientOnly';
import CitySEOContent from '../components/CitySEOContent';
import { getCityContent } from '../lib/cityContent';
import { saunaPath } from '../lib/saunaRoutes';
import { isPilotCity, trackFinderEvent } from '../lib/finderShop';

const Map = lazy(() => import('../components/Map'));
const AuthModal = lazy(() => import('../components/AuthModal'));
const SubmitSaunaModal = lazy(() => import('../components/SubmitSaunaModal'));
const AdminEditModal = lazy(() => import('../components/AdminEditModal'));
const AdminAddSaunaModal = lazy(() => import('../components/AdminAddSaunaModal'));

export default function CityPage() {
  const { citySlug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const resultsScrollRef = useRef(null);
  useEffect(() => {
    const panel = resultsScrollRef.current;
    const resize = () => panel.style.setProperty('--results-height', `${panel.clientHeight}px`);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);
  const measuredGuide = useRef(null);
  useEffect(() => {
    if (measuredGuide.current === citySlug) return;
    measuredGuide.current = citySlug;
    if (isPilotCity(citySlug)) trackFinderEvent('finder_guide_view', { city: citySlug });
  }, [citySlug]);
  const { saunas, refetchSaunas } = useSaunaData();
  const { user } = useAuth();
  const userIsAdmin = isAdmin(user);
  const { favorites, toggleFavorite, isFavorite } = useFavorites(user?.id);

  const [showFilters, setShowFilters] = useState(false);
  const [selectedSauna, setSelectedSauna] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [showMapPreview, setShowMapPreview] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [mobileView, setMobileView] = useState(() => location.state?.mobileView === 'map' ? 'map' : 'list');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [mobileView]);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [editingSauna, setEditingSauna] = useState(null);
  const [showAddSaunaModal, setShowAddSaunaModal] = useState(false);

  const measuredView = useRef(null);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const record = () => {
      const view = media.matches ? 'split' : mobileView;
      const key = `${citySlug}:${view}`;
      if (measuredView.current === key) return;
      measuredView.current = key;
      trackFinderEvent('finder_view', { city: citySlug, view_mode: view });
    };
    record();
    media.addEventListener('change', record);
    return () => media.removeEventListener('change', record);
  }, [citySlug, mobileView]);
  const changeMobileView = view => {
    if (view === mobileView) return;
    trackFinderEvent('finder_view_switch', { city: citySlug, from_view: mobileView, to_view: view });
    if (view === 'map') trackFinderEvent('finder_map_open', { city: citySlug, placement: 'city_toggle' });
    setMobileView(view);
  };

  // Capture initial type filter on mount only (using ref to survive location.state clearing)
  const initialTypesRef = useRef(location.state?.selectedType ? [location.state.selectedType] : []);

  // Validate citySlug — redirect to home if invalid (after data loads)
  useEffect(() => {
    if (saunas.length === 0) return;
    if (citySlug === 'all') return;
    const validSlugs = [...new Set(saunas.map(s => s.city_slug))];
    if (!validSlugs.includes(citySlug)) {
      navigate('/', { replace: true });
    }
  }, [citySlug, saunas, navigate]);

  // Auto-select sauna from homepage navigation and switch to map view
  useEffect(() => {
    const selectedSaunaId = location.state?.selectedSaunaId;
    if (selectedSaunaId && saunas.length > 0) {
      const sauna = saunas.find(s => s.id === selectedSaunaId);
      if (sauna && isMobileSauna(sauna)) {
        navigate(saunaPath(sauna), { replace: true });
        return;
      }
      if (sauna) {
        setSelectedSauna(sauna);
        setShowMapPreview(true);
        // Switch to map view on mobile so the bottom sheet shows
        if (window.innerWidth < 768) {
          setMobileView('map');
        }
      }
    }
    // Clear location state only if we used selectedSaunaId (initialTypes is captured in ref)
    if (selectedSaunaId) {
      window.history.replaceState({}, '');
    }
  }, [location.state?.selectedSaunaId, saunas, navigate]);

  const {
    neighborhood,
    setNeighborhood,
    price,
    setPrice,
    selectedAmenities,
    toggleAmenity,
    selectedTypes,
    toggleType,
    saunaTypes,
    neighborhoods,
    singleVisitOnly,
    setSingleVisitOnly,
    filteredSaunas,
    sortBy,
    setSortBy,
  } = useFilters(saunas, citySlug, initialTypesRef.current);

  // Reset favorites filter on sign-out
  useEffect(() => {
    if (!user) setShowFavoritesOnly(false);
  }, [user]);

  const displayedSaunas = useMemo(() => {
    if (!showFavoritesOnly) return filteredSaunas;
    return filteredSaunas.filter((s) => favorites.includes(s.id));
  }, [filteredSaunas, showFavoritesOnly, favorites]);

  const hoveredSauna = hoveredId && displayedSaunas.find(sauna => String(sauna.id) === hoveredId);
  const clearHover = () => setHoveredId(null);
  const highlightCard = event => {
    setHoveredId(event.target.closest('[data-sauna-id]')?.dataset.saunaId ?? null);
  };

  const activeFilterCount = Number(sortBy !== 'default') + Number(singleVisitOnly) + Number(Boolean(neighborhood)) + Number(Boolean(price)) + selectedAmenities.length + selectedTypes.length + Number(showFavoritesOnly);
  const quickFilters = [
    ['cold_plunge', 'Cold Plunge'], ['dry_sauna', 'Dry Sauna'],
    ['infrared_sauna', 'Infrared'], ['steam_room', 'Steam Room'], ['private', 'Private'], ['pool', 'Pool'],
  ];
  const clearFilters = () => {
    setSortBy('default');
    setNeighborhood(''); setPrice(''); setSingleVisitOnly(false);
    selectedAmenities.forEach(toggleAmenity); selectedTypes.forEach(toggleType);
    setShowFavoritesOnly(false);
  };
  useEffect(() => {
    if (selectedSauna && !displayedSaunas.some(sauna => sauna.id === selectedSauna.id)) setSelectedSauna(null);
  }, [displayedSaunas, selectedSauna]);

  const handleSubmitSauna = () => {
    if (user) {
      setShowSubmitModal(true);
    } else {
      setShowAuthModal(true);
    }
  };

  const handleAddSauna = () => {
    setShowAddSaunaModal(true);
  };

  const handleSaunaSelect = useCallback(sauna => {
    setHoveredId(null);
    setSelectedSauna(sauna);
    setShowMapPreview(Boolean(sauna));
    // On mobile list view, switch to map view when a sauna is tapped
    if (sauna && mobileView === 'list' && window.innerWidth < 768) {
      setMobileView('map');
    }
  }, [mobileView]);

  const handleCityChange = (newSlug) => {
    clearHover();
    setSelectedSauna(null);
    setShowMapPreview(false);
    trackFinderEvent('finder_city_select', { city: newSlug, placement: 'city_page' });
    navigate(`/city/${newSlug}`);
  };

  const cityFullName = getCityFullName(citySlug);
  const editorial = getCityContent(citySlug);
  const cityTitle = editorial.seoTitle || (citySlug === 'nyc' ? 'Saunas in NYC: Prices, Cold Plunges & Bathhouses' : `Saunas in ${cityFullName} — Prices & Maps`);
  const cityDescription = editorial.seoDescription || (citySlug === 'nyc' ? 'Compare NYC saunas and bathhouses by neighborhood, price, cold plunge and private access. Explore photos, maps, admission details and official booking links.' : `Find saunas and bathhouses in ${cityFullName}. Compare neighborhoods, listed prices, cold plunges and access requirements, with maps and official booking links.`);

  const cityJsonLd = useMemo(() => {
    const itemListItems = displayedSaunas.map((sauna, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'LocalBusiness',
        '@id': `https://sauna-finder.kommasauna.com${saunaPath(sauna)}#business`,
        url: `https://sauna-finder.kommasauna.com${saunaPath(sauna)}`,
        name: sauna.name,
        description: sauna.description || `${sauna.types?.[0] || 'Sauna'} in ${cityFullName}`,
        ...(isMobileSauna(sauna) ? { areaServed: sauna.address } : {
          address: { '@type': 'PostalAddress', streetAddress: sauna.address },
        }),
        ...(sauna.lat && sauna.lng && {
          geo: { '@type': 'GeoCoordinates', latitude: sauna.lat, longitude: sauna.lng },
        }),
        ...(sauna.price && { priceRange: formatPriceRange(sauna.price, sauna.city_slug) }),
        ...(sauna.photos?.length > 0 && { image: sharingPhoto(sauna.photos[0]) }),
        ...(sauna.website_url && { sameAs: sauna.website_url }),
      },
    }));

    const itemListNode = {
      '@type': 'ItemList',
      '@id': `https://sauna-finder.kommasauna.com/city/${citySlug}#venues`,
      name: `Saunas in ${cityFullName}`,
      numberOfItems: displayedSaunas.length,
      itemListElement: itemListItems,
    };

    const cityContent = getCityContent(citySlug);
    const faqPageNode = {
      '@type': 'FAQPage',
      mainEntity: cityContent.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    };

    return {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', '@id': `https://sauna-finder.kommasauna.com/city/${citySlug}#page`, url: `https://sauna-finder.kommasauna.com/city/${citySlug}`, name: cityTitle, description: cityDescription, mainEntity: { '@id': `https://sauna-finder.kommasauna.com/city/${citySlug}#venues` } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sauna Finder', item: 'https://sauna-finder.kommasauna.com/' },
          { '@type': 'ListItem', position: 2, name: cityFullName, item: `https://sauna-finder.kommasauna.com/city/${citySlug}` },
        ] }, itemListNode, faqPageNode],
    };
  }, [displayedSaunas, citySlug, cityFullName, cityTitle, cityDescription]);

  return (
    <>
      <SEO
        title={cityTitle}
        description={cityDescription}
        path={`/city/${citySlug}`}
        jsonLd={cityJsonLd}
        image={sharingPhoto(displayedSaunas.find(sauna => sauna.photos?.length)?.photos[0])}
      />
      <h1 className="sr-only">Saunas and Bathhouses in {cityFullName}</h1>

      {/* Mobile lists scroll with the document so the header can leave the viewport.
          Map view and desktop retain their full-viewport panels. */}
      <div className={`city-page city-page--${mobileView} flex flex-col overflow-hidden`}>
        <Header citySlug={citySlug} setCitySlug={handleCityChange} />

        <div className="city-filter-bar relative z-30 shrink-0 flex items-center gap-4 px-4 md:px-6 py-3 border-b border-light-border bg-cream">
          <div className="shrink-0">
            <CitySelector value={citySlug} onChange={handleCityChange} />
          </div>
          <div aria-label="Quick filters" className="min-w-0 flex-1 overflow-x-auto scrollbar-hide">
          <div className="flex w-max mx-auto items-center gap-2">
          <button onClick={() => setShowFilters(true)} aria-expanded={showFilters} className="ui-button shrink-0 !text-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>
            More filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>
          <span aria-hidden="true" className="h-6 border-l border-light-border mx-1" />
          {hasSingleVisitPrices(citySlug) && <button aria-pressed={singleVisitOnly} onClick={() => setSingleVisitOnly(value => !value)} className={`shrink-0 border px-4 py-2 min-h-10 text-sm rounded-sm ${singleVisitOnly ? 'bg-warm-gray text-white border-warm-gray' : 'bg-white text-charcoal border-light-border hover:border-charcoal'}`}>Single visit</button>}
          {quickFilters.map(([value, label]) => <button key={value} title={amenityDescriptions[value]} aria-pressed={selectedAmenities.includes(value)} onClick={() => toggleAmenity(value)} className={`shrink-0 border px-4 py-2 min-h-10 text-sm rounded-sm ${selectedAmenities.includes(value) ? 'bg-warm-gray text-white border-warm-gray' : 'bg-white text-charcoal border-light-border hover:border-charcoal'}`}>{label}</button>)}
          {activeFilterCount > 0 && <button onClick={clearFilters} className="shrink-0 text-sm underline px-2 min-h-10">Clear all</button>}
          </div>
          </div>
        </div>
        <div ref={resultsScrollRef} className="city-results flex flex-col flex-1 min-h-0" onScroll={clearHover}>
          <div className="city-results-browse flex flex-col md:flex-row flex-1 min-h-0">
          <div
            className="city-results-list flex flex-col flex-1 h-full md:h-auto"
            onPointerMove={event => {
              // Scrolling beneath a stationary cursor can fire pointerenter on another card.
              if (isDesktop && event.pointerType === 'mouse' && !event.buttons) highlightCard(event);
            }}
            onPointerLeave={clearHover}
            onFocus={event => {
              if (isDesktop && event.target.matches(':focus-visible')) highlightCard(event);
            }}
            onBlur={clearHover}
          >
            <Sidebar
              desktopScrollRef={resultsScrollRef}
              showFilters={showFilters}
              setShowFilters={setShowFilters}
              neighborhoods={neighborhoods}
              neighborhood={neighborhood}
              setNeighborhood={setNeighborhood}
              singleVisitOnly={singleVisitOnly}
              setSingleVisitOnly={setSingleVisitOnly}
              price={price}
              setPrice={setPrice}
              selectedAmenities={selectedAmenities}
              toggleAmenity={toggleAmenity}
              saunaTypes={saunaTypes}
              selectedTypes={selectedTypes}
              toggleType={toggleType}
              filteredSaunas={displayedSaunas}
              selectedSauna={selectedSauna}
              onSaunaSelect={handleSaunaSelect}
              user={user}
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
              showFavoritesOnly={showFavoritesOnly}
              setShowFavoritesOnly={setShowFavoritesOnly}
              mobileView={mobileView}
              setMobileView={changeMobileView}
              sortBy={sortBy}
              setSortBy={setSortBy}
              citySlug={citySlug}
              setCitySlug={handleCityChange}
              onSubmitSauna={handleSubmitSauna}
              isAdmin={userIsAdmin}
              onEditSauna={setEditingSauna}
              onAddSauna={handleAddSauna}
            >
              {/* SEO content: unique prose + FAQ + product callout. Lives at the
                  end of the list scroll so users reach it naturally and the map
                  pane never forces document scrolling. */}
              <CitySEOContent citySlug={citySlug} saunas={saunas} />

              {!isDesktop && <div className="city-wide-footer"><BrowseCities /><KommaFooter /></div>}
            </Sidebar>
          </div>

          <div className="city-results-map hidden md:flex flex-1">
            {isDesktop && (
            <ClientOnly>
              <Suspense fallback={<p role="status">Loading map…</p>}>
              <Map
                saunas={displayedSaunas}
                hoveredSauna={hoveredSauna}
                selectedSauna={selectedSauna}
                showPreview={showMapPreview}
                onSaunaSelect={handleSaunaSelect}
                citySlug={citySlug}
                onCityClick={handleCityChange}
              />
              </Suspense>
            </ClientOnly>
            )}
          </div>
          </div>
          {isDesktop && <div className="city-wide-footer"><BrowseCities /><KommaFooter /></div>}
        </div>
      </div>

      <Suspense fallback={<p role="status" className="fixed bottom-4 right-4 bg-white p-4">Loading…</p>}>
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}

      {showSubmitModal && (
        <SubmitSaunaModal
          onClose={() => setShowSubmitModal(false)}
          citySlug={citySlug}
          onSaunaAdded={refetchSaunas}
        />
      )}

      {editingSauna && (
        <AdminEditModal
          sauna={editingSauna}
          onClose={() => setEditingSauna(null)}
          onSaunaUpdated={refetchSaunas}
        />
      )}

      {showAddSaunaModal && (
        <AdminAddSaunaModal
          onClose={() => setShowAddSaunaModal(false)}
          onSaunaAdded={refetchSaunas}
        />
      )}
      </Suspense>
    </>
  );
}
