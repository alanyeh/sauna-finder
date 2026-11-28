import { Link } from 'react-router-dom';
import { getCityContent } from '../lib/cityContent';
import { CITY_CONFIG, getCityFullName } from '../lib/cities';

const KOMMA_PRODUCT_URL = 'https://koriboshi.com/collections/all';

// Use native <details>/<summary> so every FAQ answer is always present in the
// rendered HTML. Crawlers index the collapsed content; the FAQPage JSON-LD
// gives Google/Bing structured data for rich results.
function FAQItem({ q, a, defaultOpen }) {
  return (
    <details
      className="group border-b border-light-border last:border-b-0"
      open={defaultOpen || undefined}
    >
      <summary className="flex items-start justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="font-serif text-[15px] text-charcoal leading-snug">
          {q}
        </span>
        <span
          className="flex-shrink-0 text-warm-gray text-xl transition-transform group-open:rotate-45"
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      <p className="pb-5 pr-8 text-[14px] leading-relaxed text-warm-gray">
        {a}
      </p>
    </details>
  );
}

export default function CitySEOContent({ citySlug }) {
  const content = getCityContent(citySlug);
  const cityFullName = getCityFullName(citySlug);

  return (
    <section className="bg-cream border-t border-light-border">
      {citySlug === 'sf' && (
        <aside className="mx-4 md:mx-7 mt-6 rounded-xl border border-accent-blue/30 bg-accent-blue/5 p-5" aria-label="Upcoming sauna opening">
          <p className="text-sm font-medium text-charcoal">Coming soon · Waitlist open</p>
          <h2 className="font-serif text-xl mt-2">Kasumi — Marina District</h2>
          <p className="text-base text-warm-gray mt-2">Kasumi is accepting waitlist sign-ups for its planned private Finnish sauna and cold plunge studio. It is not yet confirmed open for visits.</p>
          <a href="https://kasumisauna.com/" target="_blank" rel="noopener noreferrer" className="ui-button mt-4">Visit Kasumi’s waitlist</a>
          <p className="text-sm text-warm-gray mt-2">Status checked November 27, 2026.</p>
        </aside>
      )}
      <div className="px-4 md:px-7 py-10 md:py-12">
        <h2 className="font-serif text-2xl text-charcoal mb-5 leading-tight">
          About the Sauna Scene in {cityFullName}
        </h2>
        <div className="space-y-4 mb-10">
          {content.intro.map((paragraph, i) => (
            <p
              key={i}
              className="text-[15px] leading-relaxed text-charcoal"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="border border-light-border rounded-sm bg-white p-5 mb-10">
          <p className="text-[11px] uppercase tracking-wider text-warm-gray mb-2">
            What to Bring
          </p>
          <h3 className="font-serif text-xl text-charcoal mb-2">
            A KOMMA Sauna Hat
          </h3>
          <p className="text-[14px] leading-relaxed text-warm-gray mb-4">
            A sauna hat protects your hair and helps regulate head temperature
            during longer sessions — a staple in Russian and Finnish sauna
            traditions. KOMMA makes a double-layered Japanese cotton sauna
            hat designed for real bathhouse use.
          </p>
          <a
            href={KOMMA_PRODUCT_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-blue hover:text-charcoal transition-colors"
          >
            Shop KOMMA <span aria-hidden="true">›</span>
          </a>
        </div>

        <h2 className="font-serif text-2xl text-charcoal mb-3 leading-tight">
          Frequently Asked Questions
        </h2>
        <div>
          {content.faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} defaultOpen={i === 0} />
          ))}
        </div>

        {/* Related cities — descriptive anchor text builds the internal link
            graph that signals to crawlers these pages are worth indexing. */}
        <div className="mt-10 pt-8 border-t border-light-border">
          <h2 className="font-serif text-2xl text-charcoal mb-5 leading-tight">
            Find Saunas in Other Cities
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {Object.values(CITY_CONFIG)
              .filter((c) => c.slug !== 'all' && c.slug !== citySlug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to={`/city/${c.slug}`}
                  className="text-[14px] text-charcoal hover:text-accent-blue transition-colors"
                >
                  Saunas in {c.fullName} <span aria-hidden="true">›</span>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
