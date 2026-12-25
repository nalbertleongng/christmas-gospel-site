import React from 'react';
import { SiteStrings } from '../data/storyContent';

interface FooterProps {
  strings: SiteStrings;
}

export const Footer: React.FC<FooterProps> = ({ strings }) => {
  return (
    <footer className="relative z-10 border-t border-gold-300/15 bg-midnight-950 py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="type-body font-story text-gold-100">{strings.footer.blessing}</p>

        <div className="mt-6 max-w-[65ch] space-y-2">
          <p className="type-sm font-medium text-gold-200">{strings.footer.accuracyTitle}</p>
          <p className="type-sm text-muted">{strings.footer.accuracyText}</p>
        </div>

        <p className="type-sm mt-8 text-muted">{strings.footer.copyright}</p>
      </div>
    </footer>
  );
};
