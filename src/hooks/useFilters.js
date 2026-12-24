import { useState, useMemo, useEffect, useRef } from 'react';

import { compareVisitPrices } from '../lib/pricing';
import { recommendedSaunas } from '../lib/recommendedSaunas';

// Shared category names are also used by cards, admin forms and scrapers.
export { normalizeCategory as getCategory } from '../lib/saunaQuality';
import { availableCategories, normalizeCategories, normalizeCategory as getCategory } from '../lib/saunaQuality';

export const useFilters = (saunas, citySlug, initialTypes = []) => {
  const [neighborhood, setNeighborhood] = useState('');
  const [price, setPrice] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState(() => normalizeCategories(initialTypes));
  const [singleVisitOnly, setSingleVisitOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  // Track previous city to only reset when city actually changes (not on StrictMode double-invoke)
  const prevCitySlugRef = useRef(null);

  // Reset sub-filters when city changes
  useEffect(() => {
    const prevCitySlug = prevCitySlugRef.current;
    prevCitySlugRef.current = citySlug;

    // Only reset if city actually changed (not null → null on mount or same city twice)
    if (prevCitySlug !== null && prevCitySlug !== citySlug) {
      setNeighborhood('');
      setPrice('');
      setSelectedAmenities([]);
      setSelectedTypes([]);
      setSingleVisitOnly(false);
      setSortBy('default');
    }
  }, [citySlug]);

  const citySaunas = useMemo(() => {
    if (citySlug === 'all') return saunas;
    return saunas.filter(s => (s.city_slug || 'nyc') === citySlug);
  }, [saunas, citySlug]);

  const neighborhoods = useMemo(() => {
    return [...new Set(citySaunas.map(s => s.neighborhood))].sort();
  }, [citySaunas]);

  const saunaTypes = useMemo(() => {
    return availableCategories(citySaunas);
  }, [citySaunas]);

  const filteredSaunas = useMemo(() => {
    const filtered = citySaunas.filter(sauna => {
      if (singleVisitOnly && !sauna.single_visit) return false;
      if (neighborhood && sauna.neighborhood !== neighborhood) return false;
      if (price && sauna.price !== price) return false;
      if (selectedTypes.length > 0 &&
          !selectedTypes.some(cat => (sauna.types || []).some(t => getCategory(t) === cat))) {
        return false;
      }
      if (selectedAmenities.length > 0 &&
          !selectedAmenities.every(a => (sauna.amenities || []).includes(a))) {
        return false;
      }
      return true;
    });

    // A separate ticket may be needed for a selected amenity, such as a cold plunge.
    const sorted = selectedAmenities.length ? filtered.map(sauna => {
      const option = sauna.single_visit && sauna.pricing_options.find(item => selectedAmenities.includes(item.amenity));
      return option ? { ...sauna, single_visit: option, booking_url: option.booking_url || sauna.booking_url } : sauna;
    }) : filtered;
    switch (sortBy) {
      case 'rating':
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'reviews':
        sorted.sort((a, b) => (b.rating_count || 0) - (a.rating_count || 0));
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price_asc':
      case 'price_desc':
        sorted.sort((a, b) => compareVisitPrices(a, b, citySlug, sortBy === 'price_desc'));
        break;
      default:
        return recommendedSaunas(sorted);
    }
    return sorted;
  }, [citySaunas, neighborhood, price, selectedTypes, selectedAmenities, singleVisitOnly, citySlug, sortBy]);

  const toggleAmenity = (amenity) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const toggleType = (type) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSingleVisitOnly(false);
    setNeighborhood('');
    setPrice('');
    setSelectedAmenities([]);
    setSelectedTypes([]);
  };

  return {
    neighborhood,
    setNeighborhood,
    price,
    setPrice,
    selectedAmenities,
    toggleAmenity,
    selectedTypes,
    toggleType,
    saunaTypes,
    neighborhoods,
    singleVisitOnly,
    setSingleVisitOnly,
    filteredSaunas,
    clearFilters,
    sortBy,
    setSortBy,
  };
};
