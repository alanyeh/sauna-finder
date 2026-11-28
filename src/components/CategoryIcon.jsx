const artwork = {
  'Russian Banya': <>
    <path d="m12 27 8-15M15 22c-7 0-9-5-7-9 5 0 9 3 9 6M18 17c-5-4-4-10 0-12 4 3 5 7 3 11M21 17c0-6 4-9 8-8 0 5-3 9-8 10M12 23l4 2" />
  </>,
  'Korean Spa': <>
    <path d="M5 18h22c-1 7-5 10-11 10S6 25 5 18ZM9 28h14M11 5c-4 4 4 5 0 9M17 4c-4 4 4 5 0 9M23 6c-4 3 3 4 0 7" />
  </>,
  'Modern Bathhouse': <>
    <path d="M7 20V12a9 9 0 0 1 18 0v8M12 19v-7a4 4 0 0 1 8 0v7M4 24c3-3 5 3 8 0s5 3 8 0 5 3 8 0M4 29c3-3 5 3 8 0s5 3 8 0 5 3 8 0" />
  </>,
  'Infrared Sauna': <>
    <circle cx="17" cy="8" r="3" />
    <path d="M15 14v7h8l3 7M21 28h-9V17M6 6c-4 5 4 7 0 12M27 5c-4 4 4 6 0 10" />
  </>,
  'Hotel Spa': <>
    <path d="M8 29V5h16v24M4 29h24M14 29v-6h4v6M12 10h1M19 10h1M12 15h1M19 15h1" />
  </>,
  'Gym Sauna': <>
    <rect x="7" y="11" width="5" height="16" rx="2" />
    <rect x="20" y="11" width="5" height="16" rx="2" />
    <path d="M12 19h8M4 15v8M28 15v8M12 4c-2 2 2 3 0 5M20 3c-2 2 2 3 0 5" />
  </>,
  'Japanese Sauna': <>
    <path d="M9 17c-4 1-6 3-6 5 0 4 6 7 13 7s13-3 13-7c0-2-2-4-6-5M8 22c4 3 12 3 16 0M10 6c-4 4 4 5 0 9M16 3c-4 5 4 7 0 12M22 6c-4 4 4 5 0 9" />
  </>,
};

export default function CategoryIcon({ type, className = '' }) {
  return (
    <svg viewBox="0 0 32 32" width="36" height="36" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false" className={className}>
      {artwork[type]}
    </svg>
  );
}
