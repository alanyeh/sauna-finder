import { hasSingleVisitPrices } from '../lib/singleVisits.js';
import { ACCOUNT_FEATURES_ENABLED } from '../lib/features';
import { useState, useEffect, lazy, Suspense } from 'react';
import Filters from './Filters';
import SaunaList from './SaunaList';
import BottomSheet from './BottomSheet';

const Map = lazy(() => import('./Map'));

export default function Sidebar({
  desktopScrollRef,
  neighborhoods,
  neighborhood,
  setNeighborhood,
  price,
  setPrice,
  singleVisitOnly,
  setSingleVisitOnly,
  selectedAmenities,
  toggleAmenity,
  saunaTypes,
  selectedTypes,
  toggleType,
  filteredSaunas,
  selectedSauna,
  onSaunaSelect,
  user,
  toggleFavorite,
  isFavorite,
  showFavoritesOnly,
  setShowFavoritesOnly,
  sortBy,
  setSortBy,
  mobileView,
  setMobileView,
  citySlug,
  setCitySlug,
  onSubmitSauna,
  isAdmin,
  onEditSauna,
  onAddSauna,
  children,
  intro,
  showFilters,
  setShowFilters,
}) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobile(query.matches);
    updateViewport();
    query.addEventListener('change', updateViewport);
    return () => query.removeEventListener('change', updateViewport);
  }, []);

  return (
    <div className="city-sidebar w-full flex flex-col h-full overflow-hidden z-10 relative">
      {/* Sauna count and controls */}
      <div className="sidebar-gutter pt-4 pb-2 bg-cream flex items-center justify-between gap-3">
        <span className="text-left text-base font-normal text-[#333333] whitespace-nowrap">{filteredSaunas.length} Sauna{filteredSaunas.length !== 1 ? 's' : ''}</span>
        <div className="ml-auto flex gap-1 md:gap-2">
          {ACCOUNT_FEATURES_ENABLED && <button
            onClick={isAdmin ? onAddSauna : onSubmitSauna}
            className="ui-button hidden md:inline-flex px-3"
            title="Add a sauna"
          >
            + Add Sauna
          </button>}
          <button
            onClick={() => setMobileView('list')}
            className={`min-h-11 min-w-11 inline-flex items-center justify-center rounded-sm transition-colors md:hidden ${
              mobileView === 'list'
                ? 'bg-warm-gray text-white'
                : 'text-charcoal hover:bg-warm-gray hover:text-white'
            }`}
            aria-pressed={mobileView === 'list'}
            aria-label="List view"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 4h18v2H3V4zm0 7h18v2H3v-2zm0 7h18v2H3v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setMobileView('map')}
            className={`min-h-11 min-w-11 inline-flex items-center justify-center rounded-sm transition-colors md:hidden ${
              mobileView === 'map'
                ? 'bg-warm-gray text-white'
                : 'text-charcoal hover:bg-warm-gray hover:text-white'
            }`}
            aria-pressed={mobileView === 'map'}
            aria-label="Map view"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 30">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 9 10 20 10 20s10-11 10-20c0-5.52-4.48-10-10-10zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Map or List content */}
      {isMobile && mobileView === 'map' ? (
        <div className="flex-1 min-h-0 relative overflow-hidden" style={{ touchAction: 'none' }}>
          <Suspense fallback={<p role="status">Loading map…</p>}>
          <Map
            saunas={filteredSaunas}
            selectedSauna={selectedSauna}
            onSaunaSelect={onSaunaSelect}
            citySlug={citySlug}
            disableInfoWindow={true}
            onCityClick={setCitySlug}
          />
          </Suspense>
          <BottomSheet
            selectedSauna={selectedSauna}
            onClose={() => onSaunaSelect(null)}
            user={user}
            isFavorite={isFavorite?.(selectedSauna?.id)}
            onToggleFavorite={() => toggleFavorite?.(selectedSauna?.id)}
            saunas={filteredSaunas}
            onNavigate={onSaunaSelect}
          />
        </div>
      ) : (
        <SaunaList
          desktopScrollRef={desktopScrollRef}
          intro={intro}
          saunas={filteredSaunas}
          selectedSauna={selectedSauna}
          onSaunaSelect={onSaunaSelect}
          user={user}
          toggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
          isAdmin={isAdmin}
          onEditSauna={onEditSauna}
          citySlug={citySlug}
        >
          {children}
        </SaunaList>
      )}

      {/* Filters Panel */}
      <Filters
        sortByTier={citySlug === 'all'}
        hasVisitPrices={hasSingleVisitPrices(citySlug)}
        singleVisitOnly={singleVisitOnly}
        setSingleVisitOnly={setSingleVisitOnly}
        neighborhoods={neighborhoods}
        neighborhood={neighborhood}
        setNeighborhood={setNeighborhood}
        price={price}
        setPrice={setPrice}
        selectedAmenities={selectedAmenities}
        toggleAmenity={toggleAmenity}
        saunaTypes={saunaTypes}
        selectedTypes={selectedTypes}
        toggleType={toggleType}
        user={user}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
        sortBy={sortBy}
        setSortBy={setSortBy}
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
      />
    </div>
  );
}
