import { Fragment, useRef, useEffect, useCallback, useState } from 'react';
import SaunaCard from './SaunaCard';
import WhatToBring from './WhatToBring';
import { isPilotCity } from '../lib/finderShop';

export default function SaunaList({ desktopScrollRef, saunas, selectedSauna, onSaunaSelect, user, toggleFavorite, isFavorite, onScroll, isAdmin, onEditSauna, citySlug, children, intro }) {
  const pageSize = 12;
  const resultsKey = `${citySlug}:${saunas.map(sauna => sauna.id).join(',')}`;
  const [pagination, setPagination] = useState({ key: resultsKey, page: 1 });
  const pageCount = Math.ceil(saunas.length / pageSize);
  const currentPage = pagination.key === resultsKey ? Math.min(pagination.page, Math.max(1, pageCount)) : 1;
  const pageSaunas = saunas.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageStart = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  const pageNumbers = Array.from({ length: Math.min(5, pageCount) }, (_, index) => pageStart + index);
  const scrollContainerRef = useRef(null);
  const getScrollContainer = useCallback(() => window.innerWidth >= 768 && desktopScrollRef?.current
    ? desktopScrollRef.current : scrollContainerRef.current, [desktopScrollRef]);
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
    getScrollContainer()?.scrollTo(0, 0);
  }, [resultsKey, getScrollContainer]);

  useEffect(() => {
    if (selectedSauna?.id === scrollSelectionRef.current) {
      scrollSelectionRef.current = null;
      return;
    }
    if (!selectedSauna || !scrollContainerRef.current) return;
    clearTimeout(scrollTimerRef.current);
    ignoreScrollUntilRef.current = performance.now() + 1000;
    const selectedIndex = saunas.findIndex(sauna => sauna.id === selectedSauna.id);
    if (selectedIndex >= 0 && Math.floor(selectedIndex / pageSize) + 1 !== currentPage) {
      setPagination({ key: resultsKey, page: Math.floor(selectedIndex / pageSize) + 1 });
      return;
    }
    const el = scrollContainerRef.current.querySelector(`[data-sauna-id="${selectedSauna.id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [selectedSauna, currentPage, resultsKey, saunas]);

  const handleScroll = (e) => {
    if (onScroll) {
      onScroll(e.target.scrollTop);
    }
    clearTimeout(scrollTimerRef.current);
    if (!onSaunaSelect || window.innerWidth < 768 || performance.now() < ignoreScrollUntilRef.current) return;
    scrollTimerRef.current = setTimeout(() => {
      const container = getScrollContainer();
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
        onSaunaSelect(closest, { source: 'scroll' });
      }
    }, 120);
  };

  const changePage = page => {
    clearTimeout(scrollTimerRef.current);
    ignoreScrollUntilRef.current = performance.now() + 1000;
    onSaunaSelect?.(null);
    setPagination({ key: resultsKey, page });
    getScrollContainer()?.scrollTo({ top: 0, behavior: 'instant' });
    scrollContainerRef.current?.focus({ preventScroll: true });
  };

  const resumeScrollSelection = () => { ignoreScrollUntilRef.current = 0; };

  useEffect(() => {
    const panel = desktopScrollRef?.current;
    if (!panel) return;
    panel.addEventListener('scroll', handleScroll);
    panel.addEventListener('wheel', resumeScrollSelection, { passive: true });
    panel.addEventListener('pointerdown', resumeScrollSelection);
    panel.addEventListener('keydown', resumeScrollSelection);
    return () => {
      panel.removeEventListener('scroll', handleScroll);
      panel.removeEventListener('wheel', resumeScrollSelection);
      panel.removeEventListener('pointerdown', resumeScrollSelection);
      panel.removeEventListener('keydown', resumeScrollSelection);
    };
  });

  return (
    <div className="city-list-body flex flex-col flex-1 bg-cream overflow-hidden">
      <div className="city-list-scroll flex-1 overflow-y-auto scrollbar-hide" ref={scrollContainerRef} tabIndex={-1} aria-label="Sauna results" onScroll={handleScroll} onWheel={resumeScrollSelection} onTouchStart={resumeScrollSelection} onPointerDown={resumeScrollSelection} onKeyDown={resumeScrollSelection}>
        {intro}
        {saunas.length === 0 ? (
          <div className="px-7 py-10 text-center text-warm-gray">
            No saunas match your filters. Try adjusting your search.
          </div>
        ) : (
          <div className="sauna-results-grid">{pageSaunas.map((sauna, index) => (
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
            {currentPage === 1 && index === 3 && saunas.length >= 5 && isPilotCity(citySlug) && <div className="sauna-grid-callout"><WhatToBring citySlug={citySlug} /></div>}
            </Fragment>
          ))}</div>
        )}
        {pageCount > 1 && <nav aria-label="Sauna results pages" className="sauna-pagination">
          <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>‹</button>
          {pageNumbers.map(page => <button type="button" key={page} aria-label={`Page ${page}`} aria-current={page === currentPage ? 'page' : undefined} onClick={() => changePage(page)}>{page}</button>)}
          <button type="button" aria-label="Next page" disabled={currentPage === pageCount} onClick={() => changePage(currentPage + 1)}>›</button>
          <span className="sr-only" aria-live="polite">Page {currentPage} of {pageCount}</span>
        </nav>}
        {children}
      </div>
    </div>
  );
}
