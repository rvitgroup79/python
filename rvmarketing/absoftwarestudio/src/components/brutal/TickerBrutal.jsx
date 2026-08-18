// Platforms we build on, running as a hard-edged marquee. Icons are the same
// local Simple Icons SVGs the rest of the site uses; the label carries the
// meaning, so a missing icon costs nothing.
const platforms = [
  { label: 'Shopify', icon: 'shopify-7AB55C' },
  { label: 'WooCommerce', icon: 'woocommerce-96588A' },
  { label: 'BigCommerce', icon: 'bigcommerce-121118' },
  { label: 'PrestaShop', icon: 'prestashop-DF0067' },
  { label: 'WordPress', icon: 'wordpress-21759B' },
  { label: 'Webflow', icon: 'webflow-146EF5' },
  { label: 'Squarespace', icon: 'squarespace-111111' },
  { label: 'Wix', icon: 'wix-0C6EFC' },
  { label: 'React', icon: 'react-61DAFB' },
  { label: 'Next.js', icon: 'nextdotjs-111111' },
  { label: 'Node.js', icon: 'nodedotjs-5FA04E' },
  { label: 'Python', icon: 'python-3776AB' },
  { label: 'Laravel', icon: 'laravel-FF2D20' },
  { label: 'PostgreSQL', icon: 'postgresql-4169E1' },
  { label: 'Flutter', icon: 'flutter-02569B' },
  { label: 'Swift / iOS', icon: 'apple-000000' },
  { label: 'Kotlin / Android', icon: 'android-3DDC84' },
  { label: 'Zoho', icon: 'zoho-226DB4' },
  { label: 'Odoo', icon: 'odoo-714B67' },
  { label: 'HubSpot', icon: 'hubspot-FF7A59' },
  { label: 'Mailchimp', icon: 'mailchimp-FFB81C' },
  { label: 'Brevo', icon: 'brevo-0B996E' },
  { label: 'Zapier', icon: 'zapier-FF4F00' },
  { label: 'Gemini', icon: 'googlegemini-8E75B2' },
  { label: 'Perplexity', icon: 'perplexity-1FB8CD' },
  { label: 'Google Ads', icon: 'googleads-4285F4' },
  { label: 'Semrush', icon: 'semrush-FF642D' },
  { label: 'Meta Ads', icon: 'meta-0467DF' }
];

function Row({ items }) {
  return (
    <>
      {items.map((p, idx) => (
        <span
          key={`${p.label}-${idx}`}
          className="b-label flex flex-shrink-0 items-center gap-3 border-r-2 border-paper/20 px-7 py-4 text-paper"
        >
          <img
            src={`/icons/${p.icon}.svg`}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 flex-shrink-0 brightness-0 invert"
            loading="lazy"
            width="16"
            height="16"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {p.label}
        </span>
      ))}
    </>
  );
}

function TickerBrutal() {
  return (
    <section aria-label="Platforms we build on" className="border-b-2 border-ink bg-ink">
      <div className="b-ticker overflow-hidden">
        <div className="b-ticker-track animate-ticker">
          {/* Duplicated once — the keyframe translates exactly -50%. */}
          <Row items={platforms} />
          <Row items={platforms} />
        </div>
      </div>
    </section>
  );
}

export default TickerBrutal;
