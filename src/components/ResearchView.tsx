import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { MONOGRAPHS, type EnquiryTrack } from '../data/archiveData';
import { SafeImage } from './SafeImage';
import { FaqSection } from './FaqSection';
import { getMonographFaqs } from '../utils/seo';

interface ResearchViewProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenSpecimen: (slug: string) => void;
  onOpenEnquiry: (track?: EnquiryTrack, context?: string) => void;
}

export function ResearchView({
  activeIndex,
  onSelectIndex,
  onOpenSpecimen,
  onOpenEnquiry,
}: ResearchViewProps) {
  const [citationFormat, setCitationFormat] = useState<'apa' | 'bibtex'>('apa');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const safeIndex = Math.min(Math.max(0, activeIndex), MONOGRAPHS.length - 1);
  const active = MONOGRAPHS[safeIndex];

  const handleCopyCitation = () => {
    const text = citationFormat === 'apa' ? active.citationApa : active.citationBibtex;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(`${active.id}-${citationFormat}`);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-6 border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-2">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
              Original Editorial Monographs · Peer-Reviewed
            </span>
            <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
              Research &amp; Space Dispatches
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-on-surface-variant max-w-prose">
              Three flagship long-form research articles exploring black hole physics, extraterrestrial life, and the future of Mars exploration—paired with citation kits and curriculum licensing.
            </p>
          </div>

          <div className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-md p-5 flex flex-col gap-1.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
              Academic Access
            </span>
            <p className="font-body text-[13px] leading-[19px] text-on-surface-variant">
              Universities and science centers can request full datasets and speaker briefings.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry(
                  'Research Collaborations',
                  'Academic dataset access and speaker briefing request.'
                )
              }
              className="self-start font-label text-[13px] font-semibold text-primary hover:underline mt-1"
            >
              Open Research Desk →
            </button>
          </div>
        </div>
      </section>

      {/* Monograph Selector & Long-Form Reader */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Rail: 3 Flagship Monographs */}
        <aside className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
          {MONOGRAPHS.map((mono) => {
            const isActive = mono.index === safeIndex;
            const accentClass =
              mono.accent === 'primary'
                ? 'text-primary'
                : mono.accent === 'secondary'
                  ? 'text-secondary'
                  : 'text-tertiary';
            return (
              <button
                key={mono.id}
                type="button"
                onClick={() => onSelectIndex(mono.index)}
                className={`text-left rounded-md p-6 flex flex-col gap-1.5 border transition-colors ${
                  isActive
                    ? 'bg-surface-container-low border-primary'
                    : 'bg-surface-container-lowest border-outline-variant hover:border-outline'
                }`}
              >
                <span
                  className={`font-mono text-[12px] tracking-[0.06em] uppercase tabular-nums ${accentClass}`}
                >
                  {mono.code} · {mono.readTime}
                </span>
                <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                  {mono.shortTitle}
                </span>
                <span className="font-body text-[13px] leading-[19px] text-on-surface-variant">
                  {mono.shortSummary}
                </span>
              </button>
            );
          })}

          <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-3">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
              Briefing &amp; Citation
            </span>
            <p className="font-body text-[13px] leading-[19px] text-on-surface-variant">
              Need high-resolution figures or classroom PDF packs for your department?
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenEnquiry(
                  'Research Collaborations',
                  `Research kit request for ${active.code}: ${active.shortTitle}.`
                )
              }
              className="inline-flex items-center justify-center px-4 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors"
            >
              Request Research Kit
            </button>
          </div>
        </aside>

        {/* Right Column: Active Article Reader */}
        <article className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
          <SafeImage
            src={active.image}
            alt={active.imageAlt}
            className="w-full h-72 sm:h-80 object-cover border-b border-outline-variant"
          />

          <div className="p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-outline-variant">
              <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
                {active.kicker}
              </span>
              <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant tabular-nums">
                {active.published}
              </span>
            </div>

            <h2 className="font-headline text-[28px] sm:text-[34px] leading-[1.18] tracking-[-0.015em] font-bold text-on-surface text-balance">
              {active.title}
            </h2>

            <p className="font-body text-[17px] leading-[26px] text-on-surface">
              {active.lead}
            </p>

            {/* Primary Target / Instrument / Reference Scale Panel */}
            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Primary Target
                </span>
                <span className="font-mono text-[13px] text-primary tabular-nums">
                  {active.primaryTarget}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Key Instrument
                </span>
                <span className="font-mono text-[13px] text-on-surface">
                  {active.keyInstrument}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Reference Scale
                </span>
                <span className="font-mono text-[13px] text-on-surface tabular-nums">
                  {active.referenceScale}
                </span>
              </div>
            </div>

            {/* Body Prose */}
            <div className="flex flex-col gap-4 font-body text-[15px] leading-[25px] text-on-surface-variant">
              {active.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Findings */}
            <div className="pt-5 border-t border-outline-variant flex flex-col gap-3">
              <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
                Summary Findings
              </span>
              <ul className="flex flex-col gap-2 font-body text-[14px] leading-[21px] text-on-surface-variant">
                {active.keyFindings.map((finding) => (
                  <li key={finding} className="flex items-start gap-2.5">
                    <span className="font-mono text-primary select-none" aria-hidden="true">
                      –
                    </span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Copyable Citation Box */}
            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-4 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1" role="tablist" aria-label="Citation format">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={citationFormat === 'apa'}
                    onClick={() => setCitationFormat('apa')}
                    className={`px-3 py-1 rounded-sm font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                      citationFormat === 'apa'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    APA
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={citationFormat === 'bibtex'}
                    onClick={() => setCitationFormat('bibtex')}
                    className={`px-3 py-1 rounded-sm font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                      citationFormat === 'bibtex'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    BibTeX
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-primary hover:underline"
                >
                  {copiedId === `${active.id}-${citationFormat}` ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono text-[12px] leading-[18px] text-on-surface-variant whitespace-pre-wrap break-words">
                {citationFormat === 'apa' ? active.citationApa : active.citationBibtex}
              </pre>
            </div>

            {/* Primary Source & Bottom Actions */}
            <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`/specimen/${active.relatedSpecimenSlug}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onOpenSpecimen(active.relatedSpecimenSlug);
                  }}
                  className="font-label text-[13px] font-semibold text-secondary hover:underline whitespace-nowrap"
                >
                  Inspect Related Specimen Dossier →
                </a>
                <a
                  href={active.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[12px] text-tertiary hover:underline whitespace-nowrap"
                >
                  <span>{active.referenceLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
              <a
                href="/enquiry"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpenEnquiry(
                    'Research Collaborations',
                    `Academic licensing enquiry for ${active.title}.`
                  );
                }}
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
              >
                Enquire on Academic Licensing
              </a>
            </div>
          </div>
        </article>
      </section>

      <FaqSection
        heading={`Research Summary: ${active.shortTitle}`}
        items={getMonographFaqs(active)}
      />
    </main>
  );
}
