'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/collection', label: 'Collection' },
  { href: '/advisory', label: 'Advisory' },
  { href: '/our-standard', label: 'Our Standard' },
  { href: '/research', label: 'Research' },
  { href: '/owners', label: 'For Owners' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);

  // Close the menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap header-row">
        <Link className="brand" href="/" aria-label="Pregio Crest, home">
          <Image src="/assets/brand/logo.png" alt="Pregio Crest — Signature Real Estate" width={1549} height={631} priority sizes="133px" style={{ height: 54, width: 'auto' }} />
        </Link>
        <nav aria-label="Main">
          <ul className={`site-nav ${open ? 'is-open' : ''}`} id="site-nav">
            {LINKS.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <li key={l.href}>
                  <Link href={l.href} className={active ? 'is-active' : ''} aria-current={active ? 'page' : undefined}>
                    {l.label}
                  </Link>
                </li>
              );
            })}
            <li className="nav-cta-mobile">
              <Link className="btn btn-primary btn-sm" href="/private-circle">
                Join the Private Circle
              </Link>
            </li>
          </ul>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link className="btn btn-primary btn-sm header-cta" href="/private-circle" aria-current={pathname === '/private-circle' ? 'page' : undefined}>
            Private Circle
          </Link>
          <button type="button" className="nav-toggle" aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span>{open ? 'Close' : 'Menu'}</span>
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <line x1="0" y1="1" x2="22" y2="1" />
              <line x1="0" y1="7" x2="22" y2="7" />
              <line x1="6" y1="13" x2="22" y2="13" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
