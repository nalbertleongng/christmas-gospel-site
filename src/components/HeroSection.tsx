import React from 'react';
import { ChevronDown, Gift, Sparkles } from 'lucide-react';
import { SiteStrings } from '../data/storyContent';

interface HeroSectionProps {
  strings: SiteStrings;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ strings }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pt-16"
    >
      {/* Full-screen Opening Illustration */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source srcSet="./images/ch1-bethlehem.webp" type="image/webp" />
          <img
            src="./images/ch1-bethlehem.jpg"
            alt={strings.chapters[0].imageAlt}
            className="h-full w-full object-cover object-center scale-[1.02]"
            fetchPriority="high"
          />
        </picture>
        {/* Warm midnight cinematic vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/65 via-midnight-950/35 to-midnight-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_22%,rgba(255,224,132,0.22),transparent_42%)]" />
      </div>

      {/* Hero Foreground */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pb-12 pt-24 text-center sm:pb-16">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-300/35 bg-midnight-900/75 px-4 py-1.5 text-xs font-medium tracking-wider text-gold-200 backdrop-blur-md sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
          <span>{strings.heroBadge}</span>
        </div>

        <h1 className="font-story text-4xl font-bold leading-tight tracking-wide text-gold-100 drop-shadow-[0_4px_24px_rgba(5,9,20,0.85)] sm:text-6xl">
          {strings.heroTitle}
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-gold-100/90 drop-shadow-[0_2px_10px_rgba(5,9,20,0.9)] sm:mt-5 sm:text-lg">
          {strings.heroSubtitle}
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={() => scrollTo('chapter-1')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-300 px-7 py-3.5 text-sm font-semibold text-midnight-950 shadow-[0_8px_28px_rgba(234,179,75,0.35)] transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 sm:w-auto sm:text-base"
          >
            <span>{strings.heroPrimaryCta}</span>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('share-hub')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-300/40 bg-midnight-900/75 px-6 py-3.5 text-sm font-medium text-gold-100 backdrop-blur-md transition hover:border-gold-300/70 hover:bg-midnight-800/85 sm:w-auto sm:text-base"
          >
            <Gift className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>{strings.heroSecondaryCta}</span>
          </button>
        </div>

        <div className="mt-10 flex flex-col items-center gap-1 text-xs tracking-widest text-gold-200/70">
          <span>{strings.scrollHint}</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-gold-300/80" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
