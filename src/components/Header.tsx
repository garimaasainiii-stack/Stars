import { useState, type MouseEvent } from 'react';
import { ArrowDown, Menu, Orbit, X } from 'lucide-react';
import type { RoutePage } from '../data/archiveData';

interface HeaderProps {
  activePage: RoutePage;
  onNavigate: (page: RoutePage, path?: string) => void;
  onEnquire: () => void;
}

const NAV_ITEMS: { id: RoutePage; label: string; href: string }[] = [
  { id: 'catalogue', label: 'Catalogue', href: '/' },
  { id: 'research', label: 'Research', href: '/research' },
  { id: 'media', label: 'Watch & Listen', href: '/watch-and-listen' },
  { id: 'enquiry', label: 'Enquiry', href: '/enquiry' },
];

export function Header({ activePage, onNavigate, onEnquire }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCatalogueActive = activePage === 'catalogue' || activePage === 'specimen';

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: RoutePage,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page, href);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, 'catalogue', '/')}
          className="inline-flex items-center gap-2.5 text-on-surface hover:text-primary transition-colors whitespace-nowrap shrink-0"
        >
          <Orbit className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
          <span className="font-headline text-[18px] font-semibold tracking-tight leading-none">
            BEYOND EARTH
          </span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active =
              item.id === 'catalogue' ? isCatalogueActive : activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id, item.href)}
                className={`font-label text-[13px] font-semibold tracking-[0.04em] py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  active
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/enquiry"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setMobileOpen(false);
              onEnquire();
            }}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] transition-colors hover:bg-primary-container hover:border-primary-container hover:text-on-surface whitespace-nowrap shrink-0"
          >
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Partner &amp; Enquire</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant text-on-surface hover:border-primary transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-surface-container-lowest border-t border-outline-variant px-6 py-4 flex flex-col gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.id === 'catalogue' ? isCatalogueActive : activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id, item.href)}
                className={`text-left px-3 py-2.5 rounded-sm font-label text-[14px] font-semibold transition-colors ${
                  active
                    ? 'bg-surface-container-low text-primary border border-primary'
                    : 'text-on-surface-variant border border-transparent hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/enquiry"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setMobileOpen(false);
              onEnquire();
            }}
            className="sm:hidden mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-on-primary rounded-sm font-label text-[13px] font-semibold tracking-[0.04em]"
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
            <span>Partner &amp; Enquire</span>
          </a>
        </nav>
      )}
    </header>
  );
}
