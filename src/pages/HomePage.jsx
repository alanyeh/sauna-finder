import BrowseCities from '../components/BrowseCities';
import CitySelector from '../components/CitySelector';
import { trackFinderEvent } from '../lib/finderShop';
import { useDragScroll } from '../hooks/useDragScroll';
import CategoryIcon from '../components/CategoryIcon';
import KommaNav from '../components/KommaNav';
import KommaFooter from '../components/KommaFooter';
import { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSaunaData } from '../contexts/SaunaDataContext';
import { getCityFullName, findClosestCity } from '../lib/cities';
import { useGeolocation } from '../hooks/useGeolocation';
import HomeSaunaCard from '../components/HomeSaunaCard';
import CarouselArrowButton from '../components/CarouselArrowButton';
import SEO from '../components/SEO';
import { availableCategories, CATEGORY_DESCRIPTIONS } from '../lib/saunaQuality';
import { orderHomeCities } from '../lib/homeCityOrder';
import { newNycSaunas, recentlyAdded } from '../lib/recentlyAdded';

function CategoryGrid({ lat, lng, saunas }) {
  const navigate = useNavigate();
  const dragScroll = useDragScroll();
  const closestCitySlug = Number.isFinite(lat) && Number.isFinite(lng) ? findClosestCity(lat, lng) : null;
  const closestCityName = closestCitySlug ? getCityFullName(closestCitySlug) : null;
  const targetCity = closestCitySlug || 'all';
  const categories = availableCategories(targetCity === 'all'
    ? saunas : saunas.filter(sauna => (sauna.city_slug || 'nyc') === targetCity));
  const headingText = closestCityName ? `Saunas near you in ${closestCityName}` : 'Find saunas near you';

  return (
    <section className="site-content-gutter category-section" aria-labelledby="category-heading">
      <div className="category-heading-row">
        <div className="min-w-0">
          <h1 id="category-heading" className="section-heading text-[30px] md:text-[36px]">{headingText}</h1>
        </div>
        <Link onClick={() => trackFinderEvent('finder_map_open', { city: targetCity, placement: 'homepage' })} to={`/city/${targetCity}`} state={{ mobileView: 'map' }} className="ui-button category-map-button shrink-0 whitespace-nowrap">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15" />
          </svg>
          View map
        </Link>
      </div>
      <div className="relative z-20 flex flex-wrap items-center gap-3 mb-6">
        <span className="text-sm text-warm-gray">Choose your city</span>
        <CitySelector value={targetCity} onChange={city => {
          trackFinderEvent('finder_city_select', { city, placement: 'homepage' });
          navigate(`/city/${city}`);
        }} />
      </div>
      <div {...dragScroll} className="category-strip drag-scroll" role="group" aria-label="Sauna categories">
        {categories.map(type => (
          <button
            key={type}
            title={CATEGORY_DESCRIPTIONS[type]}
            onClick={() => navigate(`/city/${targetCity}`, { state: { selectedType: type } })}
            className="category-tile group"
          >
            <CategoryIcon type={type} className="category-icon text-charcoal transition-transform duration-200 ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none" />
            <span className="text-sm text-charcoal whitespace-nowrap">{type}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

const CITIES_PER_PAGE = 4;
const CARDS_PER_CITY = 8;

function SaunaCarousel({ saunas, recent = false, children }) {
  const dragScroll = useDragScroll();
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateArrows();
    const observer = new ResizeObserver(updateArrows);
    observer.observe(scrollRef.current);
    return () => observer.disconnect();
  }, [saunas, updateArrows]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el || el.children.length < 2) return;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    if (step) el.scrollBy({ left: direction * step * (el.clientWidth >= step * 2 ? 2 : 1), behavior: 'smooth' });
  };

  return (
    <>
      <div className="site-content-gutter section-heading-row flex-nowrap">
        {children}
        {(canScrollLeft || canScrollRight) && (
          <div className="flex shrink-0 gap-1">
            <CarouselArrowButton direction="left" variant="header" disabled={!canScrollLeft} onClick={() => scroll(-1)} aria-label="Scroll left" />
            <CarouselArrowButton direction="right" variant="header" disabled={!canScrollRight} onClick={() => scroll(1)} aria-label="Scroll right" />
          </div>
        )}
      </div>
      <div
        ref={scrollRef}
        {...dragScroll}
        onScroll={updateArrows}
        className="site-content-gutter drag-scroll flex gap-4 overflow-x-auto pb-2 snap-x snap-proximity scroll-ps-[max(2.5rem,var(--site-gutter))] scrollbar-hide"
      >
        {saunas.map(sauna => (
          <HomeSaunaCard key={sauna.id} sauna={sauna} recent={recent} />
        ))}
      </div>
    </>
  );
}

export default function HomePage() {
  const { saunas, loading } = useSaunaData();
  const location = useGeolocation();
  const { lat, lng } = location;
  const [visibleCities, setVisibleCities] = useState(CITIES_PER_PAGE);
  const recentSaunas = useMemo(() => recentlyAdded(saunas), [saunas]);
  const citySections = useMemo(() => {
    const grouped = {};
    saunas.forEach(s => {
      const slug = s.city_slug || 'nyc';
      if (!grouped[slug]) grouped[slug] = [];
      grouped[slug].push(s);
    });

    return orderHomeCities(Object.entries(grouped)
      // Keep sparse cities discoverable through the map and city selector.
      .filter(([, items]) => items.length >= 3)
      .map(([slug, items]) => ({
        slug,
        heading: slug === 'nyc' ? 'New Saunas in NYC' : `Popular Saunas in ${getCityFullName(slug)}`,
        // The city page has the full list; keep homepage DOM/image work bounded.
        saunas: slug === 'nyc'
          ? newNycSaunas(items, CARDS_PER_CITY)
          : items.sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, CARDS_PER_CITY),
        totalCount: items.length,
      })), { lat, lng });
  }, [saunas, lat, lng]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-warm-gray text-sm">Loading saunas...</p>
      </div>
    );
  }

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'KOMMA Sauna Finder',
    url: 'https://sauna-finder.kommasauna.com',
    description: 'Find the best saunas and bathhouses across cities in the US, Canada and UK.',
  };

  return (
    <div className="min-h-screen bg-cream">
      <SEO
        title="Find Saunas Near You — Prices, Maps & Day Passes"
        description="Find saunas near you. Compare neighborhoods, listed prices, day passes, cold plunges and access rules, with maps and official booking links."
        path="/"
        jsonLd={websiteJsonLd}
      />
      <div className="sticky top-0 z-30"><KommaNav /></div>

      {/* Category grid */}
      <CategoryGrid lat={lat} lng={lng} saunas={saunas} />

      {recentSaunas.length > 0 && (
        <section className="page-section" aria-labelledby="recently-added-heading">
          <SaunaCarousel saunas={recentSaunas} recent>
            <h2 id="recently-added-heading" className="section-heading">Recently added</h2>
          </SaunaCarousel>
        </section>
      )}

      {/* City sections */}
      {citySections.slice(0, visibleCities).map(city => (
        <section key={city.slug} className="page-section" aria-labelledby={`city-${city.slug}-heading`}>
          <SaunaCarousel saunas={city.saunas}>
            <Link
              to={`/city/${city.slug}`}
              className="min-w-0"
            >
              <h2 id={`city-${city.slug}-heading`} className="section-heading text-balance">
                {city.heading}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="ml-1 inline-block size-5 -translate-y-0.5 md:size-6">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </h2>
            </Link>
            <span className="ml-auto text-sm text-warm-gray hidden sm:block flex-shrink-0">
              {city.totalCount} Sauna{city.totalCount !== 1 ? 's' : ''}
            </span>
          </SaunaCarousel>
        </section>
      ))}

      {visibleCities < citySections.length && (
        <div className="flex justify-center pt-2 pb-8">
          <button
            type="button"
            className="ui-button"
            onClick={() => setVisibleCities(count => count + CITIES_PER_PAGE)}
          >
            Show more cities
          </button>
        </div>
      )}

      <BrowseCities />

      <KommaFooter />
    </div>
  );
}
