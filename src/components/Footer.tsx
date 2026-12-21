import type { MouseEvent } from 'react';
import type { RoutePage } from '../data/archiveData';

interface FooterProps {
  onNavigate: (page: RoutePage, path?: string) => void;
}

const FOOTER_LINKS: { id: RoutePage; label: string; href: string }[] = [
  { id: 'catalogue', label: 'Catalogue', href: '/' },
  { id: 'research', label: 'Research', href: '/research' },
  { id: 'media', label: 'Watch & Listen', href: '/watch-and-listen' },
  { id: 'enquiry', label: 'Enquiry', href: '/enquiry' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (
    e: MouseEvent<HTMLAnchorElement>,
    page: RoutePage,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page, href);
  };

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-body text-[13px] text-on-surface-variant">
          BEYOND EARTH — Explore the Universe, Discover the Unknown
        </span>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant"
        >
          {FOOTER_LINKS.map((link, idx) => (
            <span key={link.id} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <a
                href={link.href}
                onClick={(e) => handleLink(e, link.id, link.href)}
                className="hover:text-primary transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
