import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, PlayCircle, Search, X } from 'lucide-react';
import {
  SPECIMENS,
  MONOGRAPHS,
  type SpecimenCategory,
  type EnquiryTrack,
} from '../data/archiveData';
import { SafeImage } from './SafeImage';
import { FaqSection } from './FaqSection';
import { CATALOGUE_FAQS } from '../utils/seo';

interface CatalogueViewProps {
  onOpenSpecimen: (slug: string) => void;
  onOpenResearch: (monographIndex?: number) => void;
  onOpenMedia: () => void;
  onOpenEnquiry: (track?: EnquiryTrack, context?: string) => void;
}

const CATEGORIES: SpecimenCategory[] = [
  'All Specimens',
  'Planets & Worlds',
  'Deep Space',
  'Missions & Crew',
];

export function CatalogueView({
  onOpenSpecimen,
  onOpenResearch,
  onOpenMedia,
  onOpenEnquiry,
}: CatalogueViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<SpecimenCategory>('All Specimens');
  const [searchQuery, setSearchQuery] = useState('');

  const featured = SPECIMENS[0]; // Mars & Jezero Crater

  const filteredSpecimens = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPECIMENS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All Specimens' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.catalogCode.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keyInstrument.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="flex-1">
      {/* Split Observatory Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-12 border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
              Archive &amp; Discovery Hub · Verified Specimens
            </span>
            <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
              Explore the Universe, Discover the Unknown
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-on-surface-variant max-w-prose">
              Curated celestial dossiers, peer-reviewed astrophysics monographs, documentary screenings, and direct academic partnership routing in one open observatory archive.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`/specimen/${featured.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpenSpecimen(featured.slug);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
              >
                <span>Inspect Featured Dossier</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="/research/black-holes"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpenResearch(0);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-surface-container-lowest text-on-surface rounded-sm border border-outline font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-surface-container hover:border-primary transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>Read Monographs</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenSpecimen(featured.slug)}
            className="lg:col-span-6 group text-left bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden hover:border-primary transition-colors flex flex-col"
          >
            <div className="relative flex-1 min-h-[260px] lg:min-h-[320px] overflow-hidden">
              <SafeImage
                src={featured.image}
                alt={featured.imageAlt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary tabular-nums">
                    Featured · {featured.catalogCode}
                  </span>
                  <span className="font-headline text-[22px] font-semibold text-on-surface leading-tight">
                    {featured.title}
                  </span>
                </div>
                <span className="font-mono text-[12px] tracking-[0.04em] uppercase text-on-surface tabular-nums whitespace-nowrap shrink-0">
                  {featured.distanceLabel} →
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Full-Width 4-Column Archive Index Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
              Indexed Specimens
            </span>
            <span className="font-headline text-[24px] font-semibold text-primary tabular-nums">
              6 Dossiers
            </span>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
              Research Monographs
            </span>
            <span className="font-headline text-[24px] font-semibold text-secondary tabular-nums">
              {MONOGRAPHS.length} Papers
            </span>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
              Media &amp; Briefings
            </span>
            <span className="font-headline text-[24px] font-semibold text-on-surface tabular-nums">
              5 Programs
            </span>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
              Enquiry Desk SLA
            </span>
            <span className="font-headline text-[24px] font-semibold text-tertiary tabular-nums">
              2 Days
            </span>
          </div>
        </div>
      </section>

      {/* Filterable Specimen Catalogue Grid */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-outline-variant">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
              Space Catalogue
            </span>
            <h2 className="font-headline text-[30px] sm:text-[34px] leading-[1.18] tracking-[-0.015em] font-bold text-on-surface">
              Curated Celestial &amp; Mission Dossiers
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Box */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search specimens or instruments"
                aria-label="Search specimens"
                className="w-full sm:w-64 pl-9 pr-8 py-2 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm font-body text-[14px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter specimens by category"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-sm border font-label text-[13px] font-semibold tracking-[0.03em] transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-outline hover:text-on-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredSpecimens.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-3">
            <p className="font-headline text-[18px] text-on-surface">
              No specimens matched your filter.
            </p>
            <p className="font-body text-[14px] text-on-surface-variant">
              Try clearing your search term or selecting a broader catalogue category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Specimens');
                setSearchQuery('');
              }}
              className="mt-1 px-4 py-2 bg-surface-container-low border border-outline rounded-sm font-label text-[13px] font-semibold text-on-surface hover:border-primary transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredSpecimens.map((specimen) => (
              <article
                key={specimen.slug}
                className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between hover:border-outline transition-colors group"
              >
                <div>
                  <a
                    href={`/specimen/${specimen.slug}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onOpenSpecimen(specimen.slug);
                    }}
                    className="block w-full overflow-hidden border-b border-outline-variant"
                    aria-label={`Open ${specimen.title} dossier`}
                  >
                    <SafeImage
                      src={specimen.image}
                      alt={specimen.imageAlt}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </a>
                  <div className="p-6 flex flex-col gap-2">
                    <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary tabular-nums">
                      {specimen.category} · {specimen.distanceLabel}
                    </span>
                    <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                      <a
                        href={`/specimen/${specimen.slug}`}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          onOpenSpecimen(specimen.slug);
                        }}
                        className="text-left hover:text-primary transition-colors"
                      >
                        {specimen.title}
                      </a>
                    </h3>
                    <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
                      {specimen.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-3">
                  <span className="font-mono text-[12px] text-on-surface-variant truncate">
                    {specimen.keyInstrument}
                  </span>
                  <a
                    href={`/specimen/${specimen.slug}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onOpenSpecimen(specimen.slug);
                    }}
                    className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Explore {specimen.shortName}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Secondary Cross-Hub Section: Research + Watch & Listen + Enquiry */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
              Original Monographs · Peer-Reviewed
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface">
              Research &amp; Space Dispatches
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
              Read three flagship long-form papers covering black hole horizons, atmospheric biosignatures, and crewed Mars exploration architectures.
            </p>
          </div>
          <div className="flex flex-col gap-2 border-t border-outline-variant pt-4">
            {MONOGRAPHS.map((m) => (
              <a
                key={m.id}
                href={`/research/${m.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpenResearch(m.index);
                }}
                className="flex items-center justify-between gap-3 py-1.5 text-left font-label text-[13px] font-semibold text-on-surface hover:text-primary transition-colors"
              >
                <span className="truncate">
                  {m.code.replace('MONOGRAPH ', '')}. {m.shortTitle}
                </span>
                <span className="font-mono text-[12px] font-normal text-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                  {m.readTime}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
              Media Lab · Audio &amp; Quizzes
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface">
              Watch, Listen &amp; Test Your Knowledge
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
              Preview 4K documentaries, explore mission scientist interviews, and take our interactive cosmic knowledge check.
            </p>
          </div>
          <a
            href="/watch-and-listen"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onOpenMedia();
            }}
            className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
          >
            <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Open Watch &amp; Listen →</span>
          </a>
        </div>

        <div className="lg:col-span-3 bg-surface-container-low border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-tertiary">
              Direct Conversion Desk
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface">
              Partner With Our Curators
            </h2>
            <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
              Request datasets, classroom packs, or documentary screening licenses with a 2-business-day response SLA.
            </p>
          </div>
          <a
            href="/enquiry"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onOpenEnquiry('Educational Partnerships');
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
          >
            Open Enquiry Hub
          </a>
        </div>
      </section>

      <FaqSection
        heading="Frequently Asked Questions About BEYOND EARTH"
        items={CATALOGUE_FAQS}
      />
    </main>
  );
}
