import { useParams } from 'react-router-dom';
import { finderShopUrl, trackFinderShopClick } from '../lib/finderShop';

export default function ShopLink({ children = 'Shop Komma', className = '' }) {
  const { citySlug, saunaSlug } = useParams();
  const pilotCity = saunaSlug ? undefined : citySlug;
  return <a href={finderShopUrl(pilotCity, 'footer')} target="_blank" rel="noopener noreferrer"
    data-finder-shop="footer"
    onClick={() => trackFinderShopClick(pilotCity, 'footer')}
    onAuxClick={event => { if (event.button === 1) trackFinderShopClick(pilotCity, 'footer'); }}
    className={`text-xs text-warm-gray hover:text-charcoal transition-colors ${className}`}>
    {children}
  </a>;
}
