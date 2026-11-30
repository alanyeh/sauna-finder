import { Fragment, useRef, useEffect } from 'react';
import SaunaCard from './SaunaCard';
import WhatToBring from './WhatToBring';
import { isPilotCity } from '../lib/finderShop';

export default function SaunaList({ saunas, selectedSauna, user, toggleFavorite, isFavorite, onScroll, isAdmin, onEditSauna, citySlug, children }) {
  const scrollContainerRef = useRef(null);

  // Jump back to the top of the list when switching cities — cross-city links
  // at the end of the SEO content would otherwise land mid-list.
  useEffect(() => {
    scrollContainerRef.current?.scrollTo(0, 0);
  }, [citySlug]);

  useEffect(() => {
    if (!selectedSauna || !scrollContainerRef.current) return;
    const el = scrollContainerRef.current.querySelector(`[data-sauna-id="${selectedSauna.id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [selectedSauna]);

  const handleScroll = (e) => {
    if (onScroll) {
      onScroll(e.target.scrollTop);
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-cream overflow-hidden">
      <div className="flex-1 overflow-y-auto custom-scrollbar" ref={scrollContainerRef} onScroll={handleScroll}>
        {saunas.length === 0 ? (
          <div className="px-7 py-10 text-center text-warm-gray">
            No saunas match your filters. Try adjusting your search.
          </div>
        ) : (
          saunas.map((sauna, index) => (
            <Fragment key={sauna.id}>
            <SaunaCard
              sauna={sauna}
              isSelected={selectedSauna?.id === sauna.id}
              user={user}
              isFavorite={isFavorite?.(sauna.id)}
              onToggleFavorite={() => toggleFavorite?.(sauna.id)}
              isAdmin={isAdmin}
              onEdit={() => onEditSauna?.(sauna)}
            />
            {index === 3 && saunas.length >= 5 && isPilotCity(citySlug) && <WhatToBring citySlug={citySlug} />}
            </Fragment>
          ))
        )}
        {children}
      </div>
    </div>
  );
}
