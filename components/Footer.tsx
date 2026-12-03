import Image from 'next/image';
import Link from 'next/link';
import { getSite } from '@/lib/content';
import { Ph, Todo } from './Ph';

const label = { fontSize: 11, color: '#D4AF63' } as const;

export async function Footer() {
  const site = await getSite();
  return (
    <footer className="site-footer on-dark">
      <div className="wrap" style={{ paddingTop: 96, paddingBottom: 44, display: 'flex', flexDirection: 'column', gap: 56 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))', gap: '48px 40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <Link href="/" aria-label="Pregio Crest, home" style={{ display: 'inline-flex' }}>
              <Image src="/assets/brand/logo-reversed.png" alt="Pregio Crest — Signature Real Estate" width={1549} height={631} sizes="187px" style={{ height: 76, width: 'auto' }} />
            </Link>
            <p className="small" style={{ maxWidth: 280 }}>
              Advisory and brokerage for India&apos;s rare homes. Transactions of ₹5 crore and above.
            </p>
            <p className="eyebrow on-dark" style={{ fontSize: 11 }}>
              {site.promise}
            </p>
          </div>
          <nav aria-label="Explore" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="h4" style={label}>
              Explore
            </p>
            <ul className="foot-list">
              <li><Link href="/collection">The Signature Collection</Link></li>
              <li><Link href="/advisory">Advisory services</Link></li>
              <li><Link href="/our-standard">Our Standard</Link></li>
              <li><Link href="/research">Research</Link></li>
            </ul>
          </nav>
          <nav aria-label="The firm" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="h4" style={label}>
              The firm
            </p>
            <ul className="foot-list">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/owners">For Owners</Link></li>
              <li><Link href="/private-circle">Private Circle</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="h4" style={label}>
              Legal
            </p>
            <ul className="foot-list">
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/terms">Terms of use</Link></li>
              <li><Link href="/disclaimer">Disclaimer</Link></li>
            </ul>
            <p className="h4" style={{ ...label, marginTop: 10 }}>
              Follow
            </p>
            <ul className="foot-list" style={{ flexDirection: 'row', gap: 24 }}>
              <li><a href={site.social.linkedin} rel="noopener">LinkedIn</a></li>
              <li><a href={site.social.instagram} rel="noopener">Instagram</a></li>
            </ul>
          </div>
        </div>
        <hr className="rule-full" />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px 40px', alignItems: 'baseline' }}>
          <p className="small">
            RERA agent registration:{' '}
            {site.rera.map((r, i) => (
              <span key={i}>
                {i > 0 && ' · '}
                <Ph>{r}</Ph>
              </span>
            ))}
          </p>
          <p className="small">© {new Date().getFullYear()} Pregio Crest. All rights reserved.</p>
        </div>
        <p className="small" style={{ fontSize: 12.5, maxWidth: 980 }}>
          Information on this website is general guidance. It is not an offer, a contract or investment advice. Prices and exact locations are shared only with
          verified members, and every transaction is subject to due diligence and documentation. <Todo>[Legal to review]</Todo>
        </p>
      </div>
    </footer>
  );
}
