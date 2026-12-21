import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Trash2, X } from 'lucide-react';
import { ENQUIRY_TRACKS, type EnquiryTrack } from '../data/archiveData';
import { FaqSection } from './FaqSection';
import { ENQUIRY_FAQS } from '../utils/seo';

interface LoggedEnquiry {
  refId: string;
  track: EnquiryTrack;
  name: string;
  institution: string;
  email: string;
  brief: string;
  submittedAt: string;
}

const STORAGE_KEY = 'beyond_earth_enquiries_v1';

interface EnquiryViewProps {
  initialTrack?: EnquiryTrack;
  initialContext?: string;
  onClearContext: () => void;
}

function loadSavedEnquiries(): LoggedEnquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function EnquiryView({
  initialTrack,
  initialContext,
  onClearContext,
}: EnquiryViewProps) {
  const [selectedTrack, setSelectedTrack] = useState<EnquiryTrack>(
    initialTrack ?? 'Educational Partnerships'
  );
  const [name, setName] = useState('');
  const [institution, setInstitution] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState(initialContext ?? '');
  const [lastSubmitted, setLastSubmitted] = useState<LoggedEnquiry | null>(null);
  const [savedEnquiries, setSavedEnquiries] = useState<LoggedEnquiry[]>(() =>
    loadSavedEnquiries()
  );

  useEffect(() => {
    if (initialTrack) setSelectedTrack(initialTrack);
  }, [initialTrack]);

  useEffect(() => {
    if (initialContext) setBrief(initialContext);
  }, [initialContext]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const refNumber = String(1000 + Math.floor(Math.random() * 8999));
    const entry: LoggedEnquiry = {
      refId: `BE-${refNumber}`,
      track: selectedTrack,
      name: name.trim(),
      institution: institution.trim(),
      email: email.trim(),
      brief: brief.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [entry, ...savedEnquiries].slice(0, 6);
    setSavedEnquiries(updated);
    setLastSubmitted(entry);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setName('');
    setInstitution('');
    setEmail('');
    setBrief('');
    onClearContext();
  };

  const handleClearHistory = () => {
    setSavedEnquiries([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <main className="flex-1">
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Informational Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
              Direct Conversion Desk
            </span>
            <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
              Partner &amp; Enquiry Hub
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-on-surface-variant">
              Instead of checkout or paywalls, every discovery journey on BEYOND EARTH leads here—connecting educators, researchers, broadcasters, and sponsors directly with our team.
            </p>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-1.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
              Response SLA
            </span>
            <p className="font-body text-[15px] leading-[22px] text-on-surface">
              Academic, institutional, and media partnership desks respond within 2 business days.
            </p>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-2.5">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
              Active Tracks
            </span>
            <ul className="flex flex-col gap-1.5 font-body text-[14px] leading-[21px] text-on-surface-variant">
              <li>• Educational Partnerships &amp; Curriculum Kits</li>
              <li>• Research Collaborations &amp; Telemetry Datasets</li>
              <li>• Media, Documentary &amp; Podcast Syndication</li>
              <li>• Advertising, Sponsorships &amp; Events</li>
            </ul>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <form
            id="enquiry-form"
            onSubmit={handleSubmit}
            className="bg-surface-container-lowest border border-outline rounded-md p-6 sm:p-8 flex flex-col gap-6"
          >
            {initialContext && (
              <div className="bg-surface-container-low border border-outline-variant rounded-sm px-4 py-3 flex items-center justify-between gap-3">
                <span className="font-mono text-[12px] text-tertiary truncate">
                  Linked brief: {initialContext}
                </span>
                <button
                  type="button"
                  aria-label="Clear linked context"
                  onClick={() => {
                    onClearContext();
                    setBrief('');
                  }}
                  className="text-on-surface-variant hover:text-on-surface shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <span className="font-label text-[13px] font-semibold tracking-[0.04em] text-on-surface">
                Select enquiry track
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ENQUIRY_TRACKS.map((track) => {
                  const active = selectedTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrack(track.id)}
                      className={`text-left px-4 py-2.5 rounded-sm border font-label text-[13px] font-semibold tracking-[0.03em] transition-colors ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-outline'
                      }`}
                    >
                      {track.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold tracking-[0.04em] text-on-surface">
                  Your name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Elena Vance"
                  className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-sm font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold tracking-[0.04em] text-on-surface">
                  Institution or organization
                </span>
                <input
                  type="text"
                  required
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Royal Observatory Greenwich"
                  className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-sm font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold tracking-[0.04em] text-on-surface">
                Work email
              </span>
              <input
                type="email"
                required
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="curatorial@observatory.org"
                className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-sm font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold tracking-[0.04em] text-on-surface">
                Project or enquiry brief
              </span>
              <textarea
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share your curriculum scope, research dataset request, screening date, or sponsorship goals..."
                className="w-full px-4 py-2.5 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant border border-outline rounded-sm font-body text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
                ROUTING TO: {selectedTrack.toUpperCase()}
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
              >
                Send Partnership Enquiry
              </button>
            </div>

            {lastSubmitted && (
              <div
                role="status"
                className="bg-secondary-container text-on-secondary-container border border-secondary rounded-sm p-4 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-body text-[15px]">
                    Enquiry logged (<span className="font-mono text-[13px]">{lastSubmitted.refId}</span>). Our curatorial desk will follow up within 2 business days.
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.05em] opacity-85">
                    {lastSubmitted.track} · {lastSubmitted.institution}
                  </span>
                </div>
              </div>
            )}
          </form>

          {/* Local Submitted Log */}
          {savedEnquiries.length > 0 && (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Recent Logged Enquiries ({savedEnquiries.length})
                </span>
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant hover:text-error transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear Log</span>
                </button>
              </div>
              <div className="flex flex-col divide-y divide-outline-variant">
                {savedEnquiries.map((item) => (
                  <div key={item.refId} className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-[13px] font-semibold text-on-surface">
                        {item.institution} · {item.name}
                      </span>
                      <span className="font-mono text-[11px] uppercase text-primary tabular-nums">
                        {item.refId} · {item.submittedAt}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase text-secondary">
                      {item.track}
                    </span>
                    <p className="font-body text-[13px] text-on-surface-variant line-clamp-2">
                      {item.brief}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <FaqSection
        heading="Frequently Asked Questions About Partnerships"
        items={ENQUIRY_FAQS}
      />
    </main>
  );
}
