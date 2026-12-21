import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import {
  MONOGRAPHS,
  SPECIMENS,
  type SpecimenItem,
  type EnquiryTrack,
} from '../data/archiveData';
import { SafeImage } from './SafeImage';
import { FaqSection } from './FaqSection';
import { getSpecimenFaqs } from '../utils/seo';

interface SpecimenDetailViewProps {
  specimen: SpecimenItem;
  onBackToCatalogue: () => void;
  onSelectSpecimen: (slug: string) => void;
  onOpenResearch: (monographIndex: number) => void;
  onOpenEnquiry: (track?: EnquiryTrack, context?: string) => void;
}

export function SpecimenDetailView({
  specimen,
  onBackToCatalogue,
  onSelectSpecimen,
  onOpenResearch,
  onOpenEnquiry,
}: SpecimenDetailViewProps) {
  const currentIndex = SPECIMENS.findIndex((s) => s.slug === specimen.slug);
  const prevSpecimen = SPECIMENS[(currentIndex - 1 + SPECIMENS.length) % SPECIMENS.length];
  const nextSpecimen = SPECIMENS[(currentIndex + 1) % SPECIMENS.length];

  return (
    <main className="flex-1">
      {/* Contextual Breadcrumb & Specimen Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-6 pb-8 border-b border-outline-variant">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onBackToCatalogue();
            }}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </a>
          <span className="font-mono text-[12px] text-on-surface-variant" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary tabular-nums">
            {specimen.catalogCode}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
              {specimen.kicker}
            </span>
            <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
              {specimen.title}
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-on-surface-variant max-w-prose">
              {specimen.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="/enquiry"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpenEnquiry(
                    'Educational Partnerships',
                    `Dataset & curriculum enquiry for ${specimen.title} (${specimen.catalogCode}).`
                  );
                }}
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
              >
                Enquire on Dataset &amp; Curriculum
              </a>
              <a
                href={`/research/${(MONOGRAPHS[specimen.relatedMonographIndex] ?? MONOGRAPHS[0]).id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onOpenResearch(specimen.relatedMonographIndex);
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-surface-container-lowest text-on-surface rounded-sm border border-outline font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-surface-container hover:border-primary transition-colors whitespace-nowrap shrink-0"
              >
                {specimen.relatedMonographLabel}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden">
            <SafeImage
              src={specimen.image}
              alt={specimen.imageAlt}
              className="w-full h-72 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Verified Telemetry Readout */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-outline-variant">
        <div className="flex flex-col gap-1.5 mb-6">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
            Verified Telemetry
          </span>
          <h2 className="font-headline text-[28px] sm:text-[34px] leading-[1.18] tracking-[-0.015em] font-bold text-on-surface">
            Planetary &amp; Atmospheric Parameters
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specimen.telemetry.map((metric) => {
            const valueColor =
              metric.accent === 'primary'
                ? 'text-primary'
                : metric.accent === 'secondary'
                  ? 'text-secondary'
                  : 'text-on-surface';
            return (
              <div
                key={metric.label}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-1.5"
              >
                <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  {metric.label}
                </span>
                <span
                  className={`font-headline text-[24px] leading-[30px] font-semibold tabular-nums ${valueColor}`}
                >
                  {metric.value}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Logs & Curatorial Enquiry */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-outline-variant">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
            Mission Logs
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface">
            Active {specimen.shortName} Exploration Milestones
          </h2>

          {specimen.milestones.map((log) => {
            const statusColor =
              log.statusAccent === 'primary'
                ? 'text-primary'
                : log.statusAccent === 'tertiary'
                  ? 'text-tertiary'
                  : 'text-secondary';
            return (
              <div
                key={log.title}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                    {log.title}
                  </span>
                  <span
                    className={`font-mono text-[12px] tracking-[0.06em] uppercase tabular-nums ${statusColor}`}
                  >
                    {log.status}
                  </span>
                </div>
                <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
                  {log.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-4">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
            Curatorial Enquiry
          </span>
          <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface text-balance">
            {specimen.enquiryHeadline}
          </h3>
          <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
            {specimen.enquiryCopy}
          </p>
          <a
            href={specimen.referenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.04em] text-tertiary hover:underline"
          >
            <span>Primary Source: {specimen.referenceLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <a
            href="/enquiry"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onOpenEnquiry(
                'Research Collaborations',
                `Imagery & briefing request for ${specimen.title} (${specimen.catalogCode}).`
              );
            }}
            className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
          >
            Go to Partner &amp; Enquiry Hub →
          </a>
        </div>
      </section>

      <FaqSection
        heading={`Questions About ${specimen.shortName}`}
        items={getSpecimenFaqs(specimen)}
      />

      {/* Specimen Stepper Navigation */}
      <section className="max-w-7xl mx-auto px-6 py-8 border-t border-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <a
          href={`/specimen/${prevSpecimen.slug}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onSelectSpecimen(prevSpecimen.slug);
          }}
          className="inline-flex items-center gap-3 text-left px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-sm hover:border-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <div className="flex flex-col">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant">
              Previous Specimen
            </span>
            <span className="font-headline text-[15px] font-semibold text-on-surface">
              {prevSpecimen.title}
            </span>
          </div>
        </a>

        <a
          href={`/specimen/${nextSpecimen.slug}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onSelectSpecimen(nextSpecimen.slug);
          }}
          className="inline-flex items-center justify-end gap-3 text-right px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-sm hover:border-primary transition-colors"
        >
          <div className="flex flex-col">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant">
              Next Specimen
            </span>
            <span className="font-headline text-[15px] font-semibold text-on-surface">
              {nextSpecimen.title}
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
