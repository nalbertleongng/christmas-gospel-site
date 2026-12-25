import React, { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { Lang, SiteStrings } from '../data/storyContent';

interface NavbarProps {
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  scrollProgress: number;
  strings: SiteStrings;
  showShareNav?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onSelectLang,
  musicPlaying,
  onToggleMusic,
  scrollProgress,
  strings,
  showShareNav = false,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    ...strings.chapters.map((ch) => ({ id: ch.id, label: ch.title })),
    { id: 'chapter-6', label: strings.conclusion.title },
    ...(showShareNav ? [{ id: 'share-hub', label: strings.navShare }] : []),
  ];

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const hasSurface = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ease-out ${
        hasSurface
          ? 'border-b border-gold-300/15 bg-midnight-950/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8">
        <a
          href="#top"
          className="whitespace-nowrap font-story text-xl font-bold tracking-tight text-gold-100 transition-colors duration-200 ease-out hover:text-gold-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:text-2xl"
        >
          {strings.brandTitle}
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Desktop single-line section links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            <button
              type="button"
              onClick={() => handleNavClick('chapter-1')}
              className="type-sm whitespace-nowrap text-gold-100/85 transition-colors duration-200 ease-out hover:text-gold-300"
            >
              {strings.navStory}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('chapter-6')}
              className="type-sm whitespace-nowrap text-gold-100/85 transition-colors duration-200 ease-out hover:text-gold-300"
            >
              {strings.navGift}
            </button>
            {showShareNav && (
              <button
                type="button"
                onClick={() => handleNavClick('share-hub')}
                className="type-sm whitespace-nowrap text-gold-100/85 transition-colors duration-200 ease-out hover:text-gold-300"
              >
                {strings.navShare}
              </button>
            )}
          </nav>

          {/* Subtle audio toggle */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicPlaying}
            aria-label={musicPlaying ? strings.musicOn : strings.musicOff}
            title={musicPlaying ? strings.musicOn : strings.musicOff}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gold-100/85 transition-colors duration-200 ease-out hover:bg-gold-300/10 hover:text-gold-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            {musicPlaying ? (
              <Volume2 className="h-[18px] w-[18px] text-gold-300" aria-hidden="true" />
            ) : (
              <VolumeX className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          {/* Connected segmented language switcher */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center overflow-hidden rounded-full border border-gold-300/25 bg-midnight-950/40"
          >
            <button
              type="button"
              onClick={() => onSelectLang('zh')}
              aria-pressed={lang === 'zh'}
              className={`type-sm px-2.5 py-1 transition-colors duration-200 ease-out ${
                lang === 'zh'
                  ? 'bg-gold-300 font-medium text-midnight-950'
                  : 'text-gold-100/85 hover:text-gold-100'
              }`}
            >
              繁中
            </button>
            <button
              type="button"
              onClick={() => onSelectLang('en')}
              aria-pressed={lang === 'en'}
              className={`type-sm px-2.5 py-1 transition-colors duration-200 ease-out ${
                lang === 'en'
                  ? 'bg-gold-300 font-medium text-midnight-950'
                  : 'text-gold-100/85 hover:text-gold-100'
              }`}
            >
              EN
            </button>
          </div>

          {/* Chapters drawer trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={strings.navChapters}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gold-100/85 transition-colors duration-200 ease-out hover:bg-gold-300/10 hover:text-gold-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Reading progress hairline visible once scrolled */}
      <div
        className={`h-[2px] w-full transition-opacity duration-200 ease-out ${
          scrolled ? 'bg-midnight-800/70 opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="h-full bg-gold-300 transition-[width] duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>

      {/* Chapter navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Chapter navigation"
          className="border-t border-gold-300/15 bg-midnight-950/98 px-5 py-6 backdrop-blur-lg sm:px-8"
        >
          <div className="mx-auto grid max-w-4xl gap-y-1 sm:grid-cols-2 sm:gap-x-8">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="type-body border-b border-gold-300/10 py-3 text-left font-story text-gold-100 transition-colors duration-200 ease-out hover:text-gold-300"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
