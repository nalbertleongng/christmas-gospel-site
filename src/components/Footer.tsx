import React from 'react';
import { Sparkles } from 'lucide-react';
import { SiteStrings } from '../data/storyContent';

interface FooterProps {
  strings: SiteStrings;
}

export const Footer: React.FC<FooterProps> = ({ strings }) => {
  return (
    <footer className="relative z-10 border-t border-gold-300/15 bg-midnight-950/95 py-12 text-center">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <Sparkles className="mx-auto mb-3 h-5 w-5 text-gold-300/80" aria-hidden="true" />
        <p className="font-story text-base text-gold-100 sm:text-lg">{strings.footer.blessing}</p>

        <div className="mt-6 rounded-2xl border border-gold-300/15 bg-midnight-900/60 p-4 text-left text-xs leading-relaxed text-gold-200/75">
          <p className="font-semibold text-gold-200">{strings.footer.accuracyTitle}</p>
          <p className="mt-1">{strings.footer.accuracyText}</p>
        </div>

        <p className="mt-6 text-xs text-gold-200/55">{strings.footer.copyright}</p>
      </div>
    </footer>
  );
};
