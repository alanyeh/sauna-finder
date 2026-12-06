import { useEffect, useId, useRef, useState } from 'react';
import { CITY_CONFIG, COUNTRY_GROUPS } from '../lib/cities';

const cities = [CITY_CONFIG.all, ...COUNTRY_GROUPS.flatMap(group => group.cities)];

export default function CitySelector({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const trigger = useRef(null);
  const list = useRef(null);
  const listId = useId();
  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus();
  };
  const select = city => {
    close(true);
    onChange(city.slug);
  };
  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    const outside = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => {
    if (open) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open, listId]);

  const renderOption = city => {
    const index = cities.findIndex(item => item.slug === city.slug);
    return <li key={city.slug} id={`${listId}-${index}`} role="option"
      aria-selected={city.slug === value} onMouseDown={event => event.preventDefault()}
      onClick={() => select(city)} onMouseMove={() => setActive(index)}
      className={`flex items-center justify-between gap-3 px-3 py-3 text-sm cursor-pointer rounded-sm ${active === index ? 'bg-charcoal text-white' : 'text-charcoal'}`}>
      <span>{city.fullName}</span><span aria-hidden="true" className="shrink-0">{city.slug === value ? '✓' : ''}</span>
    </li>;
  };

  return <div ref={root} className="min-w-0" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  }}>
    <button ref={trigger} type="button" aria-label={`Choose a city, currently ${CITY_CONFIG[value]?.fullName || 'All Cities'}`}
      aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined}
      onClick={() => { setActive(Math.max(0, cities.findIndex(city => city.slug === value))); setOpen(!open); }}
      className="ui-button flex items-center gap-2 min-w-0 max-w-[145px] sm:max-w-[280px]">
      <span className="truncate">{CITY_CONFIG[value]?.fullName || 'All Cities'}</span>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}>
        <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </button>
    {open && <div className="absolute top-full left-4 right-4 sm:left-auto sm:right-auto sm:w-80 mt-2 bg-cream border border-light-border rounded-sm shadow-lg overflow-hidden">
      <ul ref={list} id={listId} role="listbox" tabIndex={-1} aria-label="Cities"
        aria-activedescendant={`${listId}-${active}`}
        onKeyDown={event => {
          if (event.key === 'Escape') { event.preventDefault(); close(true); }
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setActive(index => Math.max(0, Math.min(cities.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1))));
          }
          if (event.key === 'Home' || event.key === 'End') {
            event.preventDefault(); setActive(event.key === 'Home' ? 0 : cities.length - 1);
          }
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(cities[active]); }
        }}
        className="max-h-[min(360px,50dvh)] overflow-y-auto overscroll-contain p-1 outline-none">
        {renderOption(CITY_CONFIG.all)}
        {COUNTRY_GROUPS.map(group => <li key={group.code} role="presentation">
          <ul role="group" aria-labelledby={`${listId}-country-${group.code}`}>
            <li role="presentation" id={`${listId}-country-${group.code}`} className="px-3 pt-4 pb-2 text-xs font-semibold text-warm-gray uppercase tracking-wider">{group.name}</li>
            {group.cities.map(renderOption)}
          </ul>
        </li>)}
      </ul>
    </div>}
  </div>;
}
