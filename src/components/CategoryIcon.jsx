const artwork = {
  'Outdoor Sauna': <>
    <path d="m3 17 9-7 9 7M5 16v12h14V16M10 28v-8h5v8M24 7l-4 7h3l-4 7h10l-4-7h3l-4-7ZM24 21v7M2 29h28" />
    <path d="M9 3c-2 2 2 3 0 5M15 2c-2 2 2 3 0 5" />
  </>,
  'Russian Banya': <>
    <path d="M16 12v17M9 14l6 10M23 14l-6 10M9 21l6 4M23 21l-6 4" />
    <path d="M16 3c-5 3-5 6 0 9 5-3 5-6 0-9Z" />
    <path d="M5 7c6-1 9 2 7 7-5 1-8-2-7-7ZM27 7c-6-1-9 2-7 7 5 1 8-2 7-7Z" />
    <path d="M4 16c5-2 9 0 9 5-5 2-9 0-9-5ZM28 16c-5-2-9 0-9 5 5 2 9 0 9-5Z" />
    <path d="M13 25h6M13 28h6" />
  </>,
  'Korean Spa': <>
    <path d="M5 18h22c-1 7-5 10-11 10S6 25 5 18ZM9 28h14M11 5c-4 4 4 5 0 9M17 4c-4 4 4 5 0 9M23 6c-4 3 3 4 0 7" />
  </>,
  'Traditional Bathhouse': <>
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
      {artwork[type] || <>
        <path d="M5 28V13h22v15M4 28h24M10 19h12v9M10 5c-3 3 3 4 0 7M16 3c-3 3 3 4 0 7M22 5c-3 3 3 4 0 7" />
      </>}
    </svg>
  );
}
