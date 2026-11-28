import CategoryIcon from '../components/CategoryIcon';
import KommaNav from '../components/KommaNav';
import ContactLink from '../components/ContactLink';
import ShopLink from '../components/ShopLink';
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
  const headingText = closestCityName ? `Browse by Category in ${closestCityName}` : 'Browse by Category';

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
    <section className="site-content-gutter py-6 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 md:mb-5">
        <h2 className="font-serif text-lg md:text-2xl text-charcoal">{headingText}</h2>
        <Link to={`/city/${targetCity}`} state={{ mobileView: 'map' }} className="ui-button ui-button-primary shrink-0">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15" />
          </svg>
          View map
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2 md:flex md:flex-row md:gap-3 md:overflow-x-auto md:pb-1 scrollbar-hide">
        {CATEGORIES.map(({ type, label }) => (
          <button
            key={type}
            onClick={() => navigate(`/city/${targetCity}`, { state: { selectedType: type } })}
            className="flex flex-col items-center justify-center gap-2 px-4 py-5 md:px-6 md:py-5 md:flex-shrink-0 md:min-w-[130px] bg-white border border-light-border rounded-xl hover:border-[#00AEEF] hover:bg-[#F1FAFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] focus-visible:ring-offset-2 transition-colors duration-150 group"
          >
            <CategoryIcon type={type} className="text-[#50392B] group-hover:text-[#00AEEF] group-focus-visible:text-[#00AEEF] transition-colors" />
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
        className="flex gap-3 md:gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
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
        <section key={city.slug} className="site-content-gutter py-3 md:py-5">
          <div className="flex items-baseline justify-between mb-3 md:mb-5">
            <Link
              to={`/city/${city.slug}`}
              className="group flex items-baseline gap-1.5 md:gap-2 min-w-0"
            >
              <h2 className="font-serif text-lg md:text-2xl text-charcoal truncate">
                Popular Saunas in {city.fullName}
              </h2>
              <span className="text-warm-gray group-hover:text-charcoal transition-colors text-base md:text-lg flex-shrink-0">
                ›
              </span>
            </Link>
            <span className="text-[11px] md:text-xs text-warm-gray hidden sm:block flex-shrink-0 ml-3">
              {city.totalCount} Sauna{city.totalCount !== 1 ? 's' : ''}
            </span>
          </div>

          <CityCarousel saunas={city.saunas} citySlug={city.slug} />
        </section>
      ))}

      {/* Footer */}
      <footer className="site-content-gutter py-6 md:py-8 text-center border-t border-light-border">
        <p className="text-[11px] md:text-xs text-warm-gray mb-2">
          Sauna Finder by KOMMA
        </p>
        <ShopLink />
        <ContactLink />
      </footer>
    </div>
  );
}
