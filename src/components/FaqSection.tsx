import type { FaqItem } from '../utils/seo';

interface FaqSectionProps {
  kicker?: string;
  heading: string;
  items: FaqItem[];
}

export function FaqSection({
  kicker = 'Quick Answers',
  heading,
  items,
}: FaqSectionProps) {
  return (
    <section
      aria-label={heading}
      className="max-w-7xl mx-auto px-6 py-12 border-t border-outline-variant"
    >
      <div className="flex flex-col gap-1.5 mb-6">
        <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-secondary">
          {kicker}
        </span>
        <h2 className="font-headline text-[24px] sm:text-[28px] leading-[1.22] tracking-[-0.01em] font-semibold text-on-surface">
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.question}
            className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2"
          >
            <h3 className="font-headline text-[16px] leading-[22px] font-semibold text-on-surface">
              {item.question}
            </h3>
            <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
