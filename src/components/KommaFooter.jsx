import './KommaFooter.css';

const links = [
  ['Contact', '/pages/contact'],
  ['Refund policy', '/policies/refund-policy'],
  ['Privacy policy', '/policies/privacy-policy'],
  ['Terms of service', '/policies/terms-of-service'],
];

export default function KommaFooter() {
  return <footer className="km-footer">
    <a className="km-footer-logo" href="https://kommasauna.com/" aria-label="KOMMA home">
      <img src="/komma-footer-logo.png" alt="KOMMA" width="460" height="154" loading="lazy" />
    </a>
    <div className="km-footer-bottom">
      <nav aria-label="Footer navigation">
        {links.map(([label, path]) => <a key={path} href={`https://kommasauna.com${path}`}>{label}</a>)}
      </nav>
      <a className="km-instagram" href="https://www.instagram.com/kommasauna/" target="_blank" rel="noopener noreferrer" aria-label="KOMMA on Instagram">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  </footer>;
}
