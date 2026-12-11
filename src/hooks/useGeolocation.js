import { useCallback, useEffect, useRef, useState } from 'react';

// Request location only after the visitor chooses it. Coordinates stay in memory.
export function useGeolocation() {
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) { setError('Location is unavailable in this browser. Choose a city instead.'); return; }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(position => {
      if (!mounted.current) return;
      setLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
      setLoading(false);
    }, () => {
      if (!mounted.current) return;
      setError('We could not get your location. You can still search by city.');
      setLoading(false);
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  }, []);
  return { ...location, loading, error, requestLocation };
}
