import React from 'react';
import { ArrowDown } from 'lucide-react';
import { SiteStrings } from '../data/storyContent';

interface HeroSectionProps {
  strings: SiteStrings;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ strings }) => {
  const handleStart = () => {
    const el = document.getElementById('chapter-1');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden"
    >
      {/* Full-bleed opening Bethlehem illustration reaching y = 0 */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source srcSet="./images/ch1-bethlehem.webp" type="image/webp" />
          <img
            src="./images/ch1-bethlehem.jpg"
            alt={strings.chapters[0].imageAlt || strings.heroTitle}
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
          />
        </picture>
        {/* Horizon-only scrim keeps starlight and village luminous */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,#070E1F_0%,rgba(7,14,31,0.82)_32%,rgba(7,14,31,0.16)_62%,rgba(7,14,31,0.34)_100%)]"
        />
      </div>

      {/* Monumental lower-horizon display composition */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
        <div className="max-w-3xl">
          <h1 className="hero-enter font-story text-[clamp(2.75rem,7.5vw,6rem)] font-bold leading-[1.06] tracking-[-0.02em] text-gold-100">
            {strings.heroTitle}
          </h1>

          <p className="hero-enter-delay type-body mt-5 max-w-[44ch] text-gold-100/90">
            {strings.heroSubtitle}
          </p>

          <div className="hero-enter-delay mt-8">
            <button
              type="button"
              onClick={handleStart}
              className="type-body inline-flex items-center gap-2.5 rounded-full bg-gold-300 px-7 py-3 font-medium text-midnight-950 transition-colors duration-200 ease-out hover:bg-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-100 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950"
            >
              <span>{strings.heroPrimaryCta}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
