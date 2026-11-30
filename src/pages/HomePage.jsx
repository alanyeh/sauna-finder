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
import { getCategory } from '../hooks/useFilters';
import { orderHomeCities } from '../lib/homeCityOrder';

const CATEGORIES = [
  { type: 'Russian Banya',    label: 'Russian Banya' },
  { type: 'Korean Spa',       label: 'Korean Spa' },
  { type: 'Modern Bathhouse', label: 'Modern Bathhouse' },
  { type: 'Infrared Sauna',   label: 'Infrared Sauna' },
  { type: 'Hotel Spa',        label: 'Hotel Spa' },
  { type: 'Gym Sauna',        label: 'Gym Sauna' },
  { type: 'Japanese Sauna',   label: 'Japanese Sauna' },
];

function CategoryGrid({ lat, lng }) {
  const navigate = useNavigate();
  const { saunas } = useSaunaData();

  const closestCitySlug = Number.isFinite(lat) && Number.isFinite(lng) ? findClosestCity(lat, lng) : null;
  const closestCityName = closestCitySlug ? getCityFullName(closestCitySlug) : null;
  const targetCity = closestCitySlug || 'all';
  const headingText = closestCityName ? `Browse Saunas by Category in ${closestCityName}` : 'Browse Saunas by Category';

  // Calculate counts for each category type (filtered by closest city)
  const categoryCounts = useMemo(() => {
    const counts = {};
    const citySaunas = closestCitySlug
      ? saunas.filter(s => (s.city_slug || 'nyc') === closestCitySlug)
      : saunas;
    CATEGORIES.forEach(({ type }) => {
      counts[type] = citySaunas.filter(s => s.types?.some(t => getCategory(t) === type)).length;
    });
    return counts;
  }, [saunas, closestCitySlug]);

  return (
    <section className="site-content-gutter page-section pt-8 md:pt-10">
      <div className="relative mb-6 flex flex-col items-center gap-4 md:mb-8 md:min-h-11 md:justify-center md:px-44">
        <h2 className="section-heading text-center">{headingText}</h2>
        <Link to={`/city/${targetCity}`} state={{ mobileView: 'map' }} className="ui-button ui-button-primary shrink-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15" />
          </svg>
          View map
        </Link>
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6 lg:gap-x-8">
        {CATEGORIES.map(({ type, label }) => (
          <button
            key={type}
            onClick={() => navigate(`/city/${targetCity}`, { state: { selectedType: type } })}
            className="flex flex-col items-center justify-center gap-3 px-3 py-4 min-w-[120px] border-b-2 border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] focus-visible:ring-offset-2 transition-colors duration-150 group"
          >
            <CategoryIcon type={type} className="text-[#50392B] transition-transform duration-200 ease-out group-hover:scale-125 group-focus-visible:scale-125 motion-reduce:transition-none" />
            <div className="flex flex-col items-center">
              <span className="text-sm text-[#50392B] text-center leading-tight tracking-wide">{label}</span>
              <span className="text-sm text-warm-gray mt-1">{categoryCounts[type]} available</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function CityCarousel({ saunas, citySlug }) {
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
        onScroll={updateArrows}
        className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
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
  const { lat, lng } = useGeolocation();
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
    description: 'Find the best saunas and bathhouses across major US and Canadian cities.',
  };

  return (
    <div className="min-h-screen bg-cream">
      <SEO
        title="Sauna Finder — Discover the Best Saunas & Bathhouses Near You"
        description="Find the best saunas and bathhouses across major US and Canadian cities. Browse by neighborhood, price, amenities, and type. Discover Korean spas, Russian banyas, Finnish saunas, and more."
        path="/"
        jsonLd={websiteJsonLd}
      />
      <div className="sticky top-0 z-30"><KommaNav /></div>
      <h1 className="sr-only">KOMMA Sauna Finder</h1>

      {/* Category grid */}
      <CategoryGrid lat={lat} lng={lng} />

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
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 md:h-6 md:w-6 shrink-0 text-warm-gray group-hover:text-charcoal transition-colors">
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

      <KommaFooter />
    </div>
  );
}
