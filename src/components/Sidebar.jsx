import CitySelector from './CitySelector';
import { ACCOUNT_FEATURES_ENABLED } from '../lib/features';
import { useState, useEffect, lazy, Suspense } from 'react';
import Filters from './Filters';
import SaunaList from './SaunaList';
import BottomSheet from './BottomSheet';

const Map = lazy(() => import('./Map'));

export default function Sidebar({
  neighborhoods,
  neighborhood,
  setNeighborhood,
  price,
  setPrice,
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
}) {
  const [showFilters, setShowFilters] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobile(query.matches);
    updateViewport();
    query.addEventListener('change', updateViewport);
    return () => query.removeEventListener('change', updateViewport);
  }, []);
  const activeFilterCount = Number(Boolean(neighborhood)) + Number(Boolean(price))
    + selectedAmenities.length + selectedTypes.length + Number(Boolean(showFavoritesOnly));
  const clearActiveFilters = () => {
    setNeighborhood('');
    setPrice('');
    selectedAmenities.forEach(toggleAmenity);
    selectedTypes.forEach(toggleType);
    setShowFavoritesOnly(false);
  };

  return (
    <div className="w-full md:w-[420px] border-r border-light-border flex flex-col h-full overflow-hidden z-10 relative">
      {/* Sauna count and controls */}
      <div className="sticky top-0 z-20 px-4 md:px-7 py-3 md:py-4 border-b border-light-border bg-cream flex flex-wrap items-center justify-between gap-2 md:gap-4">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <CitySelector value={citySlug} onChange={setCitySlug} />
          <span className="text-[12px] md:text-[13px] text-warm-gray truncate">{filteredSaunas.length} Sauna{filteredSaunas.length !== 1 ? 's' : ''}</span>
        </div>
        <div className="flex gap-1 md:gap-2 flex-shrink-0">
          {ACCOUNT_FEATURES_ENABLED && <button
            onClick={isAdmin ? onAddSauna : onSubmitSauna}
            className="ui-button hidden md:inline-flex px-3"
            title="Add a sauna"
          >
            + Add Sauna
          </button>}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`ui-button px-3 ${
              showFilters || activeFilterCount > 0
                ? 'bg-charcoal text-white'
                : 'bg-white text-charcoal'
            }`}
            aria-expanded={showFilters}
            aria-label={activeFilterCount ? `Filters, ${activeFilterCount} active` : 'Filters'}
            title="Toggle filters"
          >
            Filter
            {activeFilterCount > 0 && <span aria-hidden="true" className="ml-1 inline-flex min-w-5 h-5 items-center justify-center rounded-full bg-white text-charcoal text-[11px] px-1">{activeFilterCount}</span>}
          </button>
          <button
            onClick={() => setMobileView('list')}
            className={`min-h-11 min-w-11 inline-flex items-center justify-center rounded-sm transition-colors md:hidden ${
              mobileView === 'list'
                ? 'bg-charcoal text-white'
                : 'text-charcoal hover:bg-charcoal hover:text-white'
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
                ? 'bg-charcoal text-white'
                : 'text-charcoal hover:bg-charcoal hover:text-white'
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

      {activeFilterCount > 0 && <div className="flex items-center justify-between gap-3 px-4 md:px-7 py-2 border-b border-light-border bg-cream">
        <p role="status" className="text-xs text-warm-gray">{activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''} active</p>
        <button onClick={clearActiveFilters} className="min-h-11 text-sm underline underline-offset-4 hover:text-accent-blue">Clear filters</button>
      </div>}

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
