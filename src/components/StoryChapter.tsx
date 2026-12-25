import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Heart, Infinity as InfinityIcon, Info, ShieldCheck, Sun } from 'lucide-react';
import { ChapterData, GospelPillar, SiteStrings } from '../data/storyContent';

interface StoryChapterProps {
  chapter: ChapterData;
  strings: SiteStrings;
}

const PillarIcon: React.FC<{ icon: GospelPillar['icon'] }> = ({ icon }) => {
  const cls = 'h-5 w-5 text-gold-300';
  switch (icon) {
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'infinity':
      return <InfinityIcon className={cls} aria-hidden="true" />;
  }
};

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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={chapter.id}
      ref={ref}
      className={`story-reveal relative z-10 scroll-mt-20 py-14 sm:py-20 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        {/* Chapter Header */}
        <div className="mb-7 text-center sm:mb-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/90">
            {chapter.eyebrow}
          </p>
          <h2 className="mt-2 font-story text-3xl font-bold tracking-wide text-gold-100 sm:text-4xl">
            {chapter.title}
          </h2>
          <p className="mt-2.5 text-sm text-gold-200/80 sm:text-base">{chapter.subtitle}</p>
        </div>

        {/* Single-scene Illustration (for chapters without dual subScenes) */}
        {!chapter.subScenes && (
          <figure className="golden-glow mb-8 overflow-hidden rounded-2xl border border-gold-300/25 bg-midnight-900">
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
        )}

        {/* Main Narrative Paragraphs */}
        <div className="space-y-4 text-base leading-[1.9] text-gold-100/90 sm:text-[17px]">
          {chapter.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Optional Dual Sub-Scenes (Chapter 4: Shepherds vs Wise Men clearly separated) */}
        {chapter.subScenes && (
          <div className="mt-8 space-y-10">
            {chapter.subScenes.map((scene) => (
              <article
                key={scene.id}
                className="rounded-2xl border border-gold-300/20 bg-midnight-900/75 p-4 backdrop-blur-sm sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-gold-300/35 bg-gold-400/15 px-3 py-1 text-xs font-semibold text-gold-200">
                    {scene.label}
                  </span>
                </div>
                <h3 className="font-story text-xl font-semibold text-gold-100 sm:text-2xl">
                  {scene.title}
                </h3>

                <figure className="golden-glow my-5 overflow-hidden rounded-xl border border-gold-300/20">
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

                <div className="space-y-3.5 text-base leading-[1.85] text-gold-100/90">
                  {scene.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Scripture Card */}
                <blockquote className="mt-5 rounded-xl border-l-4 border-gold-400 bg-midnight-950/75 px-4 py-3.5 sm:px-5">
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-300">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {strings.scriptureLabel} · {scene.scripture.reference}
                    </span>
                  </div>
                  <p className="whitespace-pre-line font-story text-sm leading-relaxed text-gold-100/95 sm:text-base">
                    {scene.scripture.paraphrase}
                  </p>
                  <p className="mt-2 text-[11px] text-gold-200/60">{strings.paraphraseDisclaimer}</p>
                </blockquote>

                {scene.historicalNote && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold-300/15 bg-midnight-800/50 p-3.5 text-xs leading-relaxed text-gold-200/85 sm:text-sm">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                    <p>{scene.historicalNote}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {/* Gospel Meaning Pillars (Chapter 5) */}
        {chapter.pillars && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {chapter.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-gold-300/20 bg-midnight-900/75 p-5 backdrop-blur-sm transition hover:border-gold-300/40"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold-300/30 bg-gold-400/15">
                  <PillarIcon icon={pillar.icon} />
                </div>
                <h3 className="font-story text-lg font-semibold text-gold-100">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gold-100/85">{pillar.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Scripture Card for Single-Scene Chapters */}
        {chapter.scripture && (
          <blockquote className="mt-7 rounded-2xl border border-gold-300/20 border-l-4 border-l-gold-400 bg-midnight-900/85 px-5 py-4 backdrop-blur-sm">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-300">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {strings.scriptureLabel} · {chapter.scripture.reference}
              </span>
            </div>
            <p className="whitespace-pre-line font-story text-sm leading-relaxed text-gold-100/95 sm:text-base">
              {chapter.scripture.paraphrase}
            </p>
            <p className="mt-2 text-[11px] text-gold-200/60">{strings.paraphraseDisclaimer}</p>
          </blockquote>
        )}

        {/* Historical vs Artistic Distinction Note */}
        {chapter.historicalNote && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold-300/15 bg-midnight-800/45 p-3.5 text-xs leading-relaxed text-gold-200/85 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
            <p>{chapter.historicalNote}</p>
          </div>
        )}
      </div>
    </section>
  );
};
