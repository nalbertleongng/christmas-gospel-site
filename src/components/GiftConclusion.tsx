import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Gift, Heart, Sparkles } from 'lucide-react';
import { SiteStrings } from '../data/storyContent';

interface GiftConclusionProps {
  strings: SiteStrings;
}

export const GiftConclusion: React.FC<GiftConclusionProps> = ({ strings }) => {
  const [expanded, setExpanded] = useState(false);
  const c = strings.conclusion;

  return (
    <section id="chapter-6" className="relative z-10 scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/90">
            {c.eyebrow}
          </p>
          <h2 className="mt-2 font-story text-3xl font-bold tracking-wide text-gold-100 sm:text-4xl">
            {c.title}
          </h2>
        </div>

        {/* Chapter 6 Illustration */}
        <figure className="golden-glow mb-9 overflow-hidden rounded-2xl border border-gold-300/30 bg-midnight-900">
          <picture>
            <source srcSet="./images/ch6-gift.webp" type="image/webp" />
            <img
              src="./images/ch6-gift.jpg"
              alt="窗邊燭光與繫上紅色絲帶的聖誕禮物，窗外是閃耀星光的伯利恆夜空"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </picture>
        </figure>

        {/* Featured Core Message */}
        <div className="relative overflow-hidden rounded-3xl border border-gold-300/35 bg-gradient-to-b from-midnight-800/90 to-midnight-900/95 px-6 py-9 text-center shadow-[0_12px_48px_rgba(234,179,75,0.12)] sm:px-10 sm:py-12">
          <Sparkles className="mx-auto mb-4 h-6 w-6 text-gold-300" aria-hidden="true" />
          <div className="space-y-1.5 font-story text-xl font-semibold leading-relaxed text-gold-100 sm:text-2xl">
            {c.featuredLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <p className="mt-5 font-story text-2xl font-bold text-gold-300 sm:text-3xl">
            {c.featuredEmphasis}
          </p>
        </div>

        {/* Warm Personal Closing */}
        <div className="mt-8 space-y-4 text-base leading-[1.9] text-gold-100/90 sm:text-[17px]">
          {c.closingParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Gentle, Zero-Pressure Optional Invitation */}
        <div className="mt-9 rounded-2xl border border-gold-300/20 bg-midnight-900/70 p-5 backdrop-blur-sm sm:p-6">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="flex w-full items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-300/30 bg-gold-400/15">
                <Gift className="h-5 w-5 text-gold-300" aria-hidden="true" />
              </span>
              <span className="font-story text-base font-semibold text-gold-100 sm:text-lg">
                {expanded ? c.learnMoreClose : c.learnMoreToggle}
              </span>
            </div>
            {expanded ? (
              <ChevronUp className="h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
            )}
          </button>

          {expanded && (
            <div className="mt-5 space-y-5 border-t border-gold-300/15 pt-5">
              <p className="text-sm leading-relaxed text-gold-200/85">{c.learnMoreIntro}</p>

              <div className="grid gap-3.5 sm:grid-cols-3">
                {c.learnMoreCards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-gold-300/15 bg-midnight-950/65 p-4"
                  >
                    <h3 className="font-story text-sm font-semibold text-gold-200">{card.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-gold-100/80">{card.body}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-gold-300/25 bg-gold-400/10 p-4 sm:p-5">
                <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-gold-300">
                  <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{c.gentlePrayerTitle}</span>
                </div>
                <p className="font-story text-sm leading-relaxed text-gold-100 sm:text-base">
                  {c.gentlePrayerText}
                </p>
              </div>

              <p className="text-center text-xs text-gold-200/70">{c.noPressureNote}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
