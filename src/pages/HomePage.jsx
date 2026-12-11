import NearbySaunas from '../components/NearbySaunas';
import { LOCAL_GUIDES, guidePath } from '../lib/localGuides';
import CitySelector from '../components/CitySelector';
import { trackFinderEvent } from '../lib/finderShop';
import { useDragScroll } from '../hooks/useDragScroll';
import CategoryIcon from '../components/CategoryIcon';
import KommaNav from '../components/KommaNav';
import KommaFooter from '../components/KommaFooter';
import { useMemo, useRef, useState, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSaunaData } from '../contexts/SaunaDataContext';
import { getCityFullName, findClosestCity, COUNTRY_GROUPS } from '../lib/cities';
import { useGeolocation } from '../hooks/useGeolocation';
import HomeSaunaCard from '../components/HomeSaunaCard';
import CarouselArrowButton from '../components/CarouselArrowButton';
import SEO from '../components/SEO';
import { availableCategories, CATEGORY_DESCRIPTIONS } from '../lib/saunaQuality';
import { orderHomeCities } from '../lib/homeCityOrder';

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

function CityCarousel({ saunas, citySlug }) {
  const dragScroll = useDragScroll();
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateArrows();
  }, [saunas, updateArrows]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 296; // 280px card + 16px gap
    el.scrollBy({ left: direction * cardWidth * 2, behavior: 'smooth' });
  };

  return (
    <div className="relative group/carousel">
      {/* Arrows — hidden on touch devices via hidden md:flex */}
      {canScrollLeft && (
        <CarouselArrowButton direction="left" onClick={() => scroll(-1)} className="absolute left-2 top-[30%] -translate-y-1/2" aria-label="Scroll left" />
      )}

      <div
        ref={scrollRef}
        {...dragScroll}
        onScroll={updateArrows}
        className="drag-scroll flex gap-4 overflow-x-auto pb-2 snap-x snap-proximity scrollbar-hide"
      >
        {saunas.map(sauna => (
          <HomeSaunaCard key={sauna.id} sauna={sauna} citySlug={citySlug} />
        ))}
      </div>

      {canScrollRight && (
        <CarouselArrowButton direction="right" onClick={() => scroll(1)} className="absolute right-2 top-[30%] -translate-y-1/2" aria-label="Scroll right" />
      )}
    </div>
  );
}

export default function HomePage() {
  const { saunas, loading } = useSaunaData();
  const location = useGeolocation();
  const { lat, lng } = location;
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
        fullName: getCityFullName(slug),
        // The city page has the full list; keep homepage DOM/image work bounded.
        saunas: items.sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 12),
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
      <NearbySaunas saunas={saunas} location={location} />
      <nav className="site-content-gutter pb-8 flex flex-wrap gap-x-6 gap-y-3" aria-label="Local sauna guides">{LOCAL_GUIDES.map(guide => <Link className="text-sm underline" key={guide.slug} to={guidePath(guide)}>{guide.title}</Link>)}</nav>

      {/* City sections */}
      {citySections.map(city => (
        <section key={city.slug} className="site-content-gutter page-section">
          <div className="section-heading-row">
            <Link
              to={`/city/${city.slug}`}
              className="group flex items-center gap-2 min-w-0"
            >
              <h2 className="section-heading">
                Popular Saunas in {city.fullName}
              </h2>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 md:h-6 md:w-6 shrink-0 -translate-y-[2px] text-charcoal">
                <path d="m9 5 7 7-7 7" />
              </svg>
            </Link>
            <span className="text-sm text-warm-gray hidden sm:block flex-shrink-0">
              {city.totalCount} Sauna{city.totalCount !== 1 ? 's' : ''}
            </span>
          </div>

          <CityCarousel saunas={city.saunas} citySlug={city.slug} />
        </section>
      ))}

      <nav aria-labelledby="browse-cities-heading" className="site-content-gutter page-section border-t border-light-border pt-8">
        <h2 id="browse-cities-heading" className="section-heading mb-6">Browse all cities</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {COUNTRY_GROUPS.map(country => (
            <div key={country.code}>
              <h3 className="font-sans text-sm font-semibold mb-3">{country.name}</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-3">
                {country.cities.map(city => (
                  <li key={city.slug}><Link to={`/city/${city.slug}`} className="font-sans text-sm text-warm-gray hover:text-charcoal hover:underline">{city.fullName}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <KommaFooter />
    </div>
  );
}
