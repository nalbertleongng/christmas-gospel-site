import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SiteStrings } from '../data/storyContent';

interface GiftConclusionProps {
  strings: SiteStrings;
}

export const GiftConclusion: React.FC<GiftConclusionProps> = ({ strings }) => {
  const [expanded, setExpanded] = useState(false);
  const c = strings.conclusion;

  return (
    <section id="chapter-6" className="relative z-10 scroll-mt-20 py-16 sm:py-28">
      <div className="mx-auto max-w-6xl border-t border-gold-300/15 px-5 pt-16 sm:px-8 sm:pt-24">
        <h2 className="type-heading font-story font-bold text-gold-100">{c.title}</h2>

        {/* Asymmetric editorial pairing: illustration + core message */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <figure className="overflow-hidden rounded-xl bg-midnight-900 lg:col-span-6">
            <picture>
              <source srcSet="./images/ch6-gift.webp" type="image/webp" />
              <img
                src="./images/ch6-gift.jpg"
                alt={c.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </picture>
          </figure>

          <div className="lg:col-span-6">
            <div className="space-y-1 font-story type-heading font-semibold text-gold-100">
              {c.featuredLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <p className="type-heading mt-4 font-story font-bold text-gold-300">
              {c.featuredEmphasis}
            </p>
          </div>
        </div>

        {/* Warm personal closing prose */}
        <div className="mt-12 max-w-[60ch] space-y-5">
          {c.closingParagraphs.map((p, i) => (
            <p key={i} className="type-body text-gold-100/95">
              {p}
            </p>
          ))}
        </div>

        {/* Borderless hairline optional reflection disclosure */}
        <div className="mt-12 border-b border-t border-gold-300/20">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 ease-out hover:text-gold-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            <span className="type-body font-story font-semibold text-gold-100">
              {expanded ? c.learnMoreClose : c.learnMoreToggle}
            </span>
            {expanded ? (
              <ChevronUp className="h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
            )}
          </button>

          {expanded && (
            <div className="pb-8 pt-2">
              <p className="type-body max-w-[60ch] text-muted">{c.learnMoreIntro}</p>

              <div className="mt-8 grid gap-8 border-t border-gold-300/15 pt-8 md:grid-cols-3">
                {c.learnMoreCards.map((card) => (
                  <div key={card.title}>
                    <h3 className="type-body font-story font-semibold text-gold-200">
                      {card.title}
                    </h3>
                    <p className="type-sm mt-2 text-gold-100/90">{card.body}</p>
                  </div>
                ))}
              </div>

              <blockquote className="mt-10 max-w-[60ch] border-l-2 border-gold-300 pl-5">
                <p className="type-sm font-medium text-gold-300">{c.gentlePrayerTitle}</p>
                <p className="type-body mt-2 font-story text-gold-100">{c.gentlePrayerText}</p>
              </blockquote>

              <p className="type-sm mt-6 text-muted">{c.noPressureNote}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
