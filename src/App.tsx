import React, { useEffect, useState } from 'react';
import { CONTENT, Lang } from './data/storyContent';
import { ambientMusic } from './utils/ambientMusic';
import { StarrySkyCanvas } from './components/StarrySkyCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StoryChapter } from './components/StoryChapter';
import { GiftConclusion } from './components/GiftConclusion';
import { SharingHub } from './components/SharingHub';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('zh');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showShareTools] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('share') === '1';
  });

  const strings = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant-HK' : 'en';
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress((window.scrollY / docHeight) * 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    const next = ambientMusic.toggle();
    setMusicPlaying(next);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-midnight-950 text-gold-100">
      <StarrySkyCanvas />

      <Navbar
        lang={lang}
        onSelectLang={setLang}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
        scrollProgress={scrollProgress}
        strings={strings}
        showShareNav={showShareTools}
      />

      <main>
        <HeroSection strings={strings} />

        {strings.chapters.map((chapter) => (
          <StoryChapter key={chapter.id} chapter={chapter} strings={strings} />
        ))}

        <GiftConclusion strings={strings} />

        {showShareTools && <SharingHub lang={lang} strings={strings} />}
      </main>

      <Footer strings={strings} />
    </div>
  );
};

export default App;
