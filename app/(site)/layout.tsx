import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { isPlaceholder } from '@/components/Ph';
import { getSite } from '@/lib/content';
import { siteUrl } from '@/lib/mail';
import { PREVIEW } from '@/lib/preview';

/** Organisation / RealEstateAgent structured data. No Offer or price markup anywhere. */
async function OrganizationJsonLd() {
  const site = await getSite();
  const url = siteUrl();
  const real = (v: string) => (v && !isPlaceholder(v) ? v : undefined);
  const data = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'RealEstateAgent'],
    name: site.name,
    slogan: site.tagline,
    url,
    logo: `${url}/assets/brand/logo.png`,
    image: `${url}/og/default.jpg`,
    email: real(site.contact.email),
    telephone: real(site.contact.phone),
    sameAs: [real(site.social.linkedin), real(site.social.instagram)].filter(Boolean),
    areaServed: { '@type': 'Country', name: 'India' },
  };
  return (
    <script
      type="application/ld+json"
      // JSON-LD: escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pc">
      {PREVIEW && (
        <p className="preview-bar">Design preview. Forms and member sign-in are not active on this site.</p>
      )}
      <Header />
      {children}
      <Footer />
      <OrganizationJsonLd />
    </div>
  );
}
