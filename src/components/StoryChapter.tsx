import React, { useEffect, useRef, useState } from 'react';
import { BibleQuote, ChapterData, SiteStrings } from '../data/storyContent';

interface StoryChapterProps {
  chapter: ChapterData;
  strings: SiteStrings;
}

const ScriptureBlock: React.FC<{ quote: BibleQuote; strings: SiteStrings }> = ({
  quote,
  strings,
}) => (
  <blockquote className="border-l-2 border-gold-300 pl-5">
    <p className="type-sm font-medium text-gold-300">
      {strings.scriptureLabel} · {quote.reference}
    </p>
    <p className="type-body mt-2 whitespace-pre-line font-story text-gold-100">
      {quote.paraphrase}
    </p>
    <p className="type-sm mt-2 text-muted">{strings.paraphraseDisclaimer}</p>
  </blockquote>
);

export const StoryChapter: React.FC<StoryChapterProps> = ({ chapter, strings }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass = `story-reveal relative z-10 scroll-mt-20 ${visible ? 'is-visible' : ''}`;

  // Chapter 1: Quiet prose prologue framed by generous space and subtle hairlines
  if (chapter.id === 'chapter-1') {
    return (
      <section id={chapter.id} ref={ref} className={`${revealClass} py-20 sm:py-28`}>
        <div className="mx-auto max-w-[60ch] px-5 sm:px-8">
          <h2 className="type-heading font-story font-bold text-gold-100">{chapter.title}</h2>
          <p className="type-body mt-3 text-muted">{chapter.subtitle}</p>
          <div className="mt-8 space-y-5 border-t border-gold-300/20 pt-8">
            {chapter.paragraphs.map((para, i) => (
              <p key={i} className="type-body text-gold-100/95">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Chapter 2: Asymmetric editorial split (image 7 cols, text & scripture 5 cols)
  if (chapter.id === 'chapter-2') {
    return (
      <section id={chapter.id} ref={ref} className={`${revealClass} py-16 sm:py-24`}>
        <div className="mx-auto max-w-6xl border-t border-gold-300/15 px-5 pt-16 sm:px-8 sm:pt-24">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <figure className="overflow-hidden rounded-xl bg-midnight-900 lg:col-span-7">
              <picture>
                <source srcSet={chapter.imageWebp} type="image/webp" />
                <img
                  src={chapter.imageJpg}
                  alt={chapter.imageAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </picture>
            </figure>

            <div className="lg:col-span-5">
              <h2 className="type-heading font-story font-bold text-gold-100">{chapter.title}</h2>
              <p className="type-body mt-3 text-muted">{chapter.subtitle}</p>

              <div className="mt-7 space-y-4">
                {chapter.paragraphs.map((para, i) => (
                  <p key={i} className="type-body max-w-[60ch] text-gold-100/95">
                    {para}
                  </p>
                ))}
              </div>

              {chapter.scripture && (
                <div className="mt-8">
                  <ScriptureBlock quote={chapter.scripture} strings={strings} />
                </div>
              )}

              {chapter.historicalNote && (
                <p className="type-sm mt-6 border-t border-gold-300/15 pt-4 text-muted">
                  {chapter.historicalNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Chapter 3: Wide cinematic illustration stage above 2-column narrative / scripture spread
  if (chapter.id === 'chapter-3') {
    return (
      <section id={chapter.id} ref={ref} className={`${revealClass} py-16 sm:py-24`}>
        <div className="mx-auto max-w-6xl border-t border-gold-300/15 px-5 pt-16 sm:px-8 sm:pt-24">
          <div className="max-w-2xl">
            <h2 className="type-heading font-story font-bold text-gold-100">{chapter.title}</h2>
            <p className="type-body mt-3 text-muted">{chapter.subtitle}</p>
          </div>

          <figure className="mt-9 overflow-hidden rounded-xl bg-midnight-900">
            <picture>
              <source srcSet={chapter.imageWebp} type="image/webp" />
              <img
                src={chapter.imageJpg}
                alt={chapter.imageAlt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </picture>
          </figure>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              {chapter.paragraphs.map((para, i) => (
                <p key={i} className="type-body max-w-[60ch] text-gold-100/95">
                  {para}
                </p>
              ))}
            </div>

            {chapter.scripture && (
              <div className="lg:col-span-5">
                <ScriptureBlock quote={chapter.scripture} strings={strings} />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Chapter 4: Alternating asymmetric editorial spreads (Shepherds vs Wise Men)
  if (chapter.subScenes) {
    return (
      <section id={chapter.id} ref={ref} className={`${revealClass} py-16 sm:py-24`}>
        <div className="mx-auto max-w-6xl border-t border-gold-300/15 px-5 pt-16 sm:px-8 sm:pt-24">
          <div className="max-w-[60ch]">
            <h2 className="type-heading font-story font-bold text-gold-100">{chapter.title}</h2>
            <p className="type-body mt-3 text-muted">{chapter.subtitle}</p>
            <div className="mt-6 space-y-4">
              {chapter.paragraphs.map((para, i) => (
                <p key={i} className="type-body text-gold-100/95">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-14 space-y-16 sm:space-y-24">
            {chapter.subScenes.map((scene, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={scene.id}
                  className={`grid items-start gap-8 lg:grid-cols-12 lg:gap-12 ${
                    idx > 0 ? 'border-t border-gold-300/15 pt-16 sm:pt-20' : ''
                  }`}
                >
                  <figure
                    className={`overflow-hidden rounded-xl bg-midnight-900 lg:col-span-6 ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <picture>
                      <source srcSet={scene.imageWebp} type="image/webp" />
                      <img
                        src={scene.imageJpg}
                        alt={scene.imageAlt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </picture>
                  </figure>

                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                    <h3 className="type-body font-story font-semibold text-gold-200">
                      {scene.title}
                    </h3>
                    <p className="type-sm mt-1 text-muted">{scene.meta}</p>

                    <div className="mt-6 space-y-4">
                      {scene.paragraphs.map((p, i) => (
                        <p key={i} className="type-body max-w-[60ch] text-gold-100/95">
                          {p}
                        </p>
                      ))}
                    </div>

                    <div className="mt-7">
                      <ScriptureBlock quote={scene.scripture} strings={strings} />
                    </div>

                    {scene.historicalNote && (
                      <p className="type-sm mt-6 border-t border-gold-300/15 pt-4 text-muted">
                        {scene.historicalNote}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Chapter 5: Wide stage + 2x2 hairline-divided typographic pillars + CUV scripture
  return (
    <section id={chapter.id} ref={ref} className={`${revealClass} py-16 sm:py-24`}>
      <div className="mx-auto max-w-6xl border-t border-gold-300/15 px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="type-heading font-story font-bold text-gold-100">{chapter.title}</h2>
            <p className="type-body mt-3 text-muted">{chapter.subtitle}</p>
            <div className="mt-7 space-y-4">
              {chapter.paragraphs.map((para, i) => (
                <p key={i} className="type-body max-w-[60ch] text-gold-100/95">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <figure className="overflow-hidden rounded-xl bg-midnight-900 lg:col-span-7">
            <picture>
              <source srcSet={chapter.imageWebp} type="image/webp" />
              <img
                src={chapter.imageJpg}
                alt={chapter.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </picture>
          </figure>
        </div>

        {chapter.pillars && (
          <div className="mt-14 grid border-t border-gold-300/20 sm:grid-cols-2">
            {chapter.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`border-b border-gold-300/20 py-7 sm:py-8 ${
                  idx % 2 === 0 ? 'sm:pr-10' : 'sm:border-l sm:pl-10'
                }`}
              >
                <h3 className="type-body font-story font-semibold text-gold-200">
                  {pillar.title}
                </h3>
                <p className="type-body mt-2 max-w-[52ch] text-gold-100/90">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {chapter.scripture && (
          <div className="mt-12 max-w-[65ch]">
            <ScriptureBlock quote={chapter.scripture} strings={strings} />
          </div>
        )}
      </div>
    </section>
  );
};
