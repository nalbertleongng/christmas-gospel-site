import React, { useState } from 'react';
import { BookOpen, Globe, Menu, Pause, Play, Share2, Sparkles, X } from 'lucide-react';
import { Lang, SiteStrings } from '../data/storyContent';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  scrollProgress: number;
  strings: SiteStrings;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  musicPlaying,
  onToggleMusic,
  scrollProgress,
  strings,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    ...strings.chapters.map((ch) => ({ id: ch.id, label: `${ch.number} · ${ch.title}` })),
    { id: 'chapter-6', label: `06 · ${strings.conclusion.title}` },
    { id: 'share-hub', label: strings.navShare },
  ];

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold-300/15 bg-midnight-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 text-gold-200 transition hover:text-gold-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <Sparkles className="h-4 w-4 text-gold-300" aria-hidden="true" />
          <span className="font-story text-base font-semibold tracking-wide sm:text-lg">
            {strings.brandTitle}
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Music toggle (muted by default) */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicPlaying}
            aria-label={musicPlaying ? strings.musicOn : strings.musicOff}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
              musicPlaying
                ? 'border-gold-300/60 bg-gold-400/20 text-gold-100'
                : 'border-gold-300/20 bg-midnight-800/70 text-gold-200/80 hover:border-gold-300/40 hover:text-gold-100'
            }`}
          >
            {musicPlaying ? (
              <Pause className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
            )}
            <span className="hidden xs:inline sm:inline">
              {musicPlaying ? strings.musicOn : strings.musicOff}
            </span>
          </button>

          {/* Language switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="inline-flex items-center gap-1 rounded-full border border-gold-300/20 bg-midnight-800/70 px-2.5 py-1.5 text-xs font-medium text-gold-200 transition hover:border-gold-300/45 hover:text-gold-100 sm:px-3"
          >
            <Globe className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
            <span>{lang === 'zh' ? 'EN' : '繁體中文'}</span>
          </button>

          {/* Quick share shortcut */}
          <button
            type="button"
            onClick={() => handleNavClick('share-hub')}
            className="hidden items-center gap-1.5 rounded-full bg-gold-400/90 px-3 py-1.5 text-xs font-semibold text-midnight-950 transition hover:bg-gold-300 sm:inline-flex"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{strings.navShare}</span>
          </button>

          {/* Chapters menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={strings.navChapters}
            className="inline-flex items-center gap-1 rounded-full border border-gold-300/25 bg-midnight-800/80 p-1.5 text-gold-200 transition hover:border-gold-300/50 hover:text-gold-100 sm:px-3"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span className="hidden text-xs font-medium sm:inline">{strings.navChapters}</span>
          </button>
        </div>
      </div>

      {/* Scroll reading progress bar */}
      <div className="h-[2px] w-full bg-midnight-800/80">
        <div
          className="h-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-200 transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>

      {/* Collapsible Chapter Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Chapter navigation"
          className="border-t border-gold-300/15 bg-midnight-900/95 px-4 py-4 shadow-2xl backdrop-blur-lg"
        >
          <div className="mx-auto grid max-w-3xl gap-1.5 sm:grid-cols-2">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex items-center gap-2.5 rounded-xl border border-transparent px-3.5 py-2.5 text-left text-sm text-gold-100/90 transition hover:border-gold-300/25 hover:bg-midnight-800/80 hover:text-gold-200"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-gold-300/80" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
