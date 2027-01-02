import SaunaImage from '../components/SaunaImage';
import { photoCredits } from '../lib/saunaPhotoCredits';
import GalleryPhoto from '../components/GalleryPhoto';
import { sharingPhoto } from '../lib/saunaImages';
import { venueEvent, venueActionProps } from '../lib/finderAnalytics';
import { formatCheckedDate } from '../lib/localSearch';
import { formatPrice, formatPriceRange } from '../lib/pricing';
import KommaNav from '../components/KommaNav';
import KommaFooter from '../components/KommaFooter';
import { useEffect, useState, useRef } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useSaunaData } from '../contexts/SaunaDataContext';
import { getCityFullName } from '../lib/cities';
import { saunaIdFromSlug, saunaPath } from '../lib/saunaRoutes';
import { isMobileSauna, validSource } from '../lib/saunaQuality';
import { amenityLabels } from '../lib/amenities';
import AccessDetails from '../components/AccessDetails';
import SEO from '../components/SEO';

const SITE = 'https://sauna-finder.kommasauna.com';

function Gallery({ photos, name }) {
  const [index, setIndex] = useState(0);
  if (!photos.length) return null;
  return <section aria-label={`Photos of ${name}`} className="mb-8 md:mb-10">
    <GalleryPhoto key={photos[index]} src={photos[index]} alt={`${name} — photo ${index + 1}`} />
    {photos.length > 1 && <div className="flex gap-3 overflow-x-auto pt-4 pb-1">
      {photos.map((photo, i) => <button key={`${photo}-${i}`} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} aria-pressed={index === i}
        className={`shrink-0 border-2 p-1 ${index === i ? 'border-charcoal' : 'border-transparent'}`}>
        <SaunaImage widths={[80, 160]} sizes="80px" src={photo} alt="" className="w-20 h-14 object-cover" loading="lazy" />
      </button>)}
    </div>}
  </section>;
}

export default function SaunaPage() {
  const { citySlug, saunaSlug } = useParams();
  const location = useLocation();
  const { saunas, loading } = useSaunaData();
  const [shareStatus, setShareStatus] = useState('');
  const sauna = saunas.find(row => String(row.id) === saunaIdFromSlug(saunaSlug));
  useEffect(() => { window.scrollTo(0, 0); setShareStatus(''); }, [saunaSlug]);
  const measuredVenue = useRef(null);
  useEffect(() => {
    if (loading || !sauna || location.pathname.replace(/\/$/, '') !== saunaPath(sauna)) return;
    const key = `${location.key}:${sauna.id}`;
    if (measuredVenue.current === key) return;
    measuredVenue.current = key;
    venueEvent('finder_venue_view', sauna, 'detail_page');
  }, [loading, sauna, location.key, location.pathname]);
  if (loading) return <p className="p-8" role="status">Loading saunas…</p>;
  if (!sauna) return <main className="max-w-3xl mx-auto px-5 py-16">
    <SEO title="Sauna not found" description="This listing is unavailable. Browse available saunas and bathhouses." path={location.pathname} noindex />
    <h1 className="text-3xl mb-4">This sauna listing is unavailable</h1>
    <p className="text-warm-gray mb-6">It may have moved or is being reviewed.</p>
    <Link to="/" className="ui-button">Browse saunas</Link>
  </main>;

  const path = saunaPath(sauna);
  if (location.pathname.replace(/\/$/, '') !== path) return <Navigate to={path} replace />;
  const cityName = getCityFullName(citySlug);
  const photos = (sauna.photos?.length ? sauna.photos : [sauna.photo_url]).filter(validSource);
  const credits = [...new Set(photos.map(url => photoCredits[url]?.credit).filter(Boolean))];
  const website = validSource(sauna.website_url) ? sauna.website_url : null;
  const description = sauna.description || `Explore ${sauna.name} in ${cityName}. View available amenities, admission information, and directions.`;
  const reviewCount = Number(sauna.rating_count ?? sauna.ratingCount);
  const rating = Number(sauna.rating);
  const hasRating = rating > 0 && rating <= 5 && reviewCount > 0;
  const mobileRental = isMobileSauna(sauna);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sauna.name} ${sauna.address || ''}`)}${sauna.place_id ? `&query_place_id=${encodeURIComponent(sauna.place_id)}` : ''}`;
  const hours = (sauna.hours || '').split(/,\s*(?=(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday):)|\n/).filter(Boolean);
  const checked = sauna.sauna_checked_at && Number.isFinite(Date.parse(sauna.sauna_checked_at))
    ? new Date(sauna.sauna_checked_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : null;
  const jsonLd = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'LocalBusiness', '@id': `${SITE}${path}#business`, name: sauna.name, url: `${SITE}${path}`, description,
        ...(mobileRental ? { areaServed: sauna.address } : {
          address: sauna.address,
          geo: { '@type': 'GeoCoordinates', latitude: sauna.lat, longitude: sauna.lng },
        }),
        ...(photos.length ? { image: photos.map(sharingPhoto) } : {}),
        ...(website ? { sameAs: website } : {}),
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Sauna Finder', item: SITE },
        { '@type': 'ListItem', position: 2, name: cityName, item: `${SITE}/city/${citySlug}` },
        { '@type': 'ListItem', position: 3, name: sauna.name, item: `${SITE}${path}` },
      ] },
    ],
  };
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: sauna.name, url: `${SITE}${path}` });
      else { await navigator.clipboard.writeText(`${SITE}${path}`); setShareStatus('Link copied'); }
    } catch (error) { if (error.name !== 'AbortError') setShareStatus('Copy the page address to share this listing.'); }
  }

  return <div className="min-h-screen bg-cream">
    <SEO title={`${sauna.name} — Sauna in ${cityName}`} description={description.slice(0, 160)} path={path} image={sharingPhoto(photos[0])} jsonLd={jsonLd} />
    <div className="sticky top-0 z-30"><KommaNav /></div>
    <main className="site-content-gutter max-w-6xl mx-auto py-8 md:py-10" data-sauna-detail={sauna.id}>
      <nav aria-label="Breadcrumb" className="text-sm leading-6 text-warm-gray flex flex-wrap gap-2 mb-6 md:mb-8">
        <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to={`/city/${citySlug}`}>{cityName}</Link><span aria-hidden="true">/</span><span aria-current="page">{sauna.name}</span>
      </nav>
      <div className="flex flex-wrap justify-between gap-4 mb-6 md:mb-8">
        <div className="space-y-3"><p className="text-sm uppercase tracking-widest text-warm-gray">{sauna.neighborhood || cityName}</p>
          <h1 className="font-serif text-[32px] sm:text-[44px] leading-tight">{sauna.name}</h1>
          {sauna.opening_notice && <p className="text-base font-medium">{sauna.opening_notice}</p>}
          <p className="text-base text-warm-gray">{(sauna.types || []).join(' · ')}</p>
          {sauna.bathingStyles?.length > 0 && <p className="text-sm text-warm-gray">{sauna.bathingStyles.join(' · ')}</p>}
          {hasRating && <p className="text-base"><span className="text-accent-blue">★</span> {rating} <span className="text-warm-gray">({reviewCount.toLocaleString('en-US')} Google reviews)</span></p>}
        </div>
        <div className="self-start"><button onClick={share} className="ui-button">Share listing</button><p role="status" className={shareStatus ? 'text-sm mt-2' : 'sr-only'}>{shareStatus}</p></div>
      </div>
      <Gallery key={sauna.id} photos={photos} name={sauna.name} />
      <div className="grid md:grid-cols-[minmax(0,1fr)_320px] gap-8 md:gap-10">
        <div className="content-stack min-w-0">
          <section><h2 className="content-heading">About {sauna.name}</h2><p className="body-copy text-warm-gray">{description}</p></section>
          <section><h2 className="content-heading">Amenities</h2>
            {sauna.amenities?.some(a => amenityLabels[a]) ? <ul className="flex flex-wrap gap-2">{sauna.amenities.filter(a => amenityLabels[a]).map(a => <li key={a} className="amenity-badge">{amenityLabels[a]}</li>)}</ul> : <p className="text-base text-warm-gray">Amenities have not been confirmed yet.</p>}
          </section>
          <section><h2 className="content-heading">Admission & access</h2>
            <AccessDetails sauna={sauna} />
            {(!sauna.access_policy || sauna.access_policy === 'unknown') && <p className="text-base text-warm-gray mb-3">Check with the venue for booking and access requirements.</p>}
            {sauna.gender_policy && <p className="text-base mb-3">{sauna.gender_policy}</p>}
            {sauna.pricing_options?.length ? <ul className="divide-y divide-light-border">{sauna.pricing_options.map((option, i) => <li key={i} className="py-3 text-base flex justify-between gap-4">
              <span>{option.duration || 'Admission'}{option.description && <span className="block text-sm text-warm-gray mt-1">{option.description}</span>}{validSource(option.booking_url) && <a {...venueActionProps('booking', sauna, 'admission_option')} href={option.booking_url} className="block text-sm underline">View sessions ↗</a>}</span>
              <span className="text-right">{formatPrice(option.price, citySlug, option.currency)}{option.basis && <span className="block text-sm text-warm-gray">{option.basis}</span>}</span>
            </li>)}</ul> : <p className="text-base text-warm-gray">{mobileRental ? 'Contact the operator for a rental quote.' : 'Admission prices are not listed yet.'}</p>}
            {sauna.single_visit && <p className="text-sm text-warm-gray mt-3">
              Price checked {formatCheckedDate(sauna.single_visit.checked_at)} · <a className="underline" {...venueActionProps('website', sauna, 'price_source')} href={sauna.single_visit.source_url}>Operator pricing ↗</a>
            </p>}
            <p className="text-sm text-warm-gray mt-3">Confirm current pricing and what’s included before booking.</p>
          </section>
          {(checked || credits.length > 0) && <div className="text-sm text-warm-gray border-t border-light-border pt-6">
            {checked && <p>Sauna information checked {checked}.{validSource(sauna.sauna_source_url) && <> <a href={sauna.sauna_source_url} rel="noopener noreferrer" className="underline">View source ↗</a></>}</p>}
            {credits.map(credit => <p key={credit}>{credit}.</p>)}
          </div>}
        </div>
        <aside className="border border-light-border bg-white p-6 self-start space-y-6">
          <section><h2 className="content-heading">{mobileRental ? 'Service area' : 'Plan your visit'}</h2>{sauna.address && <p className="body-copy text-warm-gray">{sauna.address}</p>}</section>
          <div className="flex flex-col gap-3">
            {validSource(sauna.booking_url) && <a {...venueActionProps('booking', sauna, 'detail_page')} href={sauna.booking_url} rel="noopener noreferrer" className="ui-button ui-button-primary text-center">View sessions ↗</a>}
            {website && <a {...venueActionProps('website', sauna, 'detail_page')} href={website} rel="noopener noreferrer" className={`ui-button text-center ${sauna.booking_url ? '' : 'ui-button-primary'}`}>Visit official website ↗</a>}
            {!mobileRental && <>
              <a {...venueActionProps('directions', sauna, 'detail_page')} href={mapsUrl} rel="noopener noreferrer" className="ui-button text-center">Get directions ↗</a>
              <Link to={`/city/${citySlug}`} state={{ selectedSaunaId: sauna.id }} className="text-sm underline text-center">Show on city map</Link>
            </>}
          </div>
          <section><h2 className="content-heading">Hours</h2>{hours.length ? <ul className="text-sm text-warm-gray leading-6 space-y-1">{hours.map((line, i) => <li key={i}>{line}</li>)}</ul> : <p className="body-copy text-warm-gray">Check the official website for hours.</p>}</section>
        </aside>
      </div>
      <nav aria-label="More saunas" className="site-footer">
        <Link to={`/city/${citySlug}`} className="text-base underline">Explore more saunas in {cityName} →</Link>
      </nav>
    </main>
    <KommaFooter />
  </div>;
}
