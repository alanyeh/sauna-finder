import { Fragment, useRef, useEffect } from 'react';
import SaunaCard from './SaunaCard';
import WhatToBring from './WhatToBring';
import { isPilotCity } from '../lib/finderShop';

export default function SaunaList({ saunas, selectedSauna, onSaunaSelect, user, toggleFavorite, isFavorite, onScroll, isAdmin, onEditSauna, citySlug, children, intro }) {
  const scrollContainerRef = useRef(null);
  const scrollSelectionRef = useRef(null);
  const ignoreScrollUntilRef = useRef(0);
  const scrollTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(scrollTimerRef.current), [saunas]);

  // Jump back to the top of the list when switching cities — cross-city links
  // at the end of the SEO content would otherwise land mid-list.
  useEffect(() => {
    clearTimeout(scrollTimerRef.current);
    scrollSelectionRef.current = null;
    ignoreScrollUntilRef.current = performance.now() + 1000;
    scrollContainerRef.current?.scrollTo(0, 0);
  }, [citySlug]);

  useEffect(() => {
    if (selectedSauna?.id === scrollSelectionRef.current) {
      scrollSelectionRef.current = null;
      return;
    }
    if (!selectedSauna || !scrollContainerRef.current) return;
    clearTimeout(scrollTimerRef.current);
    ignoreScrollUntilRef.current = performance.now() + 1000;
    const el = scrollContainerRef.current.querySelector(`[data-sauna-id="${selectedSauna.id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [selectedSauna]);

  const handleScroll = (e) => {
    if (onScroll) {
      onScroll(e.target.scrollTop);
    }
    clearTimeout(scrollTimerRef.current);
    if (!onSaunaSelect || window.innerWidth < 768 || performance.now() < ignoreScrollUntilRef.current) return;
    scrollTimerRef.current = setTimeout(() => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const bounds = container.getBoundingClientRect();
      const focusY = bounds.top + Math.min(180, bounds.height / 3);
      let closest = null;
      let closestDistance = Infinity;
      for (const card of container.querySelectorAll('[data-sauna-id]')) {
        const rect = card.getBoundingClientRect();
        if (rect.bottom <= bounds.top || rect.top >= bounds.bottom) continue;
        const sauna = saunas.find(item => String(item.id) === card.dataset.saunaId);
        if (!sauna || sauna.lat == null || sauna.lng == null) continue;
        const distance = Math.abs((rect.top + rect.bottom) / 2 - focusY);
        if (distance < closestDistance) {
          closest = sauna;
          closestDistance = distance;
        }
      }
      if (closest && closest.id !== selectedSauna?.id) {
        scrollSelectionRef.current = closest.id;
        onSaunaSelect(closest);
      }
    }, 120);
  };

  const resumeScrollSelection = () => { ignoreScrollUntilRef.current = 0; };

  return (
    <div className="flex flex-col flex-1 bg-cream overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-hide" ref={scrollContainerRef} onScroll={handleScroll} onWheel={resumeScrollSelection} onTouchStart={resumeScrollSelection} onPointerDown={resumeScrollSelection} onKeyDown={resumeScrollSelection}>
        {intro}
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
