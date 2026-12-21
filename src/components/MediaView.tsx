import { useEffect, useState } from 'react';
import { ExternalLink, Pause, Play, PlayCircle, RotateCcw, Volume2, X } from 'lucide-react';
import {
  DOCUMENTARIES,
  PODCASTS,
  QUIZ_QUESTIONS,
  formatTimeMMSS,
  type DocumentaryItem,
  type EnquiryTrack,
} from '../data/archiveData';
import { SafeImage } from './SafeImage';
import { FaqSection } from './FaqSection';
import { MEDIA_FAQS } from '../utils/seo';

interface MediaViewProps {
  onOpenEnquiry: (track?: EnquiryTrack, context?: string) => void;
}

export function MediaView({ onOpenEnquiry }: MediaViewProps) {
  // Documentary Preview Modal
  const [previewDoc, setPreviewDoc] = useState<DocumentaryItem | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  // Audio Player State
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progressById, setProgressById] = useState<Record<string, number>>({
    'ep-42': 124,
    'ep-41': 68,
  });
  const [openTranscriptId, setOpenTranscriptId] = useState<string | null>(null);

  // Quiz Lab State
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!playingId) return;
    const episode = PODCASTS.find((ep) => ep.id === playingId);
    if (!episode) return;

    const timer = window.setInterval(() => {
      setProgressById((prev) => {
        const nextVal = (prev[playingId] ?? 0) + 1;
        if (nextVal >= episode.durationSeconds) {
          setPlayingId(null);
          return { ...prev, [playingId]: 0 };
        }
        return { ...prev, [playingId]: nextVal };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [playingId]);

  useEffect(() => {
    if (!previewDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDoc]);

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const selectedOption =
    selectedOptionIdx !== null ? currentQuestion.options[selectedOptionIdx] : null;
  const score = Object.values(answeredCorrectly).filter(Boolean).length;

  const handleAnswer = (optIdx: number) => {
    setSelectedOptionIdx(optIdx);
    const isCorrect = currentQuestion.options[optIdx].correct;
    setAnsweredCorrectly((prev) => ({
      ...prev,
      [currentQuestion.id]: isCorrect,
    }));
  };

  const handleNextQuestion = () => {
    setSelectedOptionIdx(null);
    setQuestionIndex((prev) => (prev + 1) % QUIZ_QUESTIONS.length);
  };

  const handleResetQuiz = () => {
    setSelectedOptionIdx(null);
    setQuestionIndex(0);
    setAnsweredCorrectly({});
  };

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-6 border-b border-outline-variant">
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
            Documentaries · Podcasts · Quizzes · Fun Facts
          </span>
          <h1 className="font-headline text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.07] tracking-[-0.025em] font-bold text-on-surface text-balance">
            Watch, Listen &amp; Explore
          </h1>
          <p className="font-body text-[17px] leading-[26px] text-on-surface-variant">
            Stream astronomical documentaries, listen to mission scientist interviews, and test your cosmic knowledge with interactive quizzes.
          </p>
        </div>
      </section>

      {/* Documentaries & Short Films */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-outline-variant">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
              Video Archive
            </span>
            <h2 className="font-headline text-[28px] sm:text-[34px] leading-[1.18] tracking-[-0.015em] font-bold text-on-surface">
              Original Documentaries &amp; Briefings
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenEnquiry(
                'Media & Content Partnerships',
                'Institutional screening license enquiry for BEYOND EARTH documentary archive.'
              )
            }
            className="self-start sm:self-auto font-label text-[13px] font-semibold text-primary hover:underline whitespace-nowrap"
          >
            License for Screening →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {DOCUMENTARIES.map((doc) => {
            const accentClass =
              doc.accent === 'primary'
                ? 'text-primary'
                : doc.accent === 'secondary'
                  ? 'text-secondary'
                  : 'text-tertiary';
            return (
              <article
                key={doc.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewDoc(doc);
                      setActiveChapterIdx(0);
                    }}
                    className="relative block w-full overflow-hidden border-b border-outline-variant"
                    aria-label={`Preview ${doc.title}`}
                  >
                    <SafeImage
                      src={doc.image}
                      alt={doc.imageAlt}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-background/25 group-hover:bg-background/10 transition-colors flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <PlayCircle className="w-11 h-11 text-on-surface/90 drop-shadow" />
                    </div>
                  </button>
                  <div className="p-6 flex flex-col gap-1.5">
                    <span
                      className={`font-mono text-[12px] tracking-[0.06em] uppercase tabular-nums ${accentClass}`}
                    >
                      {doc.formatLabel} · {doc.duration}
                    </span>
                    <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                      {doc.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[19px] text-on-surface-variant">
                      {doc.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(
                        doc.enquiryTrack,
                        `${doc.actionLabel} — ${doc.title} (${doc.duration}).`
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline whitespace-nowrap"
                  >
                    <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{doc.actionLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewDoc(doc);
                      setActiveChapterIdx(0);
                    }}
                    className="font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
                  >
                    Chapters
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Podcasts & Interactive Quiz */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Podcasts */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
            Podcasts &amp; Interviews
          </span>
          <h2 className="font-headline text-[28px] sm:text-[34px] leading-[1.18] tracking-[-0.015em] font-bold text-on-surface">
            BEYOND EARTH Audio Feed
          </h2>

          {PODCASTS.map((ep) => {
            const isPlaying = playingId === ep.id;
            const currentSec = progressById[ep.id] ?? 0;
            const transcriptOpen = openTranscriptId === ep.id;
            const accentClass = ep.accent === 'primary' ? 'text-primary' : 'text-secondary';

            return (
              <div
                key={ep.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[12px] tracking-[0.06em] uppercase tabular-nums ${accentClass}`}
                  >
                    {ep.episodeLabel} · {ep.duration}
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
                    {ep.topic}
                  </span>
                </div>
                <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                  {ep.title}
                </h3>
                <p className="font-body text-[13px] leading-[19px] text-on-surface-variant">
                  {ep.summary}
                </p>

                {/* Interactive Playback Bar */}
                <div className="bg-surface-container-low border border-outline-variant rounded-sm p-3 flex items-center gap-3 mt-1">
                  <button
                    type="button"
                    aria-label={isPlaying ? `Pause ${ep.title}` : `Play preview of ${ep.title}`}
                    onClick={() => setPlayingId(isPlaying ? null : ep.id)}
                    className="w-9 h-9 rounded-sm bg-primary text-on-primary inline-flex items-center justify-center shrink-0 hover:bg-primary-container hover:text-on-surface transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                    )}
                  </button>
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <input
                      type="range"
                      min={0}
                      max={ep.durationSeconds}
                      value={currentSec}
                      aria-label={`Seek position for ${ep.title}`}
                      onChange={(e) =>
                        setProgressById((prev) => ({
                          ...prev,
                          [ep.id]: Number(e.target.value),
                        }))
                      }
                      className="w-full audio-scrubber"
                    />
                    <div className="flex items-center justify-between font-mono text-[11px] text-on-surface-variant tabular-nums">
                      <span>{formatTimeMMSS(currentSec)}</span>
                      <span className="truncate px-2">{ep.guest}</span>
                      <span>{formatTimeMMSS(ep.durationSeconds)}</span>
                    </div>
                  </div>
                  <Volume2 className="w-4 h-4 text-on-surface-variant shrink-0 hidden sm:block" aria-hidden="true" />
                </div>

                {transcriptOpen && (
                  <p className="font-body text-[13px] leading-[20px] text-on-surface bg-surface-container-low border border-outline-variant rounded-sm p-3 italic">
                    {ep.transcriptSnippet}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(
                        ep.enquiryTrack,
                        `${ep.episodeLabel}: ${ep.title} (${ep.topic}).`
                      )
                    }
                    className="font-label text-[13px] font-semibold text-primary hover:underline"
                  >
                    {ep.actionLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenTranscriptId(transcriptOpen ? null : ep.id)}
                    className="font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    {transcriptOpen ? 'Hide Excerpt' : 'Read Excerpt'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Quiz & Fun Fact */}
        <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary">
              Interactive Quiz Lab
            </span>
            <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant tabular-nums">
              Q{questionIndex + 1}/{QUIZ_QUESTIONS.length} · Score {score}/{QUIZ_QUESTIONS.length}
            </span>
          </div>

          <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface">
            Cosmic Knowledge Check
          </h2>

          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
            {currentQuestion.prompt}
          </p>

          <div className="flex flex-col gap-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOptionIdx === idx;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleAnswer(idx)}
                  className={`text-left px-4 py-3 rounded-sm border font-label text-[13px] font-semibold tracking-[0.02em] transition-colors ${
                    isSelected
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary'
                  }`}
                >
                  {opt.label}. {opt.text}
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              role="status"
              className="bg-surface-container-low border border-primary rounded-sm p-4 font-body text-[13px] leading-[20px] text-on-surface"
            >
              {selectedOption.correct
                ? currentQuestion.correctFeedback
                : currentQuestion.incorrectFeedback}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleNextQuestion}
              className="px-4 py-2 bg-surface-container-low border border-outline rounded-sm font-label text-[13px] font-semibold text-on-surface hover:border-primary transition-colors whitespace-nowrap"
            >
              {questionIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question →' : 'First Question'}
            </button>
            <button
              type="button"
              onClick={handleResetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
            <a
              href={
                questionIndex === 0
                  ? 'https://science.nasa.gov/mission/voyager/'
                  : questionIndex === 1
                    ? 'https://science.nasa.gov/mission/mars-2020-perseverance/'
                    : 'https://eventhorizontelescope.org/'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.06em] uppercase text-on-surface-variant hover:text-primary transition-colors tabular-nums"
            >
              <span>FUN FACT: {currentQuestion.funFact}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/enquiry"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onOpenEnquiry(
                  'Educational Partnerships',
                  'Classroom quiz pack & interactive lab curriculum enquiry.'
                );
              }}
              className="font-label text-[13px] font-semibold text-primary hover:underline whitespace-nowrap"
            >
              Get Classroom Quiz Pack →
            </a>
          </div>
        </div>
      </section>

      <FaqSection
        heading="Questions About Documentaries, Podcasts & Quizzes"
        items={MEDIA_FAQS}
      />

      {/* Screening Chapter Preview Modal */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="w-full max-w-2xl bg-surface-container-lowest border border-outline rounded-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <SafeImage
                src={previewDoc.image}
                alt={previewDoc.imageAlt}
                className="w-full h-56 sm:h-64 object-cover border-b border-outline-variant"
              />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setPreviewDoc(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-sm bg-background/80 border border-outline-variant text-on-surface hover:border-primary inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-primary tabular-nums">
                  {previewDoc.formatLabel} · {previewDoc.duration} · {previewDoc.releaseYear} · Dir. {previewDoc.director}
                </span>
                <h3
                  id="doc-modal-title"
                  className="font-headline text-[24px] font-semibold text-on-surface"
                >
                  {previewDoc.title}
                </h3>
              </div>

              <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
                {previewDoc.summary}
              </p>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-on-surface-variant">
                  Chapter Index
                </span>
                {previewDoc.chapters.map((ch, idx) => (
                  <button
                    key={ch.time}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`text-left px-4 py-2.5 rounded-sm border transition-colors flex flex-col gap-0.5 ${
                      activeChapterIdx === idx
                        ? 'bg-surface-container-low border-primary'
                        : 'bg-surface-container-lowest border-outline-variant hover:border-outline'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] text-primary tabular-nums">
                        {ch.time}
                      </span>
                      <span className="font-label text-[13px] font-semibold text-on-surface">
                        {ch.title}
                      </span>
                    </div>
                    <span className="font-body text-[12px] text-on-surface-variant pl-[52px]">
                      {ch.note}
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="px-4 py-2 bg-surface-container-low border border-outline-variant rounded-sm font-label text-[13px] font-semibold text-on-surface hover:border-outline"
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = previewDoc;
                    setPreviewDoc(null);
                    onOpenEnquiry(
                      target.enquiryTrack,
                      `${target.actionLabel} — ${target.title} (${target.duration}).`
                    );
                  }}
                  className="px-5 py-2 bg-primary text-on-primary rounded-sm border border-primary font-label text-[13px] font-semibold tracking-[0.04em] hover:bg-primary-container hover:border-primary-container hover:text-on-surface transition-colors"
                >
                  {previewDoc.actionLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
